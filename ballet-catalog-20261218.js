(()=>{
 const profile=window.TEACH_METHOD_PROFILE;
 if(!profile||window.TEACH_GENRE!=='Ballet')return;
 const method=window.TEACH_BALLET_METHOD;
 const base=window.TEACH_CATALOGS.Ballet;
 const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
 const methodSensitive=/position of arms|preparatory arm position|^(first|second|third|fourth|fifth) arabesque$/i;
 const focusNames=new Set(profile.variants.map(x=>norm(x[0])));
 const shared=base.filter(m=>!methodSensitive.test(m.name)&&!focusNames.has(norm(m.name))).map(m=>({...m,tutorial:undefined,style:profile.name+' Ballet',methodKind:'shared',description:'Shared classical reference. Exact execution in this method requires instructor confirmation.'+(m.description?' '+m.description:'')}));
 const focus=profile.variants.map(([name,libraryLevel,description],i)=>({id:'ballet-'+method+'-focus-'+(i+1),name,libraryLevel,level:[0,1,1,2,3,4,5,5][libraryLevel],category:'Method focus',style:profile.name+' Ballet',methodKind:'focus',description,tutorial:window.TEACH_DEMO_CANDIDATES?.['ballet-'+method+'-focus-'+(i+1)],review:'draft',soloRoulette:!/partnering|pointe phrasing/.test(name.toLowerCase())}));
 window.TEACH_SHARED_BALLET=base;
 window.TEACH_MOVEMENTS=[...focus,...shared];
 window.TEACH_LIBRARY_REFERENCES.Ballet=[profile.source,...(profile.references||[]),window.TEACH_BALLET_COMPARISON_SOURCE];
})();

