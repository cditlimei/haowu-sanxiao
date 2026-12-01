import {level94Layout} from './level-94-layout.mjs';
import {level56Layout} from './level-56-layout.mjs';
import {level499Layout} from './level-499-layout.mjs';
import {level572And2009Layout} from './level-572-2009-layout.mjs';
import {level111Layout} from './level-111-layout.mjs';
import {level211235780Layout} from './level-211-235-780-layout.mjs';
import {level168Layout} from './level-168-layout.mjs';
import {level106And595Layout} from './level-106-595-layout.mjs';
import {level2986Layout} from './level-2986-layout.mjs';
import {level99Layout} from './level-99-layout.mjs';
import {level42Layout} from './level-42-layout.mjs';
import {level37Layout} from './level-37-layout.mjs';
import {adjacentLayout} from './adjacent-layout.mjs';
import {level707Layout} from './level-707-layout.mjs';
import {level2815Layout} from './level-2815-layout.mjs';
import {level62Layout} from './level-62-layout.mjs';
import {level118Layout} from './level-118-layout.mjs';
import {level719Layout} from './level-719-layout.mjs';

import {buildPile as geometry} from './pile-geometry.mjs';
import {profileFor} from './pile-profiles.mjs';
export {random,settlePile} from './pile-geometry.mjs';

// Synchronous entry point for the level editor and offline tools.
const resolvers={
 level94Layout,
 level56Layout,
 level499Layout,
 level572And2009Layout,
 level111Layout,
 level211235780Layout,
 level168Layout,
 level106And595Layout,
 level2986Layout,
 level99Layout,
 level42Layout,
 level37Layout,
 adjacentLayout,
 level707Layout,
 level2815Layout,
 level62Layout,
 level118Layout,
 level719Layout
};
export function buildPile(items,config,shuffle=0,presentation={}){
 const entry=presentation.solid&&profileFor(config,presentation.foregroundGoals);
 const profile=entry?resolvers[entry.name](config,shuffle):null;
 return geometry(items,config,shuffle,presentation,profile);
}
