(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const camera = $("practiceDialog");
  const recordFromDemo = $("practiceFromDemo");
  const start = $("practiceStart"), stop = $("practiceStop"), live = $("practiceLive");
  const view = $("practicePreview"), download = $("practiceDownload"), discard = $("practiceDiscard");
  const practicePlayer = $("practiceDemoPlayer");
  const practiceLink = $("practiceDemoLink");
  const cameraPlaceholder = $("practiceCameraPlaceholder");
  const status = $("practiceStatus"), indicator = $("practiceIndicator");
  let stream, recorder, clipUrl, timer, moveId, take = 0, pendingCamera = false;
  function release() {
    clearTimeout(timer);
    if (stream) stream.getTracks().forEach(track => track.stop());
    stream = undefined;
    live.srcObject = null;
    live.hidden = true;
    indicator.hidden = true;
    stop.hidden = true;
  }
  function clearClip() {
    view.removeAttribute("src");
    view.load();
    if (clipUrl) URL.revokeObjectURL(clipUrl);
    clipUrl = undefined;
    download.removeAttribute("href");
    download.hidden = view.hidden = discard.hidden = true;
    cameraPlaceholder.hidden = !live.hidden;
  }
  function closePractice() {
    ++take;
    pendingCamera = false;
    if (recorder && recorder.state !== "inactive") recorder.stop();
    recorder = undefined;
    release();
    clearClip();
    resetPlayer(practicePlayer);
  }
  function openPractice(move, {watchOnly = false, fromLesson = false} = {}) {
    closePractice();
    moveId = move.id;
    const tutorial = getTutorial(move);
    showPlayer(practicePlayer, move, tutorial);
    $("practiceDemoNote").hidden = !practicePlayer.hidden;
    practiceLink.hidden = !tutorial;
    if (tutorial) {
      practiceLink.href = tutorial.href;
      practiceLink.textContent = "Open tutorial on " + move.tutorial.publisher + (move.tutorial.matchReview ? " · Preview before teaching" : "");
    } else {
      const search = new URL("https://www.youtube.com/results");
      search.searchParams.set("search_query", move.name + " " + (window.TEACH_METHOD_PROFILE?.search || move.style) + " dance tutorial");
      practiceLink.href = search.href;
      practiceLink.textContent = "Find external video tutorials (not yet reviewed) for " + move.name;
      practiceLink.hidden = false;
    }
    $("closePractice").textContent = fromLesson ? "Back to lesson" : "Back to library";
    status.textContent = "";
    start.disabled = false;
    start.textContent = "Start recording";
    $("practiceTitle").textContent = (watchOnly ? "Watch demo: " : "Record yourself: ") + move.name;
    setRecordingView(!watchOnly);
    recordFromDemo.onclick = () => {
      $("practiceTitle").textContent = "Record yourself: " + move.name;
      setRecordingView(true);
      return startRecording();
    };
    camera.showModal();
  }

  function setRecordingView(enabled) {
    $("practiceInstructions").hidden = !enabled;
    $("practiceCameraPane").hidden = !enabled;
    camera.classList.toggle("with-camera", enabled);
    recordFromDemo.hidden = enabled;
    start.hidden = !enabled;
  }

  function resetPlayer(player) {
    player.hidden = true;
    player.removeAttribute("src");
  }

  function getTutorial(move) {
    try {
      const url = new URL(move.tutorial?.url);
      if (url.protocol === "https:" && !url.username && !url.password && move.tutorial.publisher) return url;
    } catch { /* The entry has no usable tutorial URL. */ }
    return null;
  }

  function showPlayer(player, move, tutorial) {
    if (tutorial?.hostname !== "www.youtube.com" || tutorial.pathname !== "/watch") return;
    const id = tutorial.searchParams.get("v");
    if (!/^[A-Za-z0-9_-]{11}$/.test(id || "")) return;
    const embed = new URL("https://www.youtube-nocookie.com/embed/" + id);
    embed.searchParams.set("playsinline", "1");
    const startAt = tutorial.searchParams.get("t");
    if (/^\d+$/.test(startAt || "")) embed.searchParams.set("start", startAt);
    player.src = embed.href;
    player.title = "Video demonstration for " + move.name;
    player.hidden = false;
  }

  function stopRecording() {
    clearTimeout(timer);
    if (recorder && recorder.state !== "inactive") {
      indicator.hidden = true;
      stop.hidden = true;
      recorder.stop();
      status.textContent = "Preparing your preview…";
    }
  }
  async function startRecording() {
    if (document.hidden || !camera.open || start.disabled) return;
    clearClip();
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      status.textContent = "Recording isn’t available in this browser. Try opening TEACH 403 in Safari or another browser that supports camera recording.";
      return;
    }
    const request = ++take;
    pendingCamera = true;
    start.disabled = true;
    start.hidden = true;
    status.textContent = "Waiting for camera permission…";
    try {
      const obtained = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false
      });
      if (request !== take || !camera.open || document.hidden) {
        obtained.getTracks().forEach(track => track.stop());
        if (request === take) cancelPendingCamera();
        return;
      }
      pendingCamera = false;
      stream = obtained;
      live.hidden = false;
      cameraPlaceholder.hidden = true;
      live.srcObject = stream;
      const selectedMime = ["video/mp4", "video/webm"].find(m => MediaRecorder.isTypeSupported?.(m));
      const recording = selectedMime ? new MediaRecorder(stream, { mimeType: selectedMime }) : new MediaRecorder(stream);
      recorder = recording;
      const chunks = [];
      recording.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      recording.onstop = () => {
        if (request !== take) return;
        release();
        recorder = undefined;
        start.disabled = false;
        start.hidden = false;
        if (!chunks.length) {
          cameraPlaceholder.hidden = false;
          status.textContent = "No video was captured. Try recording again.";
          return;
        }
        const type = recording.mimeType || chunks[0].type;
        const blob = new Blob(chunks, { type });
        clipUrl = URL.createObjectURL(blob);
        view.src = clipUrl;
        view.hidden = download.hidden = discard.hidden = false;
        download.href = clipUrl;
        download.download = "teach-403-" + moveId.replace(/[^a-z0-9-]/gi, "-") + (type.includes("mp4") ? ".mp4" : type.includes("webm") ? ".webm" : "");
        start.textContent = "Record again";
        status.textContent = "Preview your take. Download it before closing if you want to keep it. Nothing was uploaded.";
      };
      recording.onerror = () => {
        if (request !== take) return;
        ++take;
        if (recording.state !== "inactive") recording.stop();
        release();
        recorder = undefined;
        start.disabled = false;
        start.hidden = false;
        cameraPlaceholder.hidden = false;
        status.textContent = "The recording stopped unexpectedly. Try again.";
      };
      recording.start();
      status.textContent = "Recording a silent practice clip.";
      indicator.hidden = stop.hidden = false;
      timer = setTimeout(stopRecording, 60_000);
    } catch {
      if (request !== take) return;
      pendingCamera = false;
      release();
      recorder = undefined;
      start.disabled = false;
      start.hidden = false;
      cameraPlaceholder.hidden = false;
      status.textContent = "Camera unavailable. Check this browser’s camera permission and try again.";
    }
  };
  start.onclick = startRecording;
  stop.onclick = stopRecording;
  discard.onclick = () => {
    clearClip();
    status.textContent = "Recording discarded.";
    start.textContent = "Start recording";
  };
  camera.addEventListener("close", closePractice);
  function cancelPendingCamera() {
    ++take;
    pendingCamera = false;
    start.disabled = false;
    start.hidden = false;
    status.textContent = "Camera request canceled. Tap Start recording again when you’re ready.";
  }
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) return;
    if (pendingCamera) cancelPendingCamera();
    else if (recorder?.state === "recording") stopRecording();
  });
  window.addEventListener("pagehide", closePractice);
  window.crewMoveActions = (move, {fromLesson = false} = {}) => {
    const row = document.createElement("div");
    row.className = "move-actions";
    const watchBtn = document.createElement("button");
    watchBtn.type = "button";
    watchBtn.textContent = "Watch Demo";
    watchBtn.setAttribute("aria-label", "Watch demo: " + move.name);
    watchBtn.onclick = () => openPractice(move, {watchOnly: true, fromLesson});
    row.append(watchBtn);
    if (!fromLesson) {
      const recordBtn = document.createElement("button");
      recordBtn.type = "button";
      recordBtn.textContent = "Record Yourself";
      recordBtn.setAttribute("aria-label", "Record yourself: " + move.name);
      recordBtn.onclick = () => openPractice(move);
      row.append(recordBtn);
    }
    return row;
  };
})();

