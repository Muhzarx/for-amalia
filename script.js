/* ====== EDIT DI SINI SAJA ====== */
const CONFIG = {
  mulai: "2025-11-10T00:00:00+07:00", // tanggal jadian (WIB)
  tampil: "10 November 2025",
  alasan: [
    ["Senyum sayang", "Lihat sayang senyum, capek Hafizz langsung hilang. Senyum paling manjur sedunia."],
    ["Tawa sayang", "Tawa sayang itu lagu favorit Hafizz. Hafizz sering sengaja bercanda garing biar bisa dengar."],
    ["Perhatian sayang", "Sayang selalu ingetin Hafizz makan dan istirahat. Dari situ Hafizz tau sayang beneran peduli."],
    ["Sabarnya sayang", "Makasih sayanggg udah sabar ngadepin Hafizz yang kadang ngeselin, dan nggak pernah nyerah."],
    ["Rumah buat Hafizz", "Di dekat sayang, Hafizz ngerasa pulang. Jadi diri sendiri aja udah cukup."],
    ["Ada di doa Hafizz", "Nama sayang selalu Hafizz sebut dalam doa, diam-diam, hampir tiap hari."]
  ],
  surat:
`Sayanggg Amalia,

Sudah lebih dari setahun sejak 10 November 2025, dan Hafizz masih jatuh cinta sama orang yang sama. Bedanya, sekarang makin dalam, makin yakin.

Makasih ya sayang, udah mau jalan bareng Hafizz. Makasih buat senyum yang bikin tenang, tawa yang bikin hari Hafizz cerah, dan perhatian kecil yang sering sayang kira nggak berarti padahal itu yang paling Hafizz ingat.

Hafizz nggak janji bakal jadi yang paling sempurna. Tapi Hafizz janji bakal terus ada, terus belajar, dan terus memilih sayang, tiap hari.

Sayanggg, Hafizz sayang banget sama sayang. 💗

Peluk jauh,
Hafizz`
};
/* ================================= */

const $ = s => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function go(id){
  document.querySelectorAll(".scene").forEach(s => s.classList.toggle("active", s.id === id));
  if(id === "letter") typeLetter();
  burst(14);
}
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));

/* 1. Tombol "Tidak" yang kabur */
const yes = $("#yes"), no = $("#no");
const lines = ["Tidak","Yakin?","Coba lagi","Masa sih?","Jangan dong 🥺","Klik Mau aja deh"];
let n = 0;
function dodge(e){
  e.preventDefault(); n++;
  no.textContent = lines[Math.min(n, lines.length - 1)];
  no.style.position = "fixed";
  const p = 12, w = no.offsetWidth, h = no.offsetHeight;
  no.style.left = p + Math.random() * (innerWidth - w - 2 * p) + "px";
  no.style.top = p + Math.random() * (innerHeight - h - 2 * p) + "px";
  yes.style.setProperty("--s", Math.min(1 + n * .12, 2));
}
["pointerenter","touchstart","click"].forEach(ev => no.addEventListener(ev, dodge, {passive:false}));
yes.onclick = () => go("time");

/* 2. Counter */
const start = new Date(CONFIG.mulai).getTime();
$("#since").textContent = CONFIG.tampil;
function tick(){
  const s = Math.max(0, Math.floor((Date.now() - start) / 1000));
  $("#d").textContent = Math.floor(s / 86400).toLocaleString("id-ID");
  $("#h").textContent = Math.floor(s % 86400 / 3600);
  $("#m").textContent = Math.floor(s % 3600 / 60);
  $("#s").textContent = s % 60;
}
tick(); setInterval(tick, 1000);

/* 3. Kartu alasan */
let opened = 0;
CONFIG.alasan.forEach(([judul, teks]) => {
  const c = document.createElement("button");
  c.className = "card";
  c.setAttribute("aria-label", "Buka kartu: " + judul);
  c.innerHTML = `<span class="inner"><span class="face front">${judul}<small>ketuk, sayang</small></span><span class="face back"><b>${judul}</b>${teks}</span></span>`;
  c.onclick = () => {
    if(c.classList.contains("open")) return;
    c.classList.add("open"); burst(6);
    if(++opened === CONFIG.alasan.length) $("#toLetter").hidden = false;
  };
  $("#cards").appendChild(c);
});

/* 4. Surat dengan efek ketik */
let timer;
function typeLetter(){
  const box = $("#text"); clearInterval(timer);
  if(reduce){ box.textContent = CONFIG.surat; return; }
  box.textContent = ""; box.classList.add("typing");
  let i = 0;
  timer = setInterval(() => {
    box.textContent = CONFIG.surat.slice(0, ++i);
    if(i >= CONFIG.surat.length){ clearInterval(timer); box.classList.remove("typing"); burst(30); }
  }, 38);
}
$("#text").onclick = () => { clearInterval(timer); $("#text").classList.remove("typing"); $("#text").textContent = CONFIG.surat; };
$("#replay").onclick = typeLetter;

/* Hati melayang */
const cv = $("#bg"), cx = cv.getContext("2d"); let W, H, hearts = [];
function size(){ W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener("resize", size); size();
function heart(x, y, burstMode){
  return { x, y, r: 6 + Math.random() * 12, vy: -(.3 + Math.random() * .8) * (burstMode ? 2.2 : 1),
    vx: (Math.random() - .5) * (burstMode ? 2 : .5), a: burstMode ? 1 : .15 + Math.random() * .3,
    c: ["#ff6f93","#ffc979","#ffdce5"][Math.random() * 3 | 0] };
}
function burst(k){ if(reduce) return; for(let i = 0; i < k; i++) hearts.push(heart(Math.random() * W, H + 10, true)); }
if(!reduce) for(let i = 0; i < 22; i++) hearts.push(heart(Math.random() * W, Math.random() * H));
function draw(){
  cx.clearRect(0, 0, W, H);
  hearts.forEach(h => {
    h.x += h.vx; h.y += h.vy;
    cx.globalAlpha = h.a; cx.fillStyle = h.c; cx.beginPath();
    const r = h.r;
    cx.moveTo(h.x, h.y + r * .35);
    cx.bezierCurveTo(h.x - r, h.y - r * .6, h.x - r * .2, h.y - r * 1.2, h.x, h.y - r * .4);
    cx.bezierCurveTo(h.x + r * .2, h.y - r * 1.2, h.x + r, h.y - r * .6, h.x, h.y + r * .35);
    cx.fill();
    if(h.y < -30){ h.y = H + 20; h.x = Math.random() * W; h.vy = -(.3 + Math.random() * .8); h.vx = (Math.random() - .5) * .5; h.a = .15 + Math.random() * .3; }
  });
  requestAnimationFrame(draw);
}
if(!reduce) draw();
