/* Lifecycle regressions for the exact loader embedded in index.html. No network or Claude account. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {test} = require('node:test');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const source = html.slice(html.indexOf('/* CAPYBARA_LOADER:START'), html.indexOf('/* CAPYBARA_LOADER:END */'));

async function fixture({reduced=false, imageMode='load', width=736, height=390}={}){
  let now=0, serial=0, atHome=false;
  const frames=new Map(), timers=new Map(), images=[], draws=[];
  const context=new Proxy({}, {get(t,key){
    if (key==='drawImage') return (...args) => { assert(args.slice(1).every(Number.isFinite)); draws.push(args); };
    if (!(key in t)) t[key]=()=>{};
    return t[key];
  },set(t,key,value){ t[key]=value; return true; }});
  const element=()=>({hidden:false,disabled:false,dataset:{},textContent:'',className:'',listeners:{},
    addEventListener(type,fn){this.listeners[type]=fn;}});
  const screen=element(); screen.hidden=true;
  const canvas={getContext:()=>context,getBoundingClientRect:()=>({width,height})};
  const elements={'#generationScreen':screen,'#generationCanvas':canvas,'#stage':{dataset:{},scrollTop:0},
    '#goBtn':element(),'#goStatus':element(),'#styleToggle':element(),'#timer':element(),'#stopBtn':element(),'#out .ig':null};
  const formatButton=element();
  class Image {
    constructor(){this.width=1024;images.push(this);}
    set src(value){
      assert(value.startsWith('data:image/webp;base64,'));
      if(imageMode==='load')Promise.resolve().then(()=>this.onload());
      if(imageMode==='fail')Promise.resolve().then(()=>this.onerror());
    }
  }
  const sandbox={Image,AbortController,Math,Promise,console,window:{devicePixelRatio:1},
    performance:{now:()=>now},Date:class extends Date{static now(){return now;}},
    matchMedia:()=>({matches:reduced}),getComputedStyle:()=>({backgroundColor:'rgb(230, 230, 230)'}),
    ResizeObserver:class{observe(){}},
    $:selector=>{assert(selector in elements,selector);return elements[selector];},formatButton,
    updateExportControls(){},setTab(){},fitSoon(){},setFormatMenuOpen(){},homeOpen:()=>atHome,
    requestAnimationFrame:fn=>{const id=++serial;frames.set(id,fn);return id;},cancelAnimationFrame:id=>frames.delete(id),
    setTimeout:(fn,ms)=>{const id=++serial;timers.set(id,{fn,at:now+ms});return id;},clearTimeout:id=>timers.delete(id),
    setInterval:()=>++serial,clearInterval(){}};
  vm.runInNewContext('let ctl=null,t0=0,tick=null;\n'+source+'\nglobalThis.api={startRun,endRun,hideGeneration,paintGeneration,assets:CAPYBARA_ASSETS,run:()=>capyRun,controller:()=>ctl};',sandbox);
  for(let i=0;i<5;i++)await Promise.resolve();
  async function advance(ms,{paint=true}={}){
    const end=now+ms;
    while(now<end){
      now=Math.min(end,now+16);
      for(const [id,timer] of [...timers])if(timer.at<=now){timers.delete(id);timer.fn();}
      await Promise.resolve();
      if(paint){const pending=[...frames];frames.clear();for(const [,fn] of pending)fn(now);}
    }
  }
  return {api:sandbox.api,screen,elements,formatButton,frames,timers,images,draws,advance,setHome:value=>{atHome=value;}};
}

