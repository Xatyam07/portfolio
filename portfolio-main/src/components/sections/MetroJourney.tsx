"use client";
import { useEffect, useRef } from "react";
import { certificates } from "~/data/certificates";
import { experiences } from "~/data/experience";

// Trusted static content only. Escape any future external data.
const data: Array<[string, string, string, string] | [string, string[]]> = [
  [
    "About me",
    "From Kanpur to<br>production<span>.</span>",
    "I’m Satyam Mishra, a computer science student at PSIT Kanpur, graduating in 2027. I build software for people planning events, sharing food and checking suspicious content.",
    "JAVA  /  TYPESCRIPT  /  PYTHON  /  KOTLIN",
  ],
  [
    "What I build",
    [
      "Full-stack web|Venue search and booking with Next.js and FastAPI",
      "AI systems|Text and image analysis for Cyber Threat AI",
      "Real-time apps|Live updates through WebSockets and WebRTC",
      "Mobile apps|Native Android with Kotlin and cross-platform Flutter",
      "Secure systems|Authentication and role-based access",
      "Cloud delivery|Vercel, Render and PostgreSQL",
    ],
  ],
  [
    "In numbers",
    [
      "VenueVerse users|200+",
      "Graduation|2027",
      `Certifications|${certificates.length}`,
      `Experience entries|${experiences.length}`,
    ],
  ],
  [
    "Departure board",
    [
      "01   VenueVerse|Booking platforms",
      "02   GuardianX|Android development",
      "03   Cyber Threat AI|Threat detection",
      "04   FoodBridge|Donation logistics",
      "05   HomeSphere AI|homesphereai.vercel.app",
      "06   VocalLab · Speech-to-Text|vocallab-assessment.vercel.app",
    ],
  ],
  [
    "Next stop",
    "Selected<br>Works<span>.</span>",
    "Six projects, from venue discovery to real-time AI systems.",
    "SCROLL DOWN TO THE PLATFORM  ↓",
  ],
];

const cards = data
  .map(
    ([label, title, body, foot], i) =>
      '<section class="mjpage"><div class="mjcontent"><div class="mjtag"><span>●</span> &nbsp; K0' +
      (i + 1) +
      " &nbsp; " +
      label +
      "</div>" +
      (typeof title === "string"
        ? "<h2>" + title + "</h2><p>" + body + "</p><small>" + foot + "</small>"
        : '<div class="mjgrid mjg' +
          i +
          '">' +
          title
            .map((v) => {
              const [a, b] = v.split("|");
              const right = b.includes(".vercel.app")
                ? '<a href="https://' + b + '/" target="_blank" rel="noopener noreferrer" style="color:#ff9259;text-decoration:none">' + b + " ↗</a>"
                : b;
              return "<div><b>" + a + "</b><em>" + right + "</em></div>";
            })
            .join("") +
          "</div>") +
      "</div></section>"
  )
  .join("");

function city(seed: number) {
  let v = seed;
  const r = () => (v = (v * 16807) % 2147483647) / 2147483647;
  let s = "";
  for (let x = 0; x < 2400; x += 52) {
    const y = Math.floor(r() * 160) + 20;
    s += '<rect x="' + x + '" y="' + y + '" width="49" height="260"/>';
    for (let j = y + 9; j < 245; j += 17)
      if (r() > 0.4)
        s +=
          '<rect fill="#e36932" opacity=".27" x="' +
          (x + 8 + Math.floor(r() * 3) * 12) +
          '" y="' +
          j +
          '" width="5" height="3"/>';
  }
  return (
    '<svg class="mjcity" viewBox="0 0 2400 250" preserveAspectRatio="none">' +
    s +
    "</svg>"
  );
}

const train =
  '<svg class="mjtrain" viewBox="0 0 480 120"><defs><linearGradient id="mjsteel" x2="0" y2="1"><stop stop-color="#393b49"/><stop offset="1" stop-color="#12131b"/></linearGradient></defs><path d="M5 92V27Q5 10 24 10H391Q451 10 474 78V99Q474 104 459 104H18Q5 104 5 92Z" fill="url(#mjsteel)" stroke="#575969"/><g stroke="#555667" fill="#080a11">' +
  Array.from(
    { length: 5 },
    (_, i) =>
      '<rect x="' + (32 + i * 71) + '" y="27" width="53" height="31" rx="5"/>'
  ).join("") +
  '<path d="M389 27H401Q434 29 449 58H389Z"/></g><path fill="#ff6528" d="M5 70H471L474 76H5Z"/><circle cx="465" cy="87" r="5" fill="#ffdbaf"/>' +
  [64, 137, 339, 410]
    .map(
      (x) =>
        '<circle cx="' +
        x +
        '" cy="109" r="10" fill="#090a10" stroke="#646572"/>'
    )
    .join("") +
  "</svg>";

