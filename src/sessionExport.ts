import {section,total,type Exercise,type Session} from './model.ts';
import {chosenVariant} from './variants.ts';

export type ExportOptions={mode:'short'|'full';illustrations:boolean;focus:boolean;notes:boolean;progressions:boolean;team:boolean;date:boolean};
export const exportDefaults:ExportOptions={mode:'short',illustrations:false,focus:true,notes:false,progressions:true,team:false,date:true};
export type ExportBlock={label:string;lines:string[]};
export type ExportExercise={id:string;variant?:string;title:string;minutes:number;interval:string;transition:string;category:string;blocks:ExportBlock[]};
export type SessionExport={title:string;subtitle:string[];planned:number;exerciseMinutes:number;transitionMinutes:number;total:number;items:ExportExercise[]};
export function exportSession(s:Session,team:string,exercises:Exercise[],options:ExportOptions=exportDefaults):SessionExport{
 const exerciseMinutes=total(s),transitionMinutes=s.items.reduce((n,i)=>n+(i.transition??0),0);let elapsed=0;
 const time=(n:number)=>{if(!s.startTime)return String(n);const [h,m]=s.startTime.split(':').map(Number),t=h*60+m+n;return String(Math.floor(t/60)%24).padStart(2,'0')+':'+String(t%60).padStart(2,'0');};
 const range=(a:number,b:number)=>time(a)+'–'+time(b)+(s.startTime?'':' min');
 return {title:s.name||'Trening',planned:s.duration,exerciseMinutes,transitionMinutes,total:exerciseMinutes+transitionMinutes,subtitle:[options.team?team:'',options.date?s.date.split('-').reverse().join('.')+(s.startTime?' kl. '+s.startTime:''):'',s.hall+' hall',s.focus?'Tema: '+s.focus:''].filter(Boolean),items:s.items.map((item,index)=>{
  const e=exercises.find(e=>e.id===item.exerciseId),v=e?chosenVariant(e,item.variant):undefined,blocks:ExportBlock[]=[];
  const add=(label:string,lines:string[])=>{const clean=lines.filter(l=>l.trim());if(clean.length)blocks.push({label,lines:clean});};
  if(e){
   const intro=section(e,'Kort forklart'),rules=section(e,'Slik gjør dere');
   if(options.mode==='full'||!intro.length)add('Organisering',section(e,'Slik setter du opp'));
   if(options.mode==='full')add('Utstyr',v?.equipment??section(e,'Du trenger'));
   if(options.mode==='short'&&intro.length){add('Kort forklart',intro);add('Viktige regler',rules.filter(line=>/ikke |ingen |maks|må |bare |kun |poeng|score|først når|under beltet|under hofta/i.test(line)));}
   else add('Gjennomføring',rules.length?rules:intro);
   // A selected variation is part of the exercise, not a replacement for all its base rules.
   if(options.progressions&&v)add('Valgt progresjon: '+v.name,v.description);
   if(options.focus)add('Trenerfokus',section(e,'Trenerens fokus'));
   if(options.progressions&&item.comment){const source=section(e,'Nivåtilpasning').filter(line=>item.comment.includes(line));add('Tilpasning',source);}
   for(const part of e.sections){
    if(/sikkerhet|regler|treneravklaring/i.test(part.label)||part.lines.some(line=>/^sikkerhet:/i.test(line)))add(part.label,part.lines);
    else if(options.mode==='full'&&/vanlige feil|forenkling|nivåtilpasning|hva trener vi|merknad/i.test(part.label)&&(!/nivå|forenkling/i.test(part.label)||options.progressions))add(part.label,part.lines);
   }
  }else add('Merknad',['Øvelsen finnes ikke lenger i banken. Kontroller planen før bruk.']);
  if(options.notes&&item.comment)add('Kommentar', [item.comment]);
  const interval=range(elapsed,elapsed+item.minutes);elapsed+=item.minutes;const transition=item.transition?range(elapsed,elapsed+item.transition)+' · Overgang og rigging':'';elapsed+=item.transition??0;
  return {id:item.exerciseId,variant:item.variant,title:(index+1)+'. '+(e?.title??'Ukjent øvelse'),minutes:item.minutes,interval,transition,category:e?.categories.join(' / ')??'',blocks};
 })};
}
export function exportText(model:SessionExport){return [model.title,...model.subtitle,model.total+' minutter inkludert overganger · '+model.exerciseMinutes+' min øvelser + '+model.transitionMinutes+' min overgang · mål '+model.planned+' min','',...model.items.flatMap(item=>[item.title+' · '+item.minutes+' min · '+item.interval,...item.blocks.map(b=>b.label+': '+b.lines.join(' ')),item.transition,''].filter((s,i)=>s||i===item.blocks.length+2))].join('\n').trim();}

