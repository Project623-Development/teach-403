(() => {
  const container = document.querySelector("#culture-stories");
  if (!container) return;

  const stories = [
    {
      title: "When the break got longer",
      place: "The Bronx · 1973",
      imagine: "Picture the room and the dancers waiting for their favorite part of the record.",
      paragraphs: [
        "Picture a recreation room at 1520 Sedgwick Avenue in the Bronx. It's August 1973, and Cindy Campbell is throwing a back-to-school party. Her brother, DJ Kool Herc, is behind the turntables. Imagine the sound of people talking just before the music starts.",
        "A break comes around. The instruments drop away and the drums have room to speak. Imagine being a dancer who wants that moment to last. Herc became known for extending breaks, moving between records to give dancers more time with the rhythm.",
        "Picture a dancer who was standing at the wall a moment ago. Now there's room to try one step, repeat it, and change it. Imagine what the room sounds like when someone else answers with a step of their own."
      ],
      question: "What did the longer break make possible for the dancer?",
      source: ["1520 Sedgwick Avenue · The story of the party", "https://birthplaceofhiphop.nyc/our-story/"]
    },
    {
      title: "A circle with room for one more",
      place: "Breaking and the cypher · An imagined scene",
      imagine: "Picture the shape of the circle and the moment someone decides to step in.",
      paragraphs: [
        "Imagine a group of dancers forming a circle. You can still see the floor in the middle. Someone steps in and starts upright, shifting their weight and playing with the beat. In breaking, those upright steps are called toprock.",
        "A second dancer watches from the edge. They notice a pause in the first dancer's round. When the center opens up again, they step in and answer with a pause of their own. The two rounds look different, but you can see what connects them.",
        "That circle is a cypher. Picture the people at its edges. Some clap. Some watch closely. Some are deciding when to take their turn. Imagine how the circle changes when the group makes space for a dancer who hasn't stepped in yet."
      ],
      question: "How could you make space for someone who hasn't taken a turn?",
      source: ["Oxford Academic · The Camera in the Cypher", "https://academic.oup.com/edited-volume/45132/chapter-abstract/386580015"]
    },
    {
      title: "Two turntables, one conversation",
      place: "DJing and MCing · An imagined scene",
      imagine: "Listen for a moment when the DJ, MC, or crowd changes what happens next.",
      paragraphs: [
        "Imagine a DJ listening to a record through headphones while a different passage is playing out loud. Grandmaster Flash became known for techniques that let him find and repeat parts of records with precision.",
        "Now picture an MC with a microphone near the DJ. The DJ gives the room a beat. The MC fits words around it, leaving a gap where the crowd can answer. The first answer is quiet. The MC tries the call again and waits an extra beat.",
        "This time, the crowd answers together. Picture three parts of the same conversation: the DJ choosing the sound, the MC shaping the phrase, and the crowd deciding how to respond. What would change if one part stayed quiet?"
      ],
      question: "Who changed the energy in the room, and what did they do?",
      source: ["Berklee · Grandmaster Flash and turntable technique", "https://www.berklee.edu/news/scene-berklee-grandmaster-flash"]
    },
    {
      title: "Letters with a rhythm",
      place: "Graffiti writing and visual style · An imagined scene",
      imagine: "Give the letters a color, a shape, and a way of moving.",
      paragraphs: [
        "Imagine opening a sketchbook and writing a name in plain letters. On the next page, the first letter grows taller than the others. One letter leans forward. Another has an edge so sharp it looks like it could stop the rest.",
        "Graffiti writers in New York developed distinctive ways of writing names and building letterforms. The Museum of the City of New York's Martin Wong collection includes work on paper and canvas as well as material connected to the city's graffiti movement.",
        "Picture the name you saw in your mind. If the tall letter were a dancer, how would it stand? If the leaning letter had to cross the floor, how would it go? Try one shape with your body, then show how it could change on the next beat."
      ],
      question: "Which detail in your imagined lettering gave you an idea for movement?",
      source: ["Museum of the City of New York · Above Ground", "https://www.mcny.org/exhibition/above-ground-art-martin-wong-graffiti-collection"]
    }
  ];

  const speech = window.speechSynthesis;
  const canPlay = Boolean(speech && window.SpeechSynthesisUtterance);
  let active;

  function add(parent, tag, text) {
    const child = document.createElement(tag);
    child.textContent = text;
    parent.append(child);
    return child;
  }

  function finish(session, status) {
    if (active !== session) return;
    active = undefined;
    session.play.textContent = "Play story";
    session.stop.hidden = true;
    session.status.textContent = status;
  }

  function stop(status = "Story stopped.") {
    if (!active) return;
    finish(active, status);
    speech.cancel();
  }

  let voicePicker;
  let voices = [];
  if (canPlay) {
    const voiceLabel = add(container, "label", "Narration voice");
    voicePicker = add(voiceLabel, "select", "");
    voicePicker.setAttribute("aria-label", "Narration voice");
    let savedVoice = "";
    try {
      savedVoice = localStorage.getItem("teach623-story-voice") || "";
    } catch { /* The picker still works for this visit. */ }

    function rankVoice(voice) {
      const quality = /premium|enhanced|natural|neural/i.test(voice.name) ? 100 : 0;
      const familiar = /samantha|ava|allison|serena|daniel|karen/i.test(voice.name) ? 5 : 0;
      return quality + familiar + (/^en[-_]US$/i.test(voice.lang) ? 10 : 0);
    }

    function updateVoices() {
      voices = (speech.getVoices?.() || []).filter(voice => /^en(?:[-_]|$)/i.test(voice.lang))
        .sort((a, b) => rankVoice(b) - rankVoice(a) || a.name.localeCompare(b.name));
      voicePicker.replaceChildren();
      add(voicePicker, "option", "Automatic").value = "";
      for (const voice of voices) {
        add(voicePicker, "option", voice.name + " · " + voice.lang).value = voice.voiceURI;
      }
      voicePicker.value = voices.some(voice => voice.voiceURI === savedVoice) ? savedVoice : "";
    }

    voicePicker.onchange = () => {
      savedVoice = voicePicker.value;
      try {
        localStorage.setItem("teach623-story-voice", savedVoice);
      } catch { /* Leave the selected voice available for this visit. */ }
    };
    updateVoices();
    speech.addEventListener?.("voiceschanged", updateVoices);
  }

  for (const story of stories) {
    const card = add(container, "details", "");
    card.className = "culture-story";
    add(card, "summary", story.title);
    add(card, "p", story.place).className = "story-context";
    add(card, "p", "Before you listen: " + story.imagine);
    const controls = add(card, "div", "");
    controls.className = "story-controls";
    const play = add(controls, "button", "Play story");
    const stopButton = add(controls, "button", "Stop story");
    play.type = stopButton.type = "button";
    stopButton.hidden = true;
    play.hidden = !canPlay;
    const status = add(card, "small", canPlay ? "" : "Use the transcript to read this story aloud.");
    status.setAttribute("role", "status");

    const transcript = add(card, "details", "");
    add(transcript, "summary", "Read transcript");
    for (const paragraph of story.paragraphs) add(transcript, "p", paragraph);
    add(card, "h3", "Imagine and share");
    const prompts = add(card, "ol", "");
    add(prompts, "li", "During the story, listen for a word or phrase that catches your attention. Picture a moment that goes with it.");
    add(prompts, "li", "At a pause or when the story ends, share what you imagined and the word or phrase that sparked it.");
    add(prompts, "li", story.question);
    const link = add(card, "a", story.source[0]);
    link.href = story.source[1];
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    play.onclick = () => {
      if (active?.play === play) {
        if (speech.paused) {
          speech.resume();
          play.textContent = "Pause story";
          status.textContent = "Playing story.";
        } else {
          speech.pause();
          play.textContent = "Resume story";
          status.textContent = "Paused. Share what you pictured or a word you heard.";
        }
        return;
      }

      stop();
      const utterance = new SpeechSynthesisUtterance(story.paragraphs.join("\n\n"));
      const voice = voices.find(candidate => candidate.voiceURI === voicePicker?.value) || voices[0];
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || "en-US";
      utterance.rate = .86;
      const session = {play, stop: stopButton, status, utterance};
      active = session;
      utterance.onend = () => finish(session, "Story complete. Share what you pictured and which words stood out.");
      utterance.onerror = () => {
        if (active !== session) return;
        transcript.open = true;
        finish(session, "Audio could not play. You can read the transcript aloud.");
      };
      stopButton.hidden = false;
      play.textContent = "Pause story";
      status.textContent = "Playing story.";
      try {
        speech.speak(utterance);
      } catch {
        utterance.onerror();
      }
    };
    stopButton.onclick = () => stop();
    card.addEventListener("toggle", () => {
      if (!card.open && active?.play === play) stop();
    });
  }

  window.addEventListener("pagehide", () => stop());
})();