const html =
  '<div class="mjstage"><div class="mjscene"><header><strong>SM<span>.</span></strong><small>KANPUR &nbsp; / &nbsp; LINE 01</small></header><div class="mjroute">The journey <small>Kanpur → Selected Works</small><i></i></div>' +
  city(8) +
  city(57) +
  '<div class="mjtrack"></div>' +
  train +
  '<div class="mjrow">' +
  cards +
  '</div><nav aria-label="Journey stops">' +
  data
    .map(
      ([label], i) =>
        '<button aria-label="' + label + '">0' + (i + 1) + "</button>"
    )
    .join("") +
  '</nav></div><div class="mjworks"><small>SM. &nbsp; / &nbsp; PROJECT ARCHIVE</small><h2>Selected Works<span>.</span></h2><p>Scroll to explore ↓</p></div><div class="mjdoor mjleft" aria-hidden="true"><b>SELECTED</b></div><div class="mjdoor mjright" aria-hidden="true"><b>WORKS</b></div></div>';

const css = `
.mj{height:800vh;height:800svh;background:#090a10;color:#f5f3eb;font:16px Arial,sans-serif;position:relative;--orange:#ff6829}
.mj *{box-sizing:border-box}.mjstage,.mjscene,.mjworks{height:100vh;height:100svh;overflow:hidden}.mjstage{position:sticky;top:0;isolation:isolate}.mjscene,.mjworks,.mjdoor{position:absolute;inset:0}.mj span{color:var(--orange)}
.mj header,.mjroute{position:absolute;left:5%;right:5%;display:flex;align-items:center;justify-content:space-between;top:4%;font:13px monospace;color:#b0afb9}.mj header strong{font:bold 22px Arial;color:white}.mj small{font:12px monospace;letter-spacing:.08em;color:#b2b0b6}.mjroute{top:12%;padding-bottom:14px;border-bottom:1px solid #373740}.mjroute i{position:absolute;bottom:-1px;left:0;width:100%;height:2px;background:var(--orange);transform-origin:left;transform:scaleX(0)}
.mjrow{position:absolute;top:18%;height:53%;width:100%;display:flex;will-change:transform}.mjpage{flex:0 0 100%;display:grid;align-items:center;padding:0 7%;min-width:0}.mjcontent{max-width:1150px;width:100%;margin:auto}.mjtag{display:inline-block;border:1px solid #34343b;border-radius:7px;padding:9px 15px;font:13px monospace;background:#15151d;margin-bottom:2vh}
.mj h2{font:700 clamp(42px,min(7.4vw,10vh),130px)/.97 Arial;letter-spacing:-.065em;margin:0}.mj p{max-width:680px;font-size:clamp(15px,2.1vh,23px);line-height:1.48;color:#bcbcc4;margin:2vh 0}
.mjgrid{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid #35353b;gap:1px;background:#29292e;border-radius:14px;overflow:hidden}.mjgrid>div{background:#0e0e15;padding:clamp(13px,3vh,37px)}.mjgrid b{font-size:clamp(16px,1.5vw,24px)}.mjgrid em{display:block;font:normal clamp(14px,1.15vw,20px)/1.4 Arial;color:#b5b5be;margin-top:9px}.mjg2{grid-template-columns:repeat(2,1fr)}.mjg2 b{font:12px monospace;text-transform:uppercase;letter-spacing:.1em;color:#b5b5be}.mjg2 em{font:bold 6vh Arial;color:white}.mjg3{grid-template-columns:1fr}.mjg3>div{display:flex;align-items:center;justify-content:space-between;padding:1.45vh 3vw}.mjg3 em{margin:0;color:#ff9259;font-family:monospace}
.mjcity{position:absolute;bottom:12%;height:24%;width:200%;fill:#191a23;opacity:.8}.mjcity:first-of-type{height:30%;opacity:.46}.mjtrack{position:absolute;bottom:11%;height:1.3%;width:100%;border-block:1px solid #585961;background:repeating-linear-gradient(90deg,#50525a 0 3px,transparent 3px 38px)}.mjtrain{position:absolute;bottom:12.3%;width:min(28vw,48vh);left:0}.mj nav{position:absolute;bottom:1.2%;width:100%;display:flex;justify-content:center;gap:1vw}.mj button{background:none;color:#afafba;padding:9px;border:0;font:14px monospace;cursor:pointer;min-width:42px}.mj button[aria-current=true]{color:#ff803c;border-bottom:2px solid}
.mjworks{display:grid;align-content:center;justify-items:center;background:radial-gradient(ellipse at bottom,#351a12,#090a10 60%);text-align:center;transform:translateY(100%)}.mjworks h2{margin-top:3vh;font-size:11vw}
.mjdoor{width:50.1%;display:flex;align-items:center;background:repeating-linear-gradient(90deg,#ffffff03 0 1px,transparent 1px 12px),linear-gradient(115deg,#12131a,#21222a 50%,#101118);font:bold 8vw Arial;letter-spacing:-.06em}.mjleft{justify-content:flex-end;transform:translateX(-101%);border-right:2px solid var(--orange);padding-right:2vw}.mjright{left:auto;transform:translateX(101%);padding-left:2vw}
@media(max-width:740px){.mjgrid{grid-template-columns:repeat(2,1fr)}.mjgrid>div{padding:1.6vh 2.4vw}.mjgrid em{font-size:12px;margin-top:4px}.mjgrid b{font-size:14px}.mjg2 em{font-size:34px}.mjg3{grid-template-columns:1fr}.mjg3>div{display:block}.mj small,.mjroute{font-size:10px}.mjtrain{width:42vw}.mjpage{padding:0 5%}.mj h2{font-size:10vw}.mjtag{font-size:11px}}
@media(prefers-reduced-motion:reduce),(max-height:640px){.mj,.mjstage,.mjscene,.mjrow,.mjworks{height:auto;position:relative;inset:auto;transform:none!important;display:block}.mj header,.mjroute{position:static;margin:0 5%;padding:18px 0}.mjpage,.mjworks{padding:40px 6%}.mjcity,.mjdoor,.mjtrain,.mjtrack,.mj nav{display:none}}
`;

