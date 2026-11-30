import type {SessionExport} from './sessionExport';

export function downloadFile(file:File){const url=URL.createObjectURL(file),a=document.createElement('a');a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);}
export async function svgImage(source:SVGSVGElement){
 const svg=source.cloneNode(true) as SVGSVGElement,originals=[source,...source.querySelectorAll('*')],copies=[svg,...svg.querySelectorAll('*')];
 copies.forEach((el,i)=>{for(const key of ['fill','stroke','font-size','font-family','font-weight','text-anchor']) (el as SVGElement).style.setProperty(key,getComputedStyle(originals[i]).getPropertyValue(key));});
 svg.setAttribute('width','1160');svg.setAttribute('height','600');svg.setAttribute('xmlns','http://www.w3.org/2000/svg');
 // WebKit's offline transport emulation can reject blob: image loads. A self-contained
 // data URL needs no fetch and contains only our serialized, text-escaped SVG nodes.
 const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(svg));await img.decode();return img;
}
// Fixed-size pages keep text legible and avoid mobile canvas size limits for long sessions.
type RenderedPage={url:string;width:number;height:number};
export async function renderExportPages(model:SessionExport,format:'pdf'|'png',illustrations:Map<number,HTMLImageElement[]>){
 const width=1200,height=format==='pdf'?1697:1800,margin=76,pages:RenderedPage[]=[];let canvas:HTMLCanvasElement|undefined,ctx!:CanvasRenderingContext2D,y=0;
 function finish(){if(!canvas)return;ctx.fillStyle='#52647b';ctx.font='22px Arial, sans-serif';ctx.fillText(`Håndballtrener’n · Side ${pages.length+1}`,margin,height-42);pages.push({url:canvas.toDataURL(format==='pdf'?'image/jpeg':'image/png',.94),width,height});canvas.width=canvas.height=0;canvas=undefined;}
 function page(){finish();canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;const context=canvas.getContext('2d');if(!context)throw Error('Denne nettleseren støtter ikke bildeeksport.');ctx=context;ctx.fillStyle='#fff';ctx.fillRect(0,0,width,height);ctx.fillStyle='#0c346d';ctx.fillRect(margin,56,width-2*margin,6);y=105;}
 function font(size:number,bold=false){ctx.font=`${bold?'700':'400'} ${size}px Arial, sans-serif`;ctx.fillStyle='#14253c';ctx.textBaseline='top';}
 function split(text:string,size:number,bold=false){font(size,bold);const lines:string[]=[];let line='';for(const word of text.split(/\s+/)){if(ctx.measureText(line+(line?' ':'')+word).width<=width-2*margin){line+=(line?' ':'')+word;continue;}if(line)lines.push(line);line='';for(const ch of word){if(ctx.measureText(line+ch).width>width-2*margin){lines.push(line);line='';}line+=ch;}}if(line)lines.push(line);return lines;}
 function text(value:string,size=27,bold=false){for(const line of split(value,size,bold)){if(y+size*1.4>height-100)page();font(size,bold);ctx.fillText(line,margin,y);y+=size*1.4;}}
 page();text(model.title,44,true);y+=14;model.subtitle.forEach(s=>text(s,26));text(`${model.total} min · ${model.exerciseMinutes} min øvelser + ${model.transitionMinutes} min overgang · mål ${model.planned} min`,26,true);y+=26;
 for(const [index,item] of model.items.entries()){
  // Keep heading and the start of its content together, while allowing very long content to flow.
  if(y+180>height-100)page();ctx.fillStyle='#e7f1fa';ctx.fillRect(margin-12,y-8,width-2*margin+24,6);text(item.title,33,true);text(item.interval+' · '+item.minutes+' min',26,true);y+=10;
  for(const block of item.blocks.filter(b=>format==='pdf'||b.label==='Trenerfokus')){if(y+100>height-100)page();text(block.label,26,true);for(const line of block.lines)text(line);y+=10;}
  for(const img of illustrations.get(index)??[]){const h=(width-2*margin)*img.height/img.width;if(y+h>height-100)page();ctx.drawImage(img,margin,y,width-2*margin,h);y+=h+14;text('Prinsippskisse · heltrukket pil: løp · stiplet: pasning · prikket: ballføring',22);}
  if(item.transition)text(item.transition,24);y+=24;
 }
 finish();return pages;
}
export async function pngFile(page:RenderedPage,name:string){return new File([Uint8Array.from(atob(page.url.split(',')[1]),c=>c.charCodeAt(0))],name,{type:'image/png'});}
// Small standards-based PDF container; pages are high-resolution images so Norwegian/user text
// uses the browser's fonts without a large embedded-font dependency. PNG and PDF share pagination.
export function pdfFile(pages:RenderedPage[],name:string){
 const enc=new TextEncoder(),chunks:Uint8Array[]=[],offsets:number[]=[0];let length=0;
 const put=(value:string|Uint8Array)=>{const b=typeof value==='string'?enc.encode(value):value;chunks.push(b);length+=b.length;};
 const object=(id:number,body:string|(()=>void))=>{offsets[id]=length;put(id+' 0 obj\n');if(typeof body==='string')put(body);else body();put('\nendobj\n');};
 put('%PDF-1.4\n');object(1,'<< /Type /Catalog /Pages 2 0 R >>');object(2,`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>`${3+i*3} 0 R`).join(' ')}] >>`);
 pages.forEach((page,i)=>{const id=3+i*3,jpeg=Uint8Array.from(atob(page.url.split(',')[1]),c=>c.charCodeAt(0)),stream='q 595.28 0 0 841.89 0 0 cm /Im0 Do Q';
  object(id,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${id+1} 0 R >> >> /Contents ${id+2} 0 R >>`);
  object(id+1,()=>{put(`<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);put(jpeg);put('\nendstream');});
  object(id+2,`<< /Length ${enc.encode(stream).length} >>\nstream\n${stream}\nendstream`);
 });
 const start=length;put(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);offsets.slice(1).forEach(n=>put(String(n).padStart(10,'0')+' 00000 n \n'));put(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`);
 return new File(chunks as BlobPart[],name,{type:'application/pdf'});
}
