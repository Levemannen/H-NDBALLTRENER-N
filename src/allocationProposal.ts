import type {AllocationSet,Player} from './model.ts';
export function allocationChanges(before:AllocationSet['groups'],after:string[][],players:Player[]){
 const ids=new Set([...before.flatMap(g=>g.players),...after.flat()]);
 return [...ids].flatMap(id=>{const from=before.findIndex(g=>g.players.includes(id)),to=after.findIndex(g=>g.includes(id));if(from===to)return [];const name=players.find(p=>p.id===id)?.name??'Ukjent spiller';return [{id,from,to,text:from<0?name+' legges til i lag '+(to+1):to<0?name+' tas ut (ikke registrert fremmøtt)':name+': lag '+(from+1)+' → lag '+(to+1)}];});
}
