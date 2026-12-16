(() => {
  "use strict";
  const prefix = "teach403-teacher-beta:";
  try {
    const raw = window.localStorage;
    const keys = () => Array.from({length:raw.length}, (_,i)=>raw.key(i)).filter(k=>k && k.startsWith(prefix));
    const scoped = {
      getItem(key){return raw.getItem(prefix+String(key));},
      setItem(key,value){raw.setItem(prefix+String(key),String(value));},
      removeItem(key){raw.removeItem(prefix+String(key));},
      key(index){const k=keys()[index];return k===undefined?null:k.slice(prefix.length);},
      get length(){return keys().length;},
      clear(){for(const key of keys())raw.removeItem(key);}
    };
    Object.defineProperty(window,"localStorage",{value:scoped,configurable:true});
    if(window.localStorage!==scoped)throw new Error("Storage isolation unavailable");
    if(window.indexedDB){
      const rawDB=window.indexedDB;
      const scopedDB={
        open(name,...args){return rawDB.open(prefix+String(name),...args);},
        deleteDatabase(name){return rawDB.deleteDatabase(prefix+String(name));},
        cmp(a,b){return rawDB.cmp(a,b);}
      };
      Object.defineProperty(window,"indexedDB",{value:scopedDB,configurable:true});
      if(window.indexedDB!==scopedDB)throw new Error("Video storage isolation unavailable");
    }
    window.TEACH_TRIAL_SCOPED = true;
  } catch(err) {
    document.documentElement.style.visibility="hidden";
    location.replace("trial-expired.html?reason=storage");
  }
})();
