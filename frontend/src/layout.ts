export const groups=['Hardware','Services','Operations'] as const;
export type Group=typeof groups[number];
export type Panel={id:string;group:Group;wide:boolean};
export function validate(value:unknown,ids:string[]):Panel[]{if(!Array.isArray(value))throw Error('Invalid layout');const seen=new Set<string>();return value.map(p=>{if(!p||!ids.includes(p.id)||seen.has(p.id)||!groups.includes(p.group)||typeof p.wide!=='boolean')throw Error('Invalid panel');seen.add(p.id);return {id:p.id,group:p.group,wide:p.wide}})}
export function move(layout:Panel[],id:string,target:string):Panel[]{const src=layout.find(p=>p.id===id),dst=layout.find(p=>p.id===target);if(!src||!dst||id===target)return layout;const next=layout.filter(p=>p.id!==id);next.splice(next.findIndex(p=>p.id===target),0,{...src,group:dst.group});return next}
