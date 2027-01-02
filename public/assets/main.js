// ============================================================
// LINE公式アカウントの友だち追加URL。
// ここに入れると、サイト内の「無料トライアル」ボタンがすべてLINEにつながります。
// 空のままだと、ボタンはページ下の申し込み欄へ移動するだけです。
// HP専用の流入計測リンク（ref_code: hp）。QRコードも同じ経路を使います。
// ============================================================
const LINE_URL = "https://87a470053628.lharness.cloud/r/hp";

document.documentElement.classList.remove("no-js");

// 申し込みボタンをLINEへ
if (LINE_URL) {
  document.querySelectorAll(".js-line").forEach((a) => {
    a.href = LINE_URL;
    a.target = "_blank";
    a.rel = "noopener";
  });
}

// メニュー開閉（スマホ）
const btn = document.querySelector(".menu-btn");
const nav = document.getElementById("site-nav");
const setMenu = (open) => {
  btn.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
};
btn.addEventListener("click", () => setMenu(btn.getAttribute("aria-expanded") !== "true"));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// ヘッダーの線と、スマホの固定ボタン
const header = document.querySelector(".site-header");
const fix = document.querySelector(".fix-cta");
const hero = document.querySelector(".hero");
const trial = document.getElementById("trial");
const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 8);
  const trialTop = trial ? trial.getBoundingClientRect().top : Infinity;
  const start = hero ? hero.offsetHeight * 0.7 : 240; // トップはヒーローを過ぎてから、下層ページは少し進んでから
  fix.classList.toggle("show", y > start && trialTop > window.innerHeight);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 「0円提示」の演出だけ、スクロールして見えたときに動かす（ほかの文章は最初から表示）
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { rootMargin: "0px 0px -10% 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ファーストビューの写真：読み込めてからアニメーションを始める
const heroPhoto = document.querySelector(".hero-photo");
if (heroPhoto) {
  const bg = heroPhoto.querySelector(".hero-bg");
  const go = () => heroPhoto.classList.add("ready");
  if (bg.complete) go();
  else { bg.addEventListener("load", go); bg.addEventListener("error", go); setTimeout(go, 3000); }
}

// 背景のRマーク：スクロールに合わせて少しだけ動かす（奥行き）
const bgMark = document.querySelector(".bg-mark");
if (bgMark && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let ticking = false;
  const moveMark = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight || 1;
    bgMark.style.transform = `translateY(${(90 - (window.scrollY / max) * 180).toFixed(1)}px)`;
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(moveMark); ticking = true; }
  }, { passive: true });
}
