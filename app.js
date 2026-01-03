const giftBtn = document.getElementById("giftBtn");
const popLayer = document.getElementById("popLayer");
const bgFx = document.getElementById("bgFx");

/* 1) SS LİSTESİ
   Burayı kaç tane SS’in varsa ona göre uzat.
   İsimler birebir aynı olmalı. */
const screenshots = [
  "ss1.jpg","ss2.jpg","ss3.jpg","ss4.jpg","ss5.jpg","ss6.jpg","ss7.jpg",
  "ss8.jpg","ss9.jpg","ss10.jpg","ss11.jpg","ss12.jpg","ss13.jpg" , "ss14.jpg" , " ss15.jpg"
];

/* 2) Yazılar (duygusal değil, kısa-tatlı) */
const texts = [
  "seni çok seviyorum",
  "askım",
  "sevgilimmm",
  "iyi ki varsın"
];

let ssIndex = 0;
let textIndex = 0;
let toggle = 0; // 0 yazı, 1 ss, 2 yazı, 3 ss...

/* Arka plan kalp + çiçek */
const fxEmojis = ["💗","💕","🌸","🌺","💐","💖","🪷","ᴢᴇʏɴᴇᴘ","özgür","🫧","🎀","🤍",]
setInterval(() => {
  const el = document.createElement("div");
  el.className = "fx";
  el.textContent = fxEmojis[Math.floor(Math.random()*fxEmojis.length)];
  el.style.left = Math.random()*100 + "vw";
  el.style.fontSize = (12 + Math.random()*22) + "px";
  el.style.animationDuration = (7 + Math.random()*6) + "s";
  el.style.top = "-20px";
  bgFx.appendChild(el);
  setTimeout(() => el.remove(), 14000);
}, 240);

/* Fırlatma yardımcı */
function spawnPop(node){
  const wrap = document.createElement("div");
  wrap.className = "pop";
  wrap.style.left = (10 + Math.random()*80) + "vw";
  wrap.style.transform += ` rotate(${(-8 + Math.random()*16)}deg)`;
  wrap.appendChild(node);
  popLayer.appendChild(wrap);
  setTimeout(()=>wrap.remove(), 1700);
}

/* Kutu tıklama */
giftBtn.addEventListener("click", () => {
  // kutu açılma
  giftBtn.classList.toggle("open");

  // sırayla: yazı -> ss -> yazı -> ss
  const isSS = (toggle % 2 === 1);

  if(isSS){
    const shot = document.createElement("div");
    shot.className = "popShot";

    const img = document.createElement("img");
    img.src = screenshots[ssIndex % screenshots.length];
    img.alt = "ss";

    const cap = document.createElement("div");
    cap.className = "cap";
    cap.textContent = "💗";

    shot.appendChild(img);
    shot.appendChild(cap);

    ssIndex++;
    spawnPop(shot);
  } else {
    const t = document.createElement("div");
    t.className = "popText";
    t.textContent = texts[textIndex % texts.length];
    textIndex++;
    spawnPop(t);
  }

  toggle++;
});