/** I2G animal composition. Browser-native XML parsing, standalone SVG output. */
const pureElements = node => (node.elements || []).filter(child => child.type === 'element');
const attrs = node => (node.attributes ||= {});
const element = (name, attributes={}, elements=[]) => ({type:'element', name, attributes, elements});
const children = node => (node.elements ||= []);
function all(root, predicate) {
  const found=[];
  for (const child of pureElements(root)) {
    if (predicate(child)) found.push(child);
    found.push(...all(child,predicate));
  }
  return found;
}
const byPart = (node,id) => all(node,x=>attrs(x)['data-part']===id)[0];
function parentOf(root,target) {
  for (const child of pureElements(root)) {
    if (child===target) return root;
    const parent=parentOf(child,target); if(parent) return parent;
  }
  return null;
}
function browserParse(text) {
  const doc=new DOMParser().parseFromString(text,'image/svg+xml');
  if (doc.documentElement.localName!=='svg'||doc.querySelector('parsererror')) throw new Error('Invalid SVG');
  function convert(node) {
    if(node.nodeType===1) return element(node.tagName,Object.fromEntries([...node.attributes].map(a=>[a.name,a.value])),[...node.childNodes].filter(n=>n.nodeType===1 || (n.nodeType===3&&n.textContent.trim())).map(convert));
    return {type:'text',text:node.textContent};
  }
  return convert(doc.documentElement);
}
const escapeXml = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function serialize(node) {
  if(node.type==='text') return escapeXml(node.text);
  if(node.type!=='element') return '';
  const a=Object.entries(node.attributes||{}).map(([key,val])=>` ${key}="${escapeXml(val)}"`).join('');
  return `<${node.name}${a}>${(node.elements||[]).map(serialize).join('')}</${node.name}>`;
}
function bounded(value,range,label) {
  if(typeof value!=='number'||!Number.isFinite(value)||value<range[0]||value>range[1]) throw new Error(`${label} outside calibrated range ${range.join('–')}`);
  return value;
}
function checkedColorMap(mapping={}) {
  for(const [key,color] of Object.entries(mapping)) if(typeof color!=='string'||!/^#[0-9a-f]{6}$/i.test(color)) throw new Error(`Invalid solid fill for ${key}`);
  return mapping;
}
function paintRoles(root,map) {
  for(const path of all(root,n=>attrs(n)['data-paint'])) {
    const role=attrs(path)['data-paint']; if(Object.hasOwn(map,role)) attrs(path).fill=map[role];
  }
}
function namespaceIds(root,prefix) {
  for(const node of [root,...all(root,n=>attrs(n).id)]) if(attrs(node).id) attrs(node).id=`${prefix}-${attrs(node).id}`;
}
function aroundPivot(node,x,y,sx,sy) {
  const a=attrs(node);a.transform=`translate(${x} ${y}) scale(${sx} ${sy}) translate(${-x} ${-y}) ${a.transform||''}`.trim();
}
const defaultLoad=async path=>{
  const response=await fetch(new URL(path,import.meta.url));
  if(!response.ok) throw new Error(`Cannot load ${path}`);
  return response.text();
};
export async function loadAnimalConstructor(loadText=defaultLoad,parseXml=browserParse) {
  const config=JSON.parse(await loadText('constructor.json'));
  return {config,compose:spec=>composeAnimal(config,spec,loadText,parseXml)};
}
/**
 * Input: a preset ID, or {baseId, replacements, slotScales, shape, aspect,
 * colors, partColors, paint, patterns}. Choices and ranges are stored per base.
 * Shape values can be scalar or [xScale,yScale]. Output is a standalone SVG string.
 * An optional parseXml adapter accepts SVG text and returns a non-compact XML element tree.
 */
export async function composeAnimal(config,request,loadText=defaultLoad,parseXml=browserParse) {
  const provided=typeof request==='string'?{preset:request}:request;
  if(!provided||typeof provided!=='object') throw new Error('A base or preset is required');
  const preset=provided.preset?config.presets[provided.preset]:{};
  if(provided.preset&&!preset) throw new Error(`Unknown preset: ${provided.preset}`);
  if(provided.preset&&provided.baseId&&provided.baseId!==preset.baseId) throw new Error('Preset and base must match');
  const spec={...preset,...provided,
    replacements:{...preset.replacements,...provided.replacements},colors:{...preset.colors,...provided.colors},
    partColors:{...preset.partColors,...provided.partColors},paint:{...preset.paint,...provided.paint},
    shape:{...preset.shape,...provided.shape},slotScales:{...preset.slotScales,...provided.slotScales},
    patterns:provided.patterns??preset.patterns??[]};
  const profile=config.baseProfiles[spec.baseId];
  if(!profile)throw new Error(`Unknown base: ${spec.baseId}`);
  if(Object.keys(spec.replacements).length&&profile.moduleDefaults) spec.replacements={...profile.moduleDefaults,...spec.replacements};
  const svg=parseXml(await loadText(profile.file));
  if(svg.name!=='svg') throw Error('Invalid SVG root');
  const originalView=attrs(svg).viewBox.trim().split(/\s+/).map(Number);
  const globalMap=checkedColorMap(spec.colors);
  for(const [id,local] of Object.entries(spec.partColors)) {
    if(!byPart(svg,id))throw new Error(`Unknown paint target: ${id}`); checkedColorMap(local);
  }
  // Traverse once; paint maps apply to the nearest anatomical group.
  function recolor(node,currentPart) {
    const a=attrs(node);const part=a['data-part']??currentPart;
    if(node.name==='path') {
      const next=spec.partColors[part]?.[a.fill]??globalMap[a.fill]; if(next)a.fill=next;
    }
    for(const child of pureElements(node))recolor(child,part);
  }
  recolor(svg,undefined);checkedColorMap(spec.paint);
  for(const slot of Object.keys(spec.slotScales)) if(!Object.hasOwn(spec.replacements,slot))throw new Error(`Scale requires replacement for ${slot}`);
  const replaced=new Set();
  const extent=[originalView[0],originalView[1],originalView[0]+originalView[2],originalView[1]+originalView[3]];
  for(const [slot,altId] of Object.entries(spec.replacements)) {
    const mount=profile.sockets[slot];
    if(!mount||!mount.choices.includes(altId))throw new Error(`Incompatible ${altId} for ${spec.baseId}/${slot}`);
    const item=config.alternativeParts[altId],module=parseXml(await loadText(item.file));
    const scale=bounded(spec.slotScales[slot]??1,mount.scaleRange,`${slot} scale`),[x,y]=mount.anchor;
    const node=element('g',{'data-socket':slot,'data-alternative':altId,transform:`translate(${x} ${y}) scale(${scale})`});
    for(const child of pureElements(module).filter(n=>n.name==='g')) {
      namespaceIds(child,`i2g-${slot}`);children(node).push(child);
    }
    paintRoles(node,spec.paint);
    const old=mount.remove.map(id=>{const part=byPart(svg,id);if(!part)throw new Error(`Missing socket part ${id}`);return part;});
    const reference=mount.before?byPart(svg,mount.before):null;
    let target=reference??old[0];
    if(reference && target) {
      // A new appendage is in source-root coordinates, even when the named
      // reference part has already been replaced by local module geometry.
      while(parentOf(svg,target)!==svg) target=parentOf(svg,target);
    }
    if(target) {
      const parent=parentOf(svg,target);const index=children(parent).indexOf(target);children(parent).splice(index,0,node);
    }else children(svg).push(node);
    for(let i=0;i<old.length;i++) {
      const parent=parentOf(svg,old[i]);if(parent)children(parent).splice(children(parent).indexOf(old[i]),1);
      replaced.add(mount.remove[i]);
    }
    const [bx,by,bw,bh]=item.bounds;
    extent[0]=Math.min(extent[0],x+bx*scale);extent[1]=Math.min(extent[1],y+by*scale);
    extent[2]=Math.max(extent[2],x+(bx+bw)*scale);extent[3]=Math.max(extent[3],y+(by+bh)*scale);
  }
  for(const patternId of spec.patterns) {
    if(!profile.patterns.includes(patternId))throw new Error(`Incompatible pattern ${patternId}`);
    const pattern=parseXml(await loadText(config.patterns[patternId].file));
    for(const layer of all(pattern,n=>attrs(n)['data-target'])) {
      const targetId=attrs(layer)['data-target'];if(replaced.has(targetId))throw new Error(`Pattern target replaced: ${targetId}`);
      const target=byPart(svg,targetId);if(!target)throw new Error(`Pattern target missing: ${targetId}`);
      namespaceIds(layer,`i2g-${patternId}`);paintRoles(layer,spec.paint);
      const firstAnatomy=children(target).findIndex(n=>n.type==='element'&&n.attributes?.['data-part']);
      if(firstAnatomy<0) children(target).push(layer); else children(target).splice(firstAnatomy,0,layer);
    }
  }
  for(const [kind,value] of Object.entries(spec.shape)) {
    const control=profile.shapeControls[kind];if(!control)throw new Error(`Unsupported shape control ${kind} on ${spec.baseId}`);
    const pair=Array.isArray(value)?value:[value,value];if(pair.length!==2)throw new Error(`Invalid shape control ${kind}`);
    const sx=bounded(pair[0],control.scaleRange,kind),sy=bounded(pair[1],control.scaleRange,kind);
    for(const part of all(svg,node=>attrs(node)['data-kind']===kind && attrs(node)['data-part'])) {
      const id=attrs(part)['data-part'];
      if(!control.instances.includes(id) && !String(attrs(part).id||'').startsWith('i2g-')) continue;
      aroundPivot(part,Number(attrs(part)['data-pivot-x']),Number(attrs(part)['data-pivot-y']),sx,sy);
    }
  }
  const aspect=spec.aspect??[1,1];if(!Array.isArray(aspect)||aspect.length!==2)throw new Error('Aspect must be [x,y]');
  const sx=bounded(aspect[0],profile.wholeAspectRange,'aspect x'),sy=bounded(aspect[1],profile.wholeAspectRange,'aspect y');
  const form=element('g',{transform:`scale(${sx} ${sy})`,'data-form':'animal'},pureElements(svg).filter(n=>n.name==='g'));
  svg.elements=children(svg).filter(n=>!(n.type==='element'&&n.name==='g'));children(svg).push(form);
  const margin=Math.max(originalView[2],originalView[3])*.15;
  const vb=[extent[0]*sx-margin,extent[1]*sy-margin,(extent[2]-extent[0])*sx+2*margin,(extent[3]-extent[1])*sy+2*margin];
  const stock=provided.preset&&Object.keys(provided).length===1;
  attrs(svg).viewBox=(stock&&Array.isArray(spec.viewBox)?spec.viewBox:vb).join(' ');
  delete attrs(svg).width;delete attrs(svg).height;
  attrs(svg)['aria-label']=spec.displayName||spec.baseId.replaceAll('-',' ');
  const title=all(svg,n=>n.name==='title')[0];if(title)title.elements=[{type:'text',text:spec.displayName||spec.baseId}];
  return serialize(svg);
}
