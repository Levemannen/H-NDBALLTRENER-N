import {fresh,parseData,type Diagram} from './model.ts';
export type IllustrationDraft={version:1;base:string;diagram:Diagram};
export function parseIllustrationDraft(text:string):IllustrationDraft{
 const value=JSON.parse(text);
 if(value?.version!==1||typeof value.base!=='string')throw Error('Illustrasjonsutkastet kunne ikke leses.');
 parseData(JSON.stringify({...fresh(),diagrams:{draft:value.diagram}}));
 return value;
}
const guards=new Map<object,()=>boolean>();
export function registerDraftGuard(owner:object,guard:()=>boolean){guards.set(owner,guard);return ()=>{guards.delete(owner);};}
export function canLeaveIllustration(){return [...guards.values()].every(guard=>guard());}
