const SCREENS = {
  idle:    { icon: "◎",   title: "Ready when you are", description: "Click to start",       bg: "bg-[#27272A]", text: "text-[#F4F4F5]" },
  waiting: { icon: "•••", title: "Wait for green",     description: "Not yet. Stay ready.", bg: "bg-[#4C0519]", text: "text-[#F4F4F5]" },
  go:      { icon: "!",   title: "Click now!",         description: "Go, go, go!",          bg: "bg-[#D9F99D]", text: "text-[#0A0A0A]" },
  result:  { icon: "✓",   title: "",                  description: "Click to play again",  bg: "bg-[#27272A]", text: "text-[#F4F4F5]" },
  tooSoon: { icon: "↻",   title: "Too soon!",          description: "Click to try again",   bg: "bg-[#27272A]", text: "text-[#F4F4F5]" }
};

const ALL_BG   = ["bg-[#27272A]", "bg-[#4C0519]", "bg-[#D9F99D]"];
const ALL_TEXT = ["text-[#F4F4F5]", "text-[#0A0A0A]"];

const panel = document.getElementById("panel");
const $ = id => document.getElementById(id);

let state = "idle";
let timer = null;
let startTime = 0;
let best = null;

function render(name, ms) {
  state = name;
  const s = SCREENS[name];
  $("icon").textContent = s.icon;
  $("title").textContent = name === "result" ? ms + " ms" : s.title;
  $("description").textContent = s.description;

  panel.classList.remove(...ALL_BG, ...ALL_TEXT);
  panel.classList.add(s.bg, s.text);
}

function handleClick() {
  if (state === "idle" || state === "result" || state === "tooSoon") {
    render("waiting");
    timer = setTimeout(() => {
      render("go");
      startTime = performance.now();
    }, 1500 + Math.random() * 2500);

  } else if (state === "waiting") {
    clearTimeout(timer);
    render("tooSoon");

  } else if (state === "go") {
    const ms = Math.round(performance.now() - startTime);
    best = best === null ? ms : Math.min(best, ms);
    $("last").textContent = ms + " ms";
    $("best").textContent = best + " ms";
    render("result", ms);
  }
}

panel.addEventListener("click", handleClick);
render("idle");