import * as T from 'three';
import {MeshoptDecoder} from './atlas/meshopt_decoder.module.js';
const SCALE=24;
function classify(s){
 const id=s.id,star=s.star,path=s.path.join(' ').toLowerCase();
 let side=/left/.test(id)?-1:/right/.test(id)?1:0;
 let lobe=['frontal','parietal','temporal','occipital'].find(x=>path.includes(x+' lobe'))||null;
 let region=null;
 if(s.group==='ventricles')region='ventricles';
 else if(star==='nucleus_accumbens')region='accumbens';
 else if(['putamen','caudate','globus_pallidus'].includes(star)||id.includes('subthalamic_nucleus'))region='basal';
 else if(star==='corpus_callosum')region='callosum';
 else if(star==='anterior_cingulate')region='cingulate';
 else if(star==='precentral')region='motor';
 else if(star==='postcentral')region='somato';
 else if(star==='visual_cortex')region='visual';
 else if(id.includes('transverse_temporal_gyrus'))region='auditory';
 else if(id.includes('orbital')||id.includes('straight_gyrus'))region='ofc';
 else if(side===-1&&/triangular_part|opercular_part/.test(id))region='broca';
 else if(side===-1&&id.includes('superior_temporal_gyrus'))region='language';
 else if(star==='prefrontal')region='prefrontal';
 else if(['pons','medulla','midbrain','cerebellum','thalamus','hypothalamus','hippocampus','amygdala','insula'].includes(star))region=star;
 else if(star==='substantia_nigra')region='midbrain';
 else if(star==='parahippocampal')region='temporal';
 else if(lobe)region=lobe;
 const white=id.includes('white_matter')||id==='pellucid_septum'||id.includes('commissure')||id.includes('fornix');
 const superficial=s.group==='cortex'&&!!lobe&&!white&&region!=='insula';
 const outerStem=s.group==='brainstem'&&['cerebellum','midbrain','medulla','pons'].includes(region);
 const external=superficial||outerStem;
 return {region,lobe,side,white,external,group:s.group,sourceId:id,name:s.name.en};
}
async function readChunk(c){
 let response=await fetch('./atlas/'+c.url.split('/').pop());
 if(!response.ok)throw Error('Atlas '+c.group+' HTTP '+response.status);
 let buffer=await response.arrayBuffer(),u=new Uint8Array(buffer);
 if(u[0]===31&&u[1]===139){if(!('DecompressionStream'in window))throw Error('DecompressionStream non disponibile');buffer=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
 if(buffer.byteLength!==c.bytes)throw Error('Dimensione non valida: '+c.group);
 return new Uint8Array(buffer);
}
export async function loadAtlas(){
 const mres=await fetch('./atlas/manifest.json');if(!mres.ok)throw Error('Manifest atlante HTTP '+mres.status);
 const m=await mres.json();if(m.units!=='m'||m.vertex_stride!==12||m.structures.length!==252)throw Error('Manifest atlante non valido');
 await MeshoptDecoder.ready;
 const chunks=await Promise.all(m.chunks.map(readChunk));let items=[];
 for(const s of m.structures){
  const bytes=chunks[s.chunk],stride=m.vertex_stride;
  if(s.vertices+s.verticesBytes>bytes.length||s.indices+s.indicesBytes>bytes.length)throw Error('Offset atlante non valido');
  const packed=new Uint8Array(s.vertexCount*stride);MeshoptDecoder.decodeVertexBuffer(packed,s.vertexCount,stride,bytes.subarray(s.vertices,s.vertices+s.verticesBytes));
  const v=new DataView(packed.buffer),pos=new Float32Array(s.vertexCount*3),normal=new Float32Array(pos.length);
  for(let i=0;i<s.vertexCount;i++){let o=i*stride,k=i*3,scale=m.position_scale*SCALE;pos[k]=v.getInt16(o,true)*scale;pos[k+1]=v.getInt16(o+2,true)*scale;pos[k+2]=-v.getInt16(o+4,true)*scale;normal[k]=v.getInt8(o+6)/127;normal[k+1]=v.getInt8(o+7)/127;normal[k+2]=-v.getInt8(o+8)/127}
  const size=s.vertexCount<65536?2:4,raw=new Uint8Array(s.indexCount*size);MeshoptDecoder.decodeIndexBuffer(raw,s.indexCount,size,bytes.subarray(s.indices,s.indices+s.indicesBytes));const indices=size===2?new Uint16Array(raw.buffer):new Uint32Array(raw.buffer);
  for(let i=0;i<indices.length;i+=3){let tmp=indices[i+1];indices[i+1]=indices[i+2];indices[i+2]=tmp;if(indices[i]>=s.vertexCount||indices[i+1]>=s.vertexCount||indices[i+2]>=s.vertexCount)throw Error('Indice fuori intervallo')}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(normal,3));g.setIndex(new T.BufferAttribute(indices,1));g.normalizeNormals();g.computeBoundingBox();g.computeBoundingSphere();items.push({geometry:g,meta:classify(s),vertices:s.vertexCount})
 }
 return items;
}
