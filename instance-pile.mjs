import * as THREE from './node_modules/three/build/three.module.js';

function streamingAttribute(attribute){
 attribute.setUsage(THREE.DynamicDrawUsage);
 attribute.onUpload(()=>attribute.clearUpdateRanges());
 return attribute;
}

function uploadRange(attribute,first,last,stride){
 if(first>last)return;
 let start=first*stride,end=(last+1)*stride;
 const pending=attribute.updateRanges[0];
 if(pending){
  start=Math.min(start,pending.start);
  end=Math.max(end,pending.start+pending.count);
 }
 attribute.clearUpdateRanges();
 attribute.addUpdateRange(start,end-start);
 attribute.needsUpdate=true;
}

// Keep the authored meshes for exact hit testing. Only the visible copies are instanced.
export function createPileInstances(scene){
 let batches=[],activeRoots=[];
 const inverse=new THREE.Matrix4(),matrix=new THREE.Matrix4();
 function release(batch){scene.remove(batch.mesh);batch.mesh.dispose();}
 function clear(){for(const batch of batches)release(batch);batches=[];activeRoots=[];}
 function rebuild(roots){
  const byGeometry=new Map(),previous=new Map();
  // A survivor usually keeps the same geometry and material after another piece is picked.
  // Reuse opaque buffers; transparent draw order follows fresh mesh IDs as before.
  for(const batch of batches){
   const {geometry,material}=batch.mesh;
   if(material.transparent)continue;
   if(!previous.has(geometry))previous.set(geometry,new Map());
   previous.get(geometry).set(material,batch);
  }
  activeRoots=[];
  for(const root of roots){
   root.visible=false;
   if(root.userData.returning)continue;
   activeRoots.push(root);
   root.traverse(object=>{
    if(!object.isMesh||Array.isArray(object.material)||object.material.opacity===0)return;
    if(!byGeometry.has(object.geometry))byGeometry.set(object.geometry,new Map());
    const materials=byGeometry.get(object.geometry);
    if(!materials.has(object.material))materials.set(object.material,[]);
    materials.get(object.material).push({object,root});
   });
  }
  const next=[],retained=new Set();
  for(const [geometry,materials] of byGeometry)for(const [material,objects] of materials){
   const shaded=objects.some(({root})=>root.userData.ambientOcclusion!==undefined);
   const old=previous.get(geometry)?.get(material);
   let mesh;
   if(old&&old.shaded===shaded&&old.mesh.instanceMatrix.count>=objects.length){
    mesh=old.mesh;
    mesh.count=objects.length;
    retained.add(old);
   }else{
    mesh=new THREE.InstancedMesh(geometry,material,objects.length);
    streamingAttribute(mesh.instanceMatrix);
    if(shaded){
     const colors=new Float32Array(objects.length*3).fill(1);
     mesh.instanceColor=streamingAttribute(new THREE.InstancedBufferAttribute(colors,3));
    }
    mesh.frustumCulled=false;
    scene.add(mesh);
   }
   const first=objects[0].object;
   mesh.layers.mask=first.layers.mask;mesh.castShadow=first.castShadow;mesh.receiveShadow=first.receiveShadow;
   next.push({mesh,objects,shaded});
  }
  for(const batch of batches)if(!retained.has(batch))release(batch);
  batches=next;
  sync();
 }
 function sync(){
  scene.updateWorldMatrix(true,false);
  inverse.copy(scene.matrixWorld).invert();
  for(const root of activeRoots)root.updateWorldMatrix(root.parent!==scene,true);
  for(const {mesh,objects,shaded} of batches){
   const transforms=mesh.instanceMatrix.array,colors=shaded?mesh.instanceColor.array:null;
   let firstMatrix=objects.length,lastMatrix=-1,firstColor=objects.length,lastColor=-1;
   for(const [i,{object,root}] of objects.entries()){
    const elements=matrix.multiplyMatrices(inverse,object.matrixWorld).elements;
    let changed=false;
    for(let component=0;component<16;component++){
     const offset=i*16+component,value=Math.fround(elements[component]);
     if(transforms[offset]!==value){
      transforms[offset]=value;
      changed=true;
     }
    }
    if(changed){
     firstMatrix=Math.min(firstMatrix,i);
     lastMatrix=i;
    }
    if(colors){
     const aboveContact=Math.max(0,root.position.z-root.userData.target.z);
     const amount=(1-(root.userData.ambientOcclusion??1))*Math.max(0,1-aboveContact/1.25);
     const value=Math.fround(1-amount),offset=i*3;
     if(colors[offset]!==value){
      colors[offset]=colors[offset+1]=colors[offset+2]=value;
      firstColor=Math.min(firstColor,i);
      lastColor=i;
     }
    }
   }
   uploadRange(mesh.instanceMatrix,firstMatrix,lastMatrix,16);
   if(colors)uploadRange(mesh.instanceColor,firstColor,lastColor,3);
  }
 }
 return {rebuild,sync,clear};
}
