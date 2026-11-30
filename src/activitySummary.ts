import type {Session} from './model.ts';
import {plannedMinutes,recordedOccurrences,recordMilliseconds,performed} from './sessionFlow.ts';
export function activityByMonth(sessions:Session[],from='',to=''){
 const months=new Map<string,{month:string;planned:number;measured:number;occurrences:number;unknown:number}>();
 for(const s of sessions.filter(s=>!s.template&&!s.cancelled&&(!from||s.date>=from)&&(!to||s.date<=to))){
  const month=s.date.slice(0,7),row=months.get(month)??{month,planned:0,measured:0,occurrences:0,unknown:0};
  row.planned+=plannedMinutes(s);const records=recordedOccurrences(s);
  row.measured+=records.reduce((n,r)=>n+recordMilliseconds(r)/60000,0);row.occurrences+=records.filter(performed).length;
  if(s.completed)row.unknown+=s.items.filter(i=>!records.some(r=>r.itemId===i.id&&r.exerciseId===i.exerciseId&&performed(r))).length;
  months.set(month,row);
 }
 return [...months.values()].sort((a,b)=>a.month.localeCompare(b.month));
}
