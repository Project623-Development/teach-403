const tools = {
  curriculum: {title: "Curriculum Builder", save: "Save curriculum", fields: [
    ["Series name"], ["Level"], ["Weekly goals and lesson outline", "textarea"]
  ]},
  choreography: {title: "Choreography Builder", save: "Save choreography", fields: [
    ["Routine name"], ["Song"], ["Moves, counts and formations", "textarea"]
  ]},
  classes: {title: "My Classes", save: "Save class", fields: [
    ["Class name"], ["Studio"], ["Date", "date"], ["Start time", "time"], ["End time", "time"]
  ]},
  notes: {title: "Teacher Notes", save: "Save note", fields: [
    ["Title"], ["Note", "textarea"]
  ]}
};

const view = location.hash.slice(1) || new URLSearchParams(location.search).get("view");
const title = document.querySelector("#tool-title");
const form = document.querySelector("#tool-form");
const status = document.querySelector("#tool-status");
const content = document.querySelector("#tool-content");

function addText(parent, tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  parent.append(node);
  return node;
}

function addField(label, type = "text") {
  if (type === "time") {
    const wrapper = document.createElement("fieldset");
    wrapper.className = "time-picker-12";
    addText(wrapper, "legend", label);
    const row = document.createElement("div");
    row.className = "time-picker-row";
    wrapper.append(row);
    form.append(wrapper);
    function select(part, choices) {
      const control = document.createElement("select");
      control.setAttribute("aria-label", label + " " + part);
      control.required = true;
      control.add(new Option(part, ""));
      for(const value of choices) control.add(new Option(value, value));
      row.append(control);
      return control;
    }
    const hour = select("Hour", Array.from({length:12}, (_,i)=>String(i+1)));
    const minute = select("Minute", Array.from({length:60}, (_,i)=>String(i).padStart(2,"0")));
    const period = select("AM/PM", ["AM","PM"]);
    return {
      get value() { return window.CrewClassLinks.to24Hour(hour.value, minute.value, period.value); },
      set value(raw) {
        const m = /^(\d{2}):(\d{2})$/.exec(String(raw || ""));
        if (!m || Number(m[1]) > 23 || Number(m[2]) > 59) { hour.value=minute.value=period.value=""; return; }
        const h = Number(m[1]);
        hour.value=String(h % 12 || 12); minute.value=m[2]; period.value=h < 12 ? "AM" : "PM";
      },
      focus() { hour.focus(); }
    };
  }
  const wrapper = addText(form, "label", label);
  const field = document.createElement(type === "textarea" ? "textarea" : "input");
  if (type !== "textarea") field.type = type;
  field.required = true;
  wrapper.append(field);
  return field;
}

