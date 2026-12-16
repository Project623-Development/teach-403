(() => {
  'use strict';
  const active=new Set();
  const node=(tag,parent,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(parent)parent.append(n);return n;};
  const button=(parent,text,action)=>{const b=node('button',parent,text);b.type='button';b.onclick=action;return b;};
  const label=(parent,text,tag)=>node(tag,node('label',parent,text));
  const readEntries=kind=>{const rows=JSON.parse(localStorage.getItem('teach623-teacher-'+kind+'-'+window.TEACH_SCOPE)||'[]');if(!Array.isArray(rows))throw Error('Saved records could not be opened.');return rows;};
  function database(){
    return new Promise((resolve,reject)=>{
      if(!window.indexedDB){reject(Error('Video storage is unavailable in this browser.'));return;}
      const req=indexedDB.open('teach623-choreography-videos',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('videos');
      req.onsuccess=()=>resolve(req.result);
      req.onerror=()=>reject(Error('Video storage could not be opened.'));
    });
  }
  async function transact(mode,operation){
    const db=await database();
    return new Promise((resolve,reject)=>{
      try{
        const tx=db.transaction('videos',mode), req=operation(tx.objectStore('videos'));
        tx.oncomplete=()=>{db.close();resolve(req.result);};
        tx.onabort=tx.onerror=()=>{db.close();reject(Error('Video storage failed. Check available storage and try again.'));};
      }catch(err){db.close();reject(err);}
    });
  }
  const get=id=>transact('readonly',s=>s.get(id));
  const put=(id,blob)=>transact('readwrite',s=>s.put(blob,id));
  const remove=id=>transact('readwrite',s=>s.delete(id));
  function editor(form){
    const panel=node('section',form);panel.className='choreo-video';
    node('h2',panel,'Record choreography');
    node('p',panel,'Record a routine instead of typing the steps, or add both. Videos are stored on this device only; keep an original copy.');
    const camera=node('input',panel);camera.type='file';camera.accept='video/*';camera.setAttribute('capture','environment');camera.hidden=true;
    const upload=node('input',panel);upload.type='file';upload.accept='video/*';upload.hidden=true;
    const record=button(panel,'Record Video',()=>camera.click());
    button(panel,'Choose Existing Video',()=>upload.click());
    const message=node('p',panel);message.setAttribute('role','status');
    const preview=node('video',panel);preview.controls=true;preview.playsInline=true;preview.preload='metadata';preview.hidden=true;
    const discard=button(panel,'Remove Video',()=>{reset();message.textContent='Video removed from draft. Save to apply.';});discard.hidden=true;
    let existing=null, file=null, url=null, token=0;
    function clearPreview(){if(url){URL.revokeObjectURL(url);url=null;}preview.pause();preview.removeAttribute('src');preview.hidden=true;}
    function show(blob){clearPreview();url=URL.createObjectURL(blob);preview.src=url;preview.hidden=false;discard.hidden=false;}
    function reset(id=null){
      token++;existing=id||null;file=null;clearPreview();camera.value=upload.value='';discard.hidden=!existing;message.textContent='';
      if(existing){const generation=token;message.textContent='Opening saved video…';get(existing).then(blob=>{
        if(generation!==token)return;
        if(!blob){existing=null;discard.hidden=true;message.textContent='Video not found on this device. Add another video or written choreography.';return;}
        show(blob);message.textContent='Saved video — record or choose another to replace it.';
      }).catch(()=>{if(generation===token){message.textContent='Unable to open saved video. You can replace it.';}});
      }
    }
    function selected(e){
      const f=e.target.files?.[0];e.target.value='';if(!f)return;
      if(!f.size||!(f.type.startsWith('video/')||(!f.type&&/\.(mp4|mov|m4v|webm|avi)$/i.test(f.name)))){message.textContent='Choose a valid video file.';return;}
      token++;file=f;show(f);message.textContent='Video ready. Save choreography to keep it.';
    }
    camera.onchange=upload.onchange=selected;
    window.addEventListener('pagehide',clearPreview);
    return {reset,hasVideo:()=>Boolean(file||existing),async save(){if(!file)return existing;const id=crypto.randomUUID();await put(id,file);return id;}};
  }
  function releaseSaved(){for(const url of active)URL.revokeObjectURL(url);active.clear();}
  function savedVideo(parent,id){
    const details=node('details',parent);details.className='choreo-playback';
    node('summary',details,'Watch choreography video');
    const message=node('p',details),video=node('video',details);video.controls=true;video.playsInline=true;video.preload='metadata';video.hidden=true;
    const download=node('a',details,'Download video');download.hidden=true;
    let url=null,token=0;
    details.ontoggle=async()=>{
      const generation=++token;
      if(url){URL.revokeObjectURL(url);active.delete(url);url=null;}
      video.pause();video.removeAttribute('src');video.hidden=download.hidden=true;
      if(!details.open)return;
      message.textContent='Opening video…';
      try{
        const blob=await get(id);if(generation!==token||!details.isConnected||!details.open)return;
        if(!blob){message.textContent='Video not found on this device.';return;}
        url=URL.createObjectURL(blob);active.add(url);video.src=url;video.hidden=false;download.href=url;download.download=blob.name||'choreography-video';download.hidden=false;message.textContent='';
      }catch{if(generation===token)message.textContent='Unable to open video.';}
    };
  }
  const className=c=>[c.values[0],c.values[1],window.CrewSchedule?.repeating(c)?'Weekly '+window.CrewSchedule.repeatLabel(c):c.values[2]].filter(Boolean).join(' · ');
  function assignments(parent,entry,onSave){
    const region=node('section',parent);region.className='choreo-assignments';
    node('h3',region,'Assigned classes and groups');
    let classes;try{classes=readEntries('classes');}catch{classes=[];node('p',region,'Classes could not be opened.');}
    const rows=Array.isArray(entry.assignments)?entry.assignments:[];
    if(!rows.length)node('p',region,'Not assigned yet.');
    rows.forEach(a=>{
      const row=node('div',region);
      node('p',row,a.kind==='class'?'Class: '+(classes.find(c=>c.id===a.classId)?className(classes.find(c=>c.id===a.classId)):a.label+' (class unavailable)'):'Group: '+a.label);
      button(row,'Remove assignment',()=>{if(confirm('Remove this choreography assignment?'))onSave(rows.filter(x=>x.id!==a.id));});
    });
    const form=node('div',region);form.hidden=true;
    button(region,'Assign to Class or Group',()=>{form.hidden=!form.hidden;if(!form.hidden)type.focus();});
    const type=label(form,'Assign to','select');
    for(const [value,text] of [['class','Saved class'],['group','Named group']]){const o=node('option',type,text);o.value=value;}
    const classSelect=label(form,'Class','select');
    const blank=node('option',classSelect,classes.length?'Choose a class':'Create a class in My Classes first');blank.value='';
    classes.forEach(c=>{const o=node('option',classSelect,className(c));o.value=c.id;});
    const group=label(form,'Group name','input');group.type='text';group.placeholder='e.g. Junior competition team';
    const message=node('p',form);message.setAttribute('role','status');
    function sync(){classSelect.parentNode.hidden=type.value!=='class';group.parentNode.hidden=type.value!=='group';message.textContent='';}
    type.onchange=sync;type.value=classes.length?'class':'group';sync();
    button(form,'Save Assignment',()=>{
      const c=classes.find(x=>x.id===classSelect.value),name=group.value.trim();
      const candidate=type.value==='class'?(c?{kind:'class',classId:c.id,label:className(c)}:null):(name?{kind:'group',label:name}:null);
      if(!candidate){message.textContent='Choose a class or enter a group name.';return;}
      if(rows.some(a=>a.kind===candidate.kind&&(a.kind==='class'?a.classId===candidate.classId:a.label.toLowerCase()===candidate.label.toLowerCase()))){message.textContent='Already assigned.';return;}
      onSave([...rows,{id:crypto.randomUUID(),...candidate}]);
    });
  }
  function renderClass(parent,c){
    const region=node('section',parent);region.className='choreo-assignments';
    node('h3',region,'Assigned choreography');
    let routines;try{routines=readEntries('choreography').filter(r=>r.assignments?.some(a=>a.kind==='class'&&a.classId===c.id));}catch{node('p',region,'Could not open choreography.');return;}
    if(!routines.length){node('p',region,'No choreography assigned.');return;}
    for(const r of routines){const part=node('section',region);node('h4',part,r.values[0]);if(r.values[1])node('p',part,'Song: '+r.values[1]);if(r.values[2])node('p',part,r.values[2]);if(r.videoId)savedVideo(part,r.videoId);}
  }
  window.TeachChoreography={editor,savedVideo,releaseSaved,remove,assignments,renderClass};
})();
