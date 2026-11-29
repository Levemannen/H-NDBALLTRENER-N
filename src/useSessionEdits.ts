import {useState} from 'react';
import type {Session} from './model';
import {sessionEdit,applySessionEdit,type SessionEdit} from './sessionEdits';
export type ChangeSession=(fn:(s:Session)=>Session)=>boolean|void;
const histories=new Map<string,{undo:SessionEdit[];redo:SessionEdit[]}>();
export function useSessionEdits(save:ChangeSession,report:(message:string)=>void,key?:string){
 const [local]=useState(()=>({undo:[] as SessionEdit[],redo:[] as SessionEdit[]})),[,render]=useState(0);
 if(key&&!histories.has(key)){if(histories.size>=50)histories.delete(histories.keys().next().value!);histories.set(key,{undo:[],redo:[]});}
 const history=key?histories.get(key)!:local;
 const changed=()=>render(n=>n+1);
 function change(fn:(s:Session)=>Session){let edit:SessionEdit|undefined;try{const ok=save(current=>{const next=fn(current);edit=sessionEdit(current,next);return next;});if(ok!==false&&edit?.changes.length){history.undo=[...history.undo.slice(-29),edit];history.redo=[];changed();}return ok!==false;}catch(e){report((e as Error).message);return false;}}
 function travel(reverse:boolean){const list=reverse?history.undo:history.redo,edit=list.at(-1);if(!edit)return;try{const ok=save(current=>applySessionEdit(current,edit,reverse));if(ok===false)return;list.pop();(reverse?history.redo:history.undo).push(edit);changed();}catch(e){report((e as Error).message);}}
 return {change,undo:()=>travel(true),redo:()=>travel(false),canUndo:history.undo.length>0,canRedo:history.redo.length>0};
}