function openEditor(config) {
  title.textContent = config.title;
  form.hidden = false;
  const key = `teach623-teacher-${view}-${window.TEACH_SCOPE}`;
  const fields = config.fields.map(args => addField(...args));
  if (view === "curriculum") {
    fields[2].placeholder = "Week 1: Foundations\nWeek 2: Footwork\nWeek 3: Musicality";
    addText(form, "p", "Enter each week on a new line, starting with Week 1, Week 2, and so on.");
  }
  const isClasses=view === "classes";
  const isChoreography=view === "choreography";
  const choreo=window.TeachChoreography;
  if(isChoreography){fields[2].required=false;fields[2].placeholder="Optional if you record a video"; }
  const videoEditor=isChoreography?choreo.editor(form):null;
  const schedule=window.CrewSchedule;
  let selectedDate="", editingDate=null;
  let repeat, repeatDays=[], until, recurrencePanel, dateBanner, allButton;
  if(isClasses){
    const controls=document.createElement("section");
    controls.className="schedule-controls";
    form.before(controls);
    allButton=addText(controls,"button","Show all classes"); allButton.type="button";
    dateBanner=addText(controls,"p","All saved classes · recurring sessions shown for the next 4 weeks");
    allButton.onclick=()=>{selectedDate="";clearEditor();render();};
    recurrencePanel=document.createElement("fieldset");recurrencePanel.className="schedule-recurrence";
    addText(recurrencePanel,"legend","Recurring schedule");
    const repeatLabel=addText(recurrencePanel,"label","Repeat weekly");
    repeat=document.createElement("input");repeat.type="checkbox";repeatLabel.prepend(repeat);
    const dayGroup=document.createElement("div");dayGroup.className="schedule-weekdays";recurrencePanel.append(dayGroup);
    schedule.weekdays.forEach((name,i)=>{const l=addText(dayGroup,"label",name.slice(0,3));const c=document.createElement("input");c.type="checkbox";c.value=i;c.setAttribute("aria-label",name);l.prepend(c);repeatDays.push(c);});
    const endLabel=addText(recurrencePanel,"label","Repeat until (optional)");
    until=document.createElement("input");until.type="date";endLabel.append(until);
    function updateRepeat(){dayGroup.hidden=endLabel.hidden=!repeat.checked;if(repeat.checked&&!repeatDays.some(c=>c.checked)&&schedule.validDate(fields[2].value))repeatDays[schedule.day(fields[2].value)].checked=true;}
    repeat.onchange=updateRepeat;
    fields[2].addEventListener("change",()=>{updateRepeat();if(!editing){selectedDate=schedule.validDate(fields[2].value)?fields[2].value:"";render();}});
    recurrencePanel.sync=updateRepeat;form.append(recurrencePanel);updateRepeat();
  }
  const saveButton = addText(form, "button", config.save);
  const cancel = addText(form, "button", "Cancel edit");
  cancel.type = "button";
  cancel.hidden = true;
  let entries = [];
  let editing = null;

  function clearEditor() {
    editing = null;
    editingDate = null;
    form.reset();
    if(videoEditor)videoEditor.reset();
    if(isClasses){fields[2].disabled=false;fields[2].value=selectedDate;recurrencePanel.hidden=false;recurrencePanel.sync();}
    cancel.hidden = true;
    saveButton.textContent = config.save;
  }

  // A successful save is the only place this dialog is shown. No HTML is injected.
  function classNotice(saved, values, wasEditing=false) {
    const dialog=document.createElement("dialog");
    dialog.className="schedule-save-dialog";
    dialog.setAttribute("aria-labelledby","schedule-save-heading");
    const heading=addText(dialog,"h2",saved?(wasEditing?"Schedule updated!":"Congratulations! Your schedule is saved!"):"Class already scheduled");
    heading.id="schedule-save-heading";
    addText(dialog,"p",saved?"Your class has been saved on this device.":"This class is already in your schedule. No duplicate was added.");
    addText(dialog,"p",values[0]+" · "+values[1]);
    addText(dialog,"p",new Date(values[2]+"T12:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})+" · "+window.CrewClassLinks.formatTime(values[3])+" – "+window.CrewClassLinks.formatTime(values[4]));
    const viewSaved=addText(dialog,"button","View saved classes");viewSaved.type="button";
    const another=addText(dialog,"button",saved?"Add another class":"Return to form");another.type="button";another.className="schedule-dialog-secondary";
    viewSaved.onclick=()=>{dialog.close();content.scrollIntoView({behavior:"smooth",block:"start"});content.setAttribute("tabindex","-1");content.focus({preventScroll:true});};
    another.onclick=()=>{dialog.close();fields[0].focus();};
    dialog.addEventListener("close",()=>dialog.remove(),{once:true});
    document.body.append(dialog);dialog.showModal();
  }
  function classMatches(a,b){
    const normalize=value=>String(value||"").trim().replace(/\s+/g," ").toLowerCase();
    return normalize(a[0])===normalize(b[0])&&normalize(a[1])===normalize(b[1])&&a[3]===b[3]&&a[4]===b[4];
  }
  function duplicateClass(values, recurrence){
    return entries.some(entry=>{
      if(entry.id===editing)return false;
      const existing=schedule.onDate(entry,values[2]);
      if(existing&&classMatches(existing.values,values))return true;
      if(!recurrence||!classMatches(entry.values,values))return false;
      // Also reject an existing one-time class covered by the new repeat schedule.
      if(!schedule.repeating(entry))return entry.values[2]>=values[2]&&(!recurrence.until||entry.values[2]<=recurrence.until)&&recurrence.days.includes(schedule.day(entry.values[2]));
      // Identical weekly series with different start dates can still overlap.
      const days=recurrence.days.filter(d=>entry.repeat.days.includes(d));
      if(!days.length)return false;
      const start=entry.values[2]>values[2]?entry.values[2]:values[2];
      const ends=[recurrence.until,entry.repeat.until].filter(Boolean).sort();
      const end=ends[0];
      for(let i=0;i<7;i++){const date=schedule.plus(start,i);if((!end||date<=end)&&days.includes(schedule.day(date)))return true;}
      return false;
    });
  }

  function persist(next) {
    try {
      localStorage.setItem(key, JSON.stringify(next));
      entries = next;
      return true;
    } catch {
      status.textContent = "The browser could not save your changes.";
      return false;
    }
  }

  function updateDateBanner(){
    if(!isClasses)return;
    dateBanner.textContent=selectedDate?new Date(selectedDate+"T12:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})+" · edit or add classes below":"All saved classes · recurring sessions shown for the next 4 weeks";
  }
  function editEntry(entry,occurrence=false){
    if(saveButton.disabled)return;
    editing=entry.id;editingDate=occurrence?entry.occurrenceDate:null;
    const source=occurrence?entry:entries.find(x=>x.id===entry.id);
    fields.forEach((field,index)=>{field.value=source.values[index];});
    if(videoEditor)videoEditor.reset(source.videoId);
    if(isClasses){
      fields[2].disabled=occurrence;recurrencePanel.hidden=occurrence;
      repeat.checked=schedule.repeating(source);repeatDays.forEach((c,i)=>{c.checked=source.repeat?.days?.includes(i)||false;});until.value=source.repeat?.until||"";recurrencePanel.sync();
    }
    cancel.hidden=false;saveButton.textContent=occurrence?"Update this date":"Update";fields[0].focus();
  }
  function render() {
    choreo?.releaseSaved();
    content.replaceChildren();
    if(isClasses)updateDateBanner();
    const visible=isClasses?schedule.sessions(entries,selectedDate):entries;
    if(isClasses&&!visible.length)addText(content,"p",selectedDate?"No classes scheduled for this date. Add one above.":"No classes saved. Add one above.");
    for (const entry of visible) {
      const card = document.createElement("article");
      addText(card, "h2", entry.values[0]);
      entry.values.slice(1).forEach((value, index) => {
        const [label,type] = config.fields[index + 1];
        if(isChoreography&&!value)return;
        addText(card, "p", `${label}: ${type === "time" ? window.CrewClassLinks.formatTime(value) : value}`);
      });
      if(isClasses&&entry.recurring){
        addText(card,"p","Repeats weekly: "+schedule.repeatLabel(entry));
        const edit=addText(card,"button","Edit this date");edit.type="button";edit.onclick=()=>editEntry(entry,true);
        const series=addText(card,"button","Edit recurring schedule");series.type="button";series.onclick=()=>editEntry(entry);
        const skip=addText(card,"button","Cancel this date");skip.type="button";skip.onclick=()=>{
          if(!confirm("Cancel this class on "+entry.occurrenceDate+" only? Other recurring dates remain."))return;
          if(persist(entries.map(e=>e.id===entry.id?{...e,exceptions:{...e.exceptions,[entry.occurrenceDate]:null}}:e))){clearEditor();status.textContent="Class date cancelled.";render();}
        };
      }else{
        const edit=addText(card,"button","Edit");edit.type="button";edit.onclick=()=>editEntry(entry);
        const del=addText(card,"button","Delete");del.type="button";del.onclick=()=>{
          if(saveButton.disabled||!confirm(`Delete "${entry.values[0]}"?`))return;
          if(persist(entries.filter(item=>item.id!==entry.id))){if(editing===entry.id)clearEditor();if(isChoreography&&entry.videoId)choreo.remove(entry.videoId).catch(()=>{});status.textContent="Deleted.";render();}
        };
      }
      if(isChoreography){
        if(entry.videoId)choreo.savedVideo(card,entry.videoId);
        choreo.assignments(card,entry,next=>{
          if(saveButton.disabled)return;
          if(persist(entries.map(x=>x.id===entry.id?{...x,assignments:next}:x))){status.textContent="Choreography assignments saved on this device.";render();}
        });
      }
      if (view === "curriculum") {
        const assign = addText(card, "button", "Assign to Class");
        assign.type = "button";
        assign.onclick = () => window.CrewClassLinks.assignDialog({kind:"curriculum",itemId:entry.id,onSaved:()=>{status.textContent="Curriculum assigned to class."; }});
      }
      if (view === "classes") {
        window.CrewClassLinks.renderClass(card,entry,render,message=>{status.textContent=message;});
        choreo?.renderClass(card,entry);
      }
      content.append(card);
    }
  }

  try {
    entries = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(entries)) throw new Error("Invalid saved entries");
    render();
  } catch {
    form.hidden = true;
    status.textContent = "The browser could not open the saved entries.";
    return;
  }

  cancel.onclick = clearEditor;
  form.onsubmit = async event => {
    event.preventDefault();
    if(saveButton.disabled)return;
    const values = fields.map(field => field.value.trim());
    if (values.some((value,i) => !value && !(isChoreography&&i===2&&videoEditor.hasVideo()))) {
      status.textContent = isChoreography?"Enter a routine name and song, plus written choreography or a video.":"Fill in all fields.";
      return;
    }
    if (view === "classes" && values[4] <= values[3]) {
      status.textContent = "End time must be after start time.";
      return;
    }
    let recurrence=null;
    if(isClasses&&repeat.checked&&!editingDate){
      const days=repeatDays.filter(c=>c.checked).map(c=>Number(c.value));
      if(!days.length||!days.includes(schedule.day(values[2]))){status.textContent="Select the weekday of the starting date (and any additional repeat days).";return;}
      if(until.value&&until.value<values[2]){status.textContent="Repeat end date cannot be before the starting date.";return;}
      recurrence={days,until:until.value};
    }
    if(isClasses&&duplicateClass(values,recurrence)){
      status.textContent="This class is already scheduled. No duplicate was added.";
      classNotice(false,values);
      return;
    }
    const wasEditing=Boolean(editing);
    const original=entries.find(entry=>entry.id===editing);
    let videoId;
    if(isChoreography){
      saveButton.disabled=cancel.disabled=true;
      try{videoId=await videoEditor.save();}
      catch(err){status.textContent=err.message;return;}
      finally{saveButton.disabled=cancel.disabled=false;}
    }
    const next=editing?entries.map(entry=>{
      if(entry.id!==editing)return entry;
      if(editingDate)return {...entry,exceptions:{...entry.exceptions,[editingDate]:values}};
      return {...entry,values,...(isClasses?{repeat:recurrence}:{} ),...(isChoreography?{videoId}: {})};
    }):[...entries,{id:crypto.randomUUID(),values,...(isClasses?{repeat:recurrence}:{} ),...(isChoreography?{videoId,assignments:[]}: {})}];
    if (!persist(next)) {if(isChoreography&&videoId&&videoId!==original?.videoId)choreo.remove(videoId).catch(()=>{});return;}
    if(isChoreography&&original?.videoId&&original.videoId!==videoId)choreo.remove(original.videoId).catch(()=>{});
    const keepDate=isClasses?(selectedDate||values[2]):"";
    const keepStudio=isClasses?values[1]:"";
    const keepRepeat=!editing&&recurrence;
    status.textContent = isClasses?(wasEditing?"Schedule updated successfully.":"Congratulations! Your schedule is saved."):"Saved on this device.";
    clearEditor();
    if(isClasses){fields[2].value=keepDate;fields[1].value=keepStudio;if(keepRepeat){repeat.checked=true;repeatDays.forEach((c,i)=>c.checked=keepRepeat.days.includes(i));until.value=keepRepeat.until;recurrencePanel.sync();}}
    render();
    if(isClasses)classNotice(true,values,wasEditing);
  };
}

let appleSearchId = 0;

function searchAppleTracks(term, limit = 12) {
  return new Promise((resolve, reject) => {
    const callback = "crewAppleTracks" + ++appleSearchId;
    const url = new URL("https://itunes.apple.com/search");
    url.search = new URLSearchParams({term, country: "US", entity: "song", limit: String(limit), callback});
    const request = document.createElement("script");
    const timeout = setTimeout(() => finish(reject, new Error("Apple Music timed out")), 10_000);

    function finish(handler, value) {
      clearTimeout(timeout);
      request.remove();
      delete window[callback];
      handler(value);
    }

    window[callback] = data => finish(resolve, Array.isArray(data?.results) ? data.results : []);
    request.onerror = () => finish(reject, new Error("Apple Music is unavailable"));
    request.src = url.href;
    document.head.append(request);
  });
}

async function showAppleTracks(term, button, results, decade = "") {
  button.disabled = true;
  results.textContent = "Looking up Apple Music tracks…";
  try {
    const tracks = await searchAppleTracks(term, decade ? 100 : 12);
    results.replaceChildren();
    const ids = new Set();
    for (const track of tracks) {
      const releaseYear = Number(String(track.releaseDate || "").slice(0, 4));
      if (decade && (!releaseYear || Math.floor(releaseYear / 10) * 10 !== Number(decade))) continue;
      if (!Number.isSafeInteger(track.trackId) || track.trackId <= 0 ||
          typeof track.trackName !== "string" || typeof track.artistName !== "string" ||
          ids.has(track.trackId)) continue;
      ids.add(track.trackId);
      const row = addText(results, "article", "");
      addText(row, "a", track.trackName + " — " + track.artistName).href =
        "https://music.apple.com/us/song/" + track.trackId;
      if (typeof track.collectionName === "string") addText(row, "p", track.collectionName);
      if (releaseYear) addText(row, "small", "Apple catalog release: " + releaseYear);
    }
    if (!ids.size) results.textContent = decade
      ? "No matches with an Apple catalog release date in the " + decade + "s. Try another search or select Any era."
      : "No Apple Music tracks found. Try the song title by itself.";
    else if (decade) addText(results, "small", "Filtered by Apple catalog release date; remasters and reissues may have later dates than the original recording.");
  } catch {
    results.textContent = "Apple Music lookup failed. Try again.";
  } finally {
    button.disabled = false;
  }
}

if (Object.hasOwn(tools, view)) {
  openEditor(tools[view]);
} else if (view === "music") {
  title.textContent = window.TEACH_GENRE + " Music Finder";
  form.hidden = false;
  const query = addField("Song, artist or style", "search");
  query.required = false;
  const eraLabel = addText(form, "label", "Era");
  const era = document.createElement("select");
  era.id = "music-era";
  era.name = "era";
  eraLabel.htmlFor = era.id;
  era.add(new Option("Any era", ""));
  for (const decade of [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020]) {
    era.add(new Option(decade + "s", String(decade)));
  }
  eraLabel.append(era);
  const quickConfirm = addText(form, "button", "Confirm Search");
  quickConfirm.type = "submit";
  const rec = window.createMusicRecommendations({form, content, query, era, addText});
  const fullConfirm = addText(form, "button", "Confirm Search");
  fullConfirm.type = "submit";
  content.tabIndex = -1;
  content.hidden = true;
  status.textContent = "Choose your search options, then tap Confirm Search.";
  function renderMusic() {
    const term = query.value.trim();
    const decade = era.value;
    const c = rec.criteria();
    const baseTerm = [window.TEACH_GENRE, term, c.style, c.movement, c.purpose].filter(Boolean).join(" ") + " dance music";
    const searchTerm = [baseTerm, decade ? decade + "s" : "", c.energy ? c.energy + " energy" : "", c.occasion, c.age ? c.age + " dance class" : "", c.clean ? "instrumental clean version" : ""].filter(Boolean).join(" ");
    content.hidden = false;
    content.replaceChildren();
    rec.render();
    addText(content,"h2","Find more music");
    for (const [name, url] of [
      ["Search Spotify", "https://open.spotify.com/search/"],
      ["Search YouTube", "https://www.youtube.com/results?search_query="]
    ]) {
      const row = document.createElement("p");
      const link = addText(row, "a", name);
      link.href = url + encodeURIComponent(searchTerm);
      content.append(row);
    }
    const appleButton = addText(content, "button", "Search Apple Music");
    appleButton.type = "button";
    const appleResults = document.createElement("section");
    appleResults.setAttribute("aria-label", "Apple Music tracks");
    appleResults.setAttribute("aria-live", "polite");
    content.append(appleResults);
    appleButton.onclick = () => showAppleTracks(term && !c.style && !c.movement && !c.purpose ? term : baseTerm, appleButton, appleResults, decade);
    status.textContent = "Preview tracks and check lyrics before using them in class.";
  }
  form.onsubmit = event => {
    event.preventDefault();
    renderMusic();
    content.focus({preventScroll:true});
    content.scrollIntoView({behavior:"auto",block:"start"});
  };
  function markSearchPending(){
    content.hidden = true;
    status.textContent = "Search options changed. Tap Confirm Search to see matching songs.";
  }
  for (const control of [...Object.values(rec.controls), era, rec.clean]) control.addEventListener("change",markSearchPending);
  for (const field of [query, rec.movement]) {field.addEventListener("input",markSearchPending);field.addEventListener("change",markSearchPending);}
} else if (view === "culture" && window.TEACH_GENRE !== 'Hip-Hop') {
  const g=window.TEACH_GENRE, h=window.TEACH_HISTORY[g];
  title.textContent=window.TEACH_DANCE_LABEL+' History';
  addText(content,'p',h.intro);
  for(const [heading,body] of h.sections){const card=document.createElement('article');addText(card,'h2',heading);addText(card,'p',body);content.append(card);}
  const card=document.createElement('article');addText(card,'h2','Read more');const link=addText(card,'a',h.source[0]);link.href=h.source[1];link.target='_blank';link.rel='noopener noreferrer';content.append(card);
} else if (view === "culture") {
  title.textContent = "Hip-Hop Culture";
  const history = document.createElement("section");
  history.id = "style-history";
  history.setAttribute("aria-label", "Dance style history");
  content.append(history);
  const stories = document.createElement("section");
  stories.id = "culture-stories";
  stories.setAttribute("aria-label", "Hip-hop stories");
  addText(stories, "h2", "Hip-hop stories");
  content.append(stories);
  addText(content, "h2", "Culture and classroom activities");
  const topics = [
    {
      title: "DJing and MCing",
      overview: "A break is a rhythmic passage dancers can respond to. DJs such as Grandmaster Flash developed ways to extend passages with turntables. MCs used rhythm, rhyme, and call-and-response to engage the crowd.",
      prompt: "Play a short, class-appropriate excerpt. Have students clap the steady beat, then take turns leading a call-and-response over it.",
      sources: [
        ["Grandmaster Flash and turntable technique", "Berklee", "https://www.berklee.edu/news/scene-berklee-grandmaster-flash"],
        ["The history of hip-hop and rap", "Library of Congress", "https://www.loc.gov/collections/songs-of-america/articles-and-essays/musical-styles/popular-songs-of-the-day/hip-hop-rap/"]
      ]
    },
    {
      title: "Breaking and the cypher",
      overview: "Breaking includes upright steps called toprock, floorwork, freezes, and power moves. In a cypher, participants form a circle and dancers take turns entering the space to respond to the music and each other.",
      prompt: "Start with one upright groove. Invite each dancer to take a short turn in the circle and leave room for the next dancer to enter.",
      sources: [
        ["Breaking basics and vocabulary", "NBC Olympics", "https://www.nbcolympics.com/news/everything-you-need-know-about-breakings-olympic-debut"],
        ["Early hip-hop dance and the cypher", "Oxford Academic (chapter abstract)", "https://academic.oup.com/edited-volume/45132/chapter-abstract/386580015"]
      ]
    },
    {
      title: "Graffiti and visual style",
      overview: "Graffiti writers use names and distinctive letterforms to communicate identity. Museum collections show how writers who worked in public spaces also developed pieces on canvas and paper.",
      prompt: "Choose one artwork from the exhibition. Have students describe the line, color, and movement they see, then sketch their own lettering on paper.",
      sources: [
        ["Above Ground: The Martin Wong Graffiti Collection", "Museum of the City of New York", "https://www.mcny.org/exhibition/above-ground-art-martin-wong-graffiti-collection"]
      ]
    },
    {
      title: "Teach with context",
      overview: "Introduce the style before teaching the steps. Name the community or tradition when you know it, credit the dancer or teacher behind your reference, and distinguish a foundation from your own variation.",
      prompt: "Ask students to describe one thing they learned about where a move came from and one choice they made while making it their own.",
      sources: [
        ["Hip-hop culture through objects and artists", "Smithsonian Institution", "https://www.si.edu/exhibitions/hip-hop-wont-stop-beat-rhymes-life%3Aevent-exhib-2804"],
        ["What Is Hip-Hop Dance?", "National Dance Society (PDF)", "https://nationaldancesociety.org/wp-content/uploads/2022/04/What-Is-Hip-Hop-Dance.pdf"]
      ]
    }
  ];

  for (const topic of topics) {
    const card = document.createElement("article");
    addText(card, "h2", topic.title);
    addText(card, "p", topic.overview);
    addText(card, "h3", "Try it in class");
    addText(card, "p", topic.prompt);
    addText(card, "h3", "Explore the topic");
    const links = document.createElement("ul");
    for (const [name, publisher, url] of topic.sources) {
      const item = document.createElement("li");
      const link = addText(item, "a", name + " · " + publisher);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      links.append(item);
    }
    card.append(links);
    content.append(card);
  }
} else {
  status.textContent = "Choose a teaching tool from the dashboard.";
}





