(() => {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const selector = 'textarea, input:not([type]), input[type="text"], input[type="search"], input[type="number"]';
  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent || "")
    || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  let active;

  function cancelDictation() {
    if (!active) return;
    const {recognition, button, message, idleButtonText} = active;
    active = undefined;
    button.textContent = idleButtonText;
    message.textContent = "";
    recognition.abort();
  }

  function durationDigits(transcript) {
    const phrase = transcript.toLowerCase().replace(/\bminutes?\b/g, "").replace(/[^a-z0-9]+/g, " ").trim();
    if (/^\d+$/.test(phrase)) return phrase;
    const units = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
    const tens = "zero ten twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
    const words = phrase.split(" ").filter(word => word !== "and");
    let value = 0;
    for (const word of words) {
      if (word === "hundred" && value === 1) value = 100;
      else if (units.includes(word)) value += units.indexOf(word);
      else if (tens.includes(word)) value += tens.indexOf(word) * 10;
      else return "";
    }
    return String(value);
  }

  for (const field of document.querySelectorAll(selector)) {
    const label = field.labels?.[0];
    if (!label) continue;
    const name = label.textContent.trim();
    // A numeric-only keyboard may not expose a microphone.
    const preferKeyboard = appleMobile && field.type !== "number";
    const controls = document.createElement("div");
    controls.className = "dictation-controls";
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Dictate";
    const message = document.createElement("small");
    message.setAttribute("role", "status");
    button.setAttribute("aria-label", "Dictate " + name);
    const keyboard = document.createElement("button");
    keyboard.type = "button";
    keyboard.textContent = preferKeyboard ? "Keyboard mic" : "Use keyboard";
    keyboard.hidden = !preferKeyboard;
    keyboard.setAttribute("aria-label", "Open keyboard for " + name);
    keyboard.onclick = () => {
      cancelDictation();
      field.focus();
      message.textContent = "Tap the microphone on your keyboard to dictate.";
    };
    if (preferKeyboard) {
      button.textContent = "Browser dictation";
      controls.append(keyboard, button, message);
    } else {
      controls.append(button, keyboard, message);
    }
    label.after(controls);
    const idleButtonText = button.textContent;

    button.onclick = () => {
      if (active?.button === button) {
        active.recognition.stop();
        return;
      }
      cancelDictation();
      keyboard.hidden = !preferKeyboard;
      if (!Recognition) {
        keyboard.hidden = false;
        field.focus();
        message.textContent = "If available, use the microphone on your keyboard.";
        return;
      }
      const recognition = new Recognition();
      recognition.lang = document.documentElement.lang || navigator.language || "en-US";
      recognition.interimResults = true;
      const session = {recognition, button, message, idleButtonText};
      const initialValue = field.value;
      let latest = "";
      let committed = false;
      let failed = false;
      active = session;
      button.textContent = "Stop dictation";
      message.textContent = "Starting microphone…";
      recognition.onaudiostart = () => {
        if (active === session && !latest) message.textContent = "Listening. Speak now.";
      };
      recognition.onresult = event => {
        if (active !== session) return;
        const results = Array.from(event.results);
        latest = results
          .map(result => result[0].transcript.trim()).filter(Boolean).join(" ");
        if (latest) message.textContent = "Heard: " + latest;
      };
      function commit() {
        if (!latest || committed) return;
        committed = true;
        if (field.type === "number") {
          const digits = durationDigits(latest);
          if (!digits || Number(digits) < Number(field.min) || Number(digits) > Number(field.max)) {
            message.textContent = "Say a number from " + field.min + " to " + field.max + ".";
            return;
          }
          field.value = digits;
        } else {
          const append = field.tagName === "TEXTAREA" || field.type === "text" || !field.type;
          const current = field.value;
          if (current !== initialValue) {
            message.textContent = "The field changed while dictating. Try again.";
            return;
          }
          field.value = append && initialValue.trim()
            ? initialValue.trimEnd() + " " + latest
            : latest;
        }
        field.dispatchEvent(new Event("input", {bubbles: true}));
        message.textContent = failed ? "Dictation stopped. Review the text captured." : "Text added. You can edit it.";
      }
      recognition.onerror = event => {
        if (active !== session) return;
        failed = true;
        keyboard.hidden = false;
        if (latest) commit();
        else if (event.error === "no-speech") message.textContent = "No speech heard. Wait for “Speak now” and retry.";
        else if (event.error === "not-allowed" || event.error === "audio-capture") message.textContent = "Microphone unavailable. Check your permission or use the keyboard.";
        else message.textContent = "Dictation was interrupted. Retry or use the keyboard.";
      };
      recognition.onend = () => {
        if (active !== session) return;
        active = undefined;
        button.textContent = idleButtonText;
        if (latest) commit();
        else if (!failed) {
          keyboard.hidden = false;
          message.textContent = "No speech captured. Try again or use the keyboard.";
        }
      };
      try {
        recognition.start();
      } catch {
        active = undefined;
        button.textContent = idleButtonText;
        keyboard.hidden = false;
        message.textContent = "Dictation unavailable. Retry or use the keyboard.";
      }
    };
  }
  document.addEventListener("submit", cancelDictation, true);
  document.addEventListener("click", event => {
    if (active && event.target.closest("button") !== active.button && !event.target.closest(".dictation-controls")) {
      if (event.target.closest("button")) cancelDictation();
    }
  }, true);
  window.addEventListener("pagehide", cancelDictation);
})();
