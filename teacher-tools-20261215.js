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
  const schedule=window.CrewSchedule;
  let selectedDate="", calendarMonth=schedule.today().slice(0,7), editingDate=null;
  let repeat, repeatDays=[], until, recurrencePanel, calendar, calendarToggle, dateBanner, allButton;
  if(isClasses){
    const controls=document.createElement("section");
    controls.className="schedule-controls";
    form.before(controls);
    calendarToggle=addText(controls,"button","Calendar");
    calendarToggle.type="button"; calendarToggle.setAttribute("aria-expanded","false");
    allButton=addText(controls,"button","Show all classes"); allButton.type="button";
    dateBanner=addText(controls,"p","All saved classes · recurring sessions shown for the next 4 weeks");
    calendar=document.createElement("section");calendar.className="schedule-calendar";calendar.hidden=true;controls.append(calendar);
    calendarToggle.onclick=()=>{calendar.hidden=!calendar.hidden;calendarToggle.setAttribute("aria-expanded",String(!calendar.hidden));drawCalendar();};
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
    repeat.onchange=updateRepeat;fields[2].addEventListener("change",updateRepeat);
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
    if(isClasses){fields[2].disabled=false;fields[2].value=selectedDate;recurrencePanel.hidden=false;recurrencePanel.sync();}
    cancel.hidden = true;
    saveButton.textContent = config.save;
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

  function drawCalendar(){
    if(!isClasses)return;
    calendar.replaceChildren();
    dateBanner.textContent=selectedDate?new Date(selectedDate+"T12:00:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"})+" · edit or add classes below":"All saved classes · recurring sessions shown for the next 4 weeks";
    const nav=document.createElement("div");nav.className="calendar-nav";calendar.append(nav);
    function moveMonth(delta){const d=new Date(calendarMonth+"-01T12:00:00Z");d.setUTCMonth(d.getUTCMonth()+delta);calendarMonth=d.toISOString().slice(0,7);drawCalendar();}
    const prev=addText(nav,"button","Previous");prev.type="button";prev.onclick=()=>moveMonth(-1);
    addText(nav,"strong",new Date(calendarMonth+"-01T12:00:00Z").toLocaleDateString("en-US",{month:"long",year:"numeric",timeZone:"UTC"}));
    const next=addText(nav,"button","Next");next.type="button";next.onclick=()=>moveMonth(1);
    const grid=document.createElement("div");grid.className="calendar-grid";calendar.append(grid);
    schedule.weekdays.forEach(d=>addText(grid,"span",d.slice(0,3)));
    const first=calendarMonth+"-01";const start=schedule.day(first);
    for(let i=0;i<start;i++)addText(grid,"span","");
    for(let date=first;date.slice(0,7)===calendarMonth;date=schedule.plus(date,1)){
      const count=schedule.sessions(entries,date).length;
      const b=addText(grid,"button",date.slice(-2).replace(/^0/,"")+(count?" •"+count:""));b.type="button";
      b.setAttribute("aria-label",date+(count?", "+count+" classes":""));b.setAttribute("aria-pressed",String(date===selectedDate));
      if(date===schedule.today())b.classList.add("calendar-today");
      const chosen=date;b.onclick=()=>{selectedDate=chosen;clearEditor();render();fields[0].focus();};
    }
    const todayButton=addText(calendar,"button","Today");todayButton.type="button";todayButton.onclick=()=>{selectedDate=schedule.today();calendarMonth=selectedDate.slice(0,7);clearEditor();render();};
  }
  function editEntry(entry,occurrence=false){
    editing=entry.id;editingDate=occurrence?entry.occurrenceDate:null;
    const source=occurrence?entry:entries.find(x=>x.id===entry.id);
    fields.forEach((field,index)=>{field.value=source.values[index];});
    if(isClasses){
      fields[2].disabled=occurrence;recurrencePanel.hidden=occurrence;
      repeat.checked=schedule.repeating(source);repeatDays.forEach((c,i)=>{c.checked=source.repeat?.days?.includes(i)||false;});until.value=source.repeat?.until||"";recurrencePanel.sync();
    }
    cancel.hidden=false;saveButton.textContent=occurrence?"Update this date":"Update";fields[0].focus();
  }
  function render() {
    content.replaceChildren();
    if(isClasses)drawCalendar();
    const visible=isClasses?schedule.sessions(entries,selectedDate):entries;
    if(isClasses&&!visible.length)addText(content,"p","No classes scheduled for this date. Add one above.");
    for (const entry of visible) {
      const card = document.createElement("article");
      addText(card, "h2", entry.values[0]);
      entry.values.slice(1).forEach((value, index) => {
        const [label,type] = config.fields[index + 1];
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
          if(!confirm(`Delete "${entry.values[0]}"?`))return;
          if(persist(entries.filter(item=>item.id!==entry.id))){if(editing===entry.id)clearEditor();status.textContent="Deleted.";render();}
        };
      }
      if (view === "curriculum") {
        const assign = addText(card, "button", "Assign to Class");
        assign.type = "button";
        assign.onclick = () => window.CrewClassLinks.assignDialog({kind:"curriculum",itemId:entry.id,onSaved:()=>{status.textContent="Curriculum assigned to class."; }});
      }
      if (view === "classes") window.CrewClassLinks.renderClass(card,entry,render,message=>{status.textContent=message;});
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
  form.onsubmit = event => {
    event.preventDefault();
    const values = fields.map(field => field.value.trim());
    if (values.some(value => !value)) {
      status.textContent = "Fill in all fields.";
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
    const next=editing?entries.map(entry=>{
      if(entry.id!==editing)return entry;
      if(editingDate)return {...entry,exceptions:{...entry.exceptions,[editingDate]:values}};
      return {...entry,values,...(isClasses?{repeat:recurrence}:{} )};
    }):[...entries,{id:crypto.randomUUID(),values,...(isClasses?{repeat:recurrence}:{} )}];
    if (!persist(next)) return;
    const keepDate=isClasses?(selectedDate||values[2]):"";
    const keepStudio=isClasses?values[1]:"";
    const keepRepeat=!editing&&recurrence;
    status.textContent = "Saved on this device.";
    clearEditor();
    if(isClasses){fields[2].value=keepDate;fields[1].value=keepStudio;if(keepRepeat){repeat.checked=true;repeatDays.forEach((c,i)=>c.checked=keepRepeat.days.includes(i));until.value=keepRepeat.until;recurrencePanel.sync();}}
    render();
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
  const rec = window.createMusicRecommendations({form, content, query, era, addText});
  addText(form, "button", "Find music");
  function renderMusic() {
    const term = query.value.trim();
    const decade = era.value;
    const c = rec.criteria();
    const baseTerm = [window.TEACH_GENRE, term, c.style, c.movement, c.purpose].filter(Boolean).join(" ") + " dance music";
    const searchTerm = [baseTerm, decade ? decade + "s" : "", c.energy ? c.energy + " energy" : "", c.occasion, c.age ? c.age + " dance class" : "", c.clean ? "instrumental clean version" : ""].filter(Boolean).join(" ");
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
  form.onsubmit = event => {event.preventDefault();renderMusic();};
  for (const control of [...Object.values(rec.controls), era, rec.clean]) control.addEventListener("change",renderMusic);
  renderMusic();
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