function mount(root: HTMLDivElement) {
  const [stage, scene, row, bar, works, left, right] = [
    ".mjstage",
    ".mjscene",
    ".mjrow",
    ".mjroute i",
    ".mjworks",
    ".mjleft",
    ".mjright",
  ].map((s) => root.querySelector<HTMLElement>(s)!);
  const trainEl = root.querySelector<SVGSVGElement>("svg.mjtrain")!;
  const cities = root.querySelectorAll<SVGSVGElement>("svg.mjcity");
  const buttons = Array.from(root.querySelectorAll("button"));
  const clamp = (x: number) => Math.max(0, Math.min(1, x));
  let frame = 0;
  let active = -1;

  function draw() {
    frame = 0;
    const range = root.offsetHeight - stage.offsetHeight;
    const p = range > 0 ? clamp(-root.getBoundingClientRect().top / range) : 0;
    const x = clamp(p / 0.68);
    const v = clamp((p - 0.7) / 0.14);
    const gate = clamp((p - 0.74) / 0.09) - clamp((p - 0.88) / 0.105);
    const travel = stage.clientWidth - trainEl.clientWidth;
    row.style.transform = "translate3d(" + -400 * x + "%,0,0)";
    bar.style.transform = "scaleX(" + x + ")";
    cities.forEach(
      (el, i) => (el.style.transform = "translateX(" + -x * (i ? 46 : 22) + "%)")
    );
    trainEl.style.transform = "translateX(" + travel * (0.07 + 0.86 * x) + "px)";
    scene.style.transform = "translateY(" + -100 * v + "%)";
    works.style.transform = "translateY(" + 100 * (1 - v) + "%)";
    left.style.transform = "translateX(" + -101 * (1 - gate) + "%)";
    right.style.transform = "translateX(" + 101 * (1 - gate) + "%)";
    const index = Math.round(4 * x);
    if (active !== index) {
      active = index;
      buttons.forEach((b, i) => b.setAttribute("aria-current", String(i === index)));
    }
    scene.inert = v === 1;
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const handlers = buttons.map((b, i) => {
    const go = () =>
      window.scrollTo({
        top:
          window.scrollY +
          root.getBoundingClientRect().top +
          (root.offsetHeight - stage.offsetHeight) * 0.17 * i,
        behavior: "smooth",
      });
    b.addEventListener("click", go);
    return () => b.removeEventListener("click", go);
  });

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  draw();

  return () => {
    cancelAnimationFrame(frame);
    handlers.forEach((fn) => fn());
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  };
}

const content = "<style>" + css + "</style>" + html;

export function MetroJourney() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) return mount(root.current);
  }, []);
  return (
    <div
      id="journey"
      className="mj"
      ref={root}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}

export default MetroJourney;
