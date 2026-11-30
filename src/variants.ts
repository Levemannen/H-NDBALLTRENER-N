import {exportSession,exportText,exportDefaults} from './sessionExport.ts';
import {type Exercise,type Session,section,total} from './model.ts';
export type Variant={id:string;name:string;description:string[];equipment:string[];levels:string[];minutes?:number[];diagramKey?:string};
export function variants(e:Exercise):Variant[]{
 return e.sections.flatMap((s,index)=>{
  if(!/variant/i.test(s.label))return [];
  const independent=s.lines.length>0&&s.lines.every(line=>/^• /.test(line))&&!s.lines.some(line=>/nivå\s*\d|deretter|forrige|neste trinn/i.test(line));
  const groups=independent?s.lines.map(line=>[line]):[s.lines];
  return groups.map((lines,i)=>({id:e.id+'-variant-'+index+'-'+i,name:independent?lines[0].replace(/^• /,''):s.label,description:lines,equipment:e.id==='master-16'?['6 kjegler og én ball per gruppe (valgt variant)']:section(e,'Du trenger'),levels:section(e,'Nivåtilpasning'),diagramKey:e.id+'-variant-'+index+'-'+i}));
 });
}
export const chosenVariant=(e:Exercise,value?:string)=>variants(e).find(v=>v.id===value)??(value&&e.sections.some(s=>s.label===value)?{id:value,name:value,description:section(e,value),equipment:section(e,'Du trenger'),levels:section(e,'Nivåtilpasning')}:undefined);
export function sessionText(s:Session,team:string,exercises:Exercise[],mode:'short'|'full'='full'):string{
 return exportText(exportSession(s,team,exercises,{...exportDefaults,mode,team:true,notes:mode==='full'}));
}