test('uses the four approved inline sheets and valid wand positions',async()=>{
  const f=await fixture();
  assert.deepEqual(Object.keys(f.api.assets.sheets).sort(),['hop','spell','steps','turn']);
  for(const key of Object.keys(f.api.assets.tips)){
    assert.equal(f.api.assets.tips[key].length,16);
    for(const tip of f.api.assets.tips[key])assert(tip.length===2&&tip.every(v=>v>=0&&v<=1));
  }
  assert(!html.includes('loaderStrokes')); assert(!html.includes('generationDone'));
  assert(html.includes('finally{ endRun(completed); }'));
});
test('enters from the left and keeps dancing beyond 30 seconds until the real job completes',async()=>{
  const f=await fixture();f.api.startRun();assert(f.api.run().last.x<0);
  await f.advance(2600);assert.equal(f.screen.dataset.state,'dancing');
  await f.advance(60000);assert.equal(f.screen.hidden,false);assert.equal(f.screen.dataset.state,'dancing');
  assert.equal(f.timers.size,0);assert(f.draws.length>0);
});
test('completion interrupts the middle of the raised-paw turn and reveals in 2850 ms',async()=>{
  const f=await fixture();f.api.startRun();await f.advance(14500);
  assert.equal(f.api.run().last.key,'turn');const captured=f.api.run().last.i;
  f.api.endRun(true);assert.equal(f.screen.dataset.state,'finishing');assert.equal(f.api.run().captured.i,captured);
  assert(f.elements['#goBtn'].disabled);assert(f.api.controller());
  await f.advance(2840);assert.equal(f.screen.hidden,false);
  await f.advance(20);assert.equal(f.screen.hidden,true);assert.equal(f.api.run(),null);
  assert.equal(f.elements['#goBtn'].disabled,false);assert.equal(f.formatButton.disabled,false);
  assert.equal(f.frames.size,0);assert.equal(f.api.controller(),null);
});
test('completion during the entrance begins the finale immediately',async()=>{
  const f=await fixture();f.api.startRun();await f.advance(500);f.api.endRun(true);
  assert.equal(f.screen.dataset.state,'finishing');await f.advance(2860);assert(f.screen.hidden);
});
test('cancellation or failure removes the loader immediately without a success bow',async()=>{
  const f=await fixture();f.api.startRun();await f.advance(4500);
  f.elements['#stopBtn'].listeners.click();assert(f.api.controller().signal.aborted);
  f.api.endRun(false);assert(f.screen.hidden);assert.equal(f.api.run(),null);assert.equal(f.timers.size,0);assert.equal(f.frames.size,0);
});
test('a completed result is revealed even when animation frames are paused in a background tab',async()=>{
  const f=await fixture();f.api.startRun();f.api.endRun(true);
  await f.advance(2860,{paint:false});assert(f.screen.hidden);assert.equal(f.elements['#goBtn'].disabled,false);
});
test('reduced motion uses a static character and a brief 250 ms reveal',async()=>{
  const f=await fixture({reduced:true});f.api.startRun();assert.equal(f.frames.size,0);
  assert.equal(f.api.run().last.key,'hop');await f.advance(5000);f.api.endRun(true);
  await f.advance(240);assert.equal(f.screen.hidden,false);await f.advance(20);assert(f.screen.hidden);
});
test('missing or still-decoding artwork cannot delay a ready result or resurrect a closed loader',async()=>{
  for(const imageMode of ['fail','pending']){
    const f=await fixture({imageMode});f.api.startRun();f.api.endRun(true);await f.advance(2860);assert(f.screen.hidden);
    for(const image of f.images)image.onload();for(let i=0;i<5;i++)await Promise.resolve();
    assert(f.screen.hidden);assert.equal(f.api.run(),null);
  }
});
test('starting a later job clears the previous finale timer',async()=>{
  const f=await fixture();f.api.startRun();f.api.endRun(true);await f.advance(500);
  f.api.startRun();const next=f.api.run();await f.advance(3000);
  assert.equal(f.api.run(),next);assert.equal(f.screen.hidden,false);assert.equal(f.screen.dataset.state,'dancing');
});
test('small or hidden stages do not create invalid coordinates or block completion',async()=>{
  for(const width of [304,0]){
    const f=await fixture({width});f.api.startRun();await f.advance(4000);f.api.endRun(true);await f.advance(2860);assert(f.screen.hidden);
  }
});
test('home navigation suppresses the completion celebration',async()=>{
  const f=await fixture();f.api.startRun();f.setHome(true);f.api.endRun(true);assert(f.screen.hidden);assert.equal(f.timers.size,0);
});
