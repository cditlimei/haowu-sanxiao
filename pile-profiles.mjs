// Only authored reference boards need an additional module.
const profiles=new Map();
function register(ids,name,load){
 const entry={name,load};
 for(const id of ids)profiles.set(id,entry);
}
register([94],'level94Layout',()=>import('./level-94-layout.mjs'));
register([56],'level56Layout',()=>import('./level-56-layout.mjs'));
register([499],'level499Layout',()=>import('./level-499-layout.mjs'));
register([572,2009],'level572And2009Layout',()=>import('./level-572-2009-layout.mjs'));
register([111],'level111Layout',()=>import('./level-111-layout.mjs'));
register([211,235,780],'level211235780Layout',()=>import('./level-211-235-780-layout.mjs'));
register([168],'level168Layout',()=>import('./level-168-layout.mjs'));
register([106,595],'level106And595Layout',()=>import('./level-106-595-layout.mjs'));
register([2986],'level2986Layout',()=>import('./level-2986-layout.mjs'));
register([99],'level99Layout',()=>import('./level-99-layout.mjs'));
register([42],'level42Layout',()=>import('./level-42-layout.mjs'));
register([37],'level37Layout',()=>import('./level-37-layout.mjs'));
register([718,720],'adjacentLayout',()=>import('./adjacent-layout.mjs'));
register([707],'level707Layout',()=>import('./level-707-layout.mjs'));
register([2815],'level2815Layout',()=>import('./level-2815-layout.mjs'));
register([62],'level62Layout',()=>import('./level-62-layout.mjs'));
register([118],'level118Layout',()=>import('./level-118-layout.mjs'));
register([719],'level719Layout',()=>import('./level-719-layout.mjs'));
export function profileFor(config,foregroundGoals){
 const layout=config.layout;
 if(layout?.chainStacks||layout?.spreadTriples)return;
 if(foregroundGoals&&[168,211,235].includes(config.id))return;
 return profiles.get(config.id);
}
export async function preparePileProfile(config,foregroundGoals){
 const entry=profileFor(config,foregroundGoals);
 if(entry&&!entry.resolve)entry.resolve=(await entry.load())[entry.name];
}
