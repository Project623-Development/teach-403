(() => {
  const themes = {
    Gold: ["#f4c451", "none"], Yellow: ["#f9ef19", "hue-rotate(14deg)"],
    Red: ["#ff4055", "hue-rotate(-51deg)"], Blue: ["#36a9ff", "hue-rotate(165deg)"],
    Green: ["#72e842", "hue-rotate(62deg)"], Purple: ["#bd70ff", "hue-rotate(228deg)"],
    Pink: ["#ff59b9", "hue-rotate(276deg)"], Orange: ["#ff8c24", "hue-rotate(-20deg)"],
    Platinum: ["#c8ced8", "grayscale(1)"], USA: ["#ef4055", "hue-rotate(165deg)"]
  };
  const logo = document.querySelector(".teach-opening > img, .teach-brand > img");
  const picker = document.getElementById("theme");
  function apply(name) {
    if (!Object.hasOwn(themes, name)) name = "Gold";
    const [accent, tone] = themes[name];
    const root = document.documentElement;
    root.dataset.theme = name;
    root.style.setProperty("--accent", accent);
    root.style.setProperty("--gold", accent);
    root.style.setProperty("--tone", tone);
    if (logo) {
      logo.src = name === "USA" ? "../teach-403-logo-usa-20261216.webp" : "../teach-403-logo.webp";
      logo.style.filter = name === "USA" ? "none" : "";
    }
    if (picker) picker.value = name;
  }
  let current = "Gold";
  try { current = localStorage.getItem("teach623-theme") || current; } catch {}
  apply(current);
  picker?.addEventListener("change", () => {
    apply(picker.value);
    try { localStorage.setItem("teach623-theme", picker.value); } catch {}
  });
})();


