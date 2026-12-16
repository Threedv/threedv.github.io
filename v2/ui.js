const $ = (s) => document.querySelector(s),
  book = $("dialog"),
  mail = "mailto:threedv@unist.ac.kr";
const papers = [
  [
    "AniGauss",
    "CV4Animals Workshop · CVPR 2026",
    "From one photograph to an articulated animal represented by 3D Gaussians.",
    "anigauss-demo",
  ],
  [
    "WildAni4D",
    "CVPR 2026 Findings",
    "Recovering a moving animal in 3D from a single video.",
    "wildani4d-demo",
  ],
  [
    "DogRecon",
    "IJCV · 2025",
    "Reconstructing a dog’s shape and pose from images in the wild.",
    "dogrecon-animation",
  ],
];
const qs = [
  "Do aliens have LLMs?",
  "What would it take for a virtual dog to feel like your dog?",
  "If two people could share a dream, would it become a place?",
  "If everyone had their own perfect universe, what would bring us back together?",
  "How much of intelligence is hidden in motion?",
];
let q = 0;
function show(id) {
  let item = papers[Number(id)],
    pages = {
      about: [
        "01 / PROFILE",
        "Gyeongsu (Bob) Cho",
        `<img src="../images/newgyeongsu.jpg" alt="Gyeongsu Cho"><p>I study how people and animals move. I use photos and video to reconstruct their bodies in 3D and track how those bodies change over time.</p><p>I’m a PhD student at UNIST with Kyungdon Joo and a research intern at UT Austin with Georgios Pavlakos and Hezhen Hu.</p><a href="../Gyeongsu_Bob_Cho_Research_Intern_CV_Updated.pdf">CV ↗</a><a href="../bob-wiki/">Bob Wiki ↗</a><button data-page="work">Research →</button>`,
      ],
      work: [
        "02 / SELECTED WORK",
        "Animals in motion",
        papers
          .map(
            ([n, v], i) =>
              `<hr><small>${v}</small><br><button style="font:24px Georgia" data-page="${i}">${n} →</button>`,
          )
          .join("") +
          '<hr><a href="../#publications">All publications ↗</a><a href="../research-map/">Research map ↗</a>',
      ],
      sky: [
        "03 / OPEN QUESTIONS",
        qs[q],
        `<p>At a conference I asked someone about a product. Two hours later we were talking about alien intelligence. I’d love to have more conversations like that.</p><button data-page="next">Another star ✧</button><a href="${mail}?subject=${encodeURIComponent(qs[q])}">Tell me your answer ↗</a><br><a href="../open-questions/">More questions ↗</a>`,
      ],
      coffee: [
        "04 / COFFEE",
        "Pull up a chair.",
        `<p>What’s a question you can’t stop thinking about? I’d love to hear it.</p><a href="${mail}">threedv@unist.ac.kr ↗</a><br><a href="https://github.com/Threedv/">GitHub ↗</a><a href="https://www.linkedin.com/in/gyeongsu-bob-cho-1670a9202/">LinkedIn ↗</a>`,
      ],
      scent: [
        "05 / SCENT",
        "Why can’t I send you the scent of a flower?",
        `<p>I collect perfume. I love woody scents, especially oud. I can send you a photo of the bottle in seconds, but I can’t send you the part I care about.</p><p>What would a camera for smell look like?</p><a href="${mail}?subject=Digital%20olfaction">Let’s talk about smell ↗</a>`,
      ],
    };
  if (id === "next") {
    q = (q + 1) % qs.length;
    return show("sky");
  }
  const [k, h, html] = item
    ? [
        item[1],
        item[0],
        `<video playsinline muted autoplay controls loop src="../bob-wiki/assets/research/${item[3]}.mp4"></video><p>${item[2]}</p><button id="playCRT">Play on CRT ▷</button><button data-page="work">← All three</button><a href="https://vision3d-lab.github.io/${item[0].toLowerCase()}/">Project & paper ↗</a>`,
      ]
    : pages[id];
  $("article").innerHTML = `<small>${k}</small><h1 id="title">${h}</h1>${html}`;
  $("#tip").textContent = "";
  if (!book.open) book.showModal();
  book.scrollTop = 0;
  $("form button").focus();
}
document.addEventListener("click", (e) => {
  const id = e.target.dataset.page;
  if (id) show(id);
  if (e.target === book && !book.querySelector("article").contains(e.target))
    book.close();
});
book.onclose = () => $("article").replaceChildren();
let sound;
$("#audio").onclick = async () => {
  if (!sound) {
    sound = new AudioContext();
    const b = sound.createBuffer(1, sound.sampleRate * 8, sound.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = sound.createBufferSource(),
      f = sound.createBiquadFilter(),
      g = sound.createGain(),
      wave = sound.createOscillator(),
      a = sound.createGain();
    src.buffer = b;
    src.loop = true;
    f.frequency.value = 720;
    g.gain.value = 0.06;
    wave.frequency.value = 0.115;
    a.gain.value = 0.033;
    wave.connect(a).connect(g.gain);
    src.connect(f).connect(g).connect(sound.destination);
    wave.start();
    src.start();
  } else if (sound.state === "running") {
    await sound.suspend();
    $("#audio").textContent = "Sound off";
    return;
  }
  await sound.resume();
  $("#audio").textContent = "Waves on";
};
