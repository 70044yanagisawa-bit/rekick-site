// トップの最初の画面の背景：白・グレー・黒がゆっくり流れるグラデーション（WebGL）
// - WebGLが使えない端末では何もしない（CSSのグラデーションがそのまま見える）
// - 「視差効果を減らす」設定では、止まった1枚の絵として描く
// - 画面外にあるとき・タブが裏にあるときは描画を止める
(() => {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const canvas = document.createElement("canvas");
  canvas.className = "hero-canvas";
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return;
  hero.prepend(canvas);

  const vert = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
  const frag = `
precision highp float;
uniform vec2 res;uniform float t;
// なめらかなノイズ
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return -1.+2.*fract(sin(p)*43758.5453);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);
 return mix(mix(mix(dot(h3(i),f),dot(h3(i+vec3(1,0,0)),f-vec3(1,0,0)),u.x),mix(dot(h3(i+vec3(0,1,0)),f-vec3(0,1,0)),dot(h3(i+vec3(1,1,0)),f-vec3(1,1,0)),u.x),u.y),
            mix(mix(dot(h3(i+vec3(0,0,1)),f-vec3(0,0,1)),dot(h3(i+vec3(1,0,1)),f-vec3(1,0,1)),u.x),mix(dot(h3(i+vec3(0,1,1)),f-vec3(0,1,1)),dot(h3(i+vec3(1,1,1)),f-vec3(1,1,1)),u.x),u.y),u.z);}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*noise(p);p*=2.02;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/res;
 float asp=res.x/res.y;
 vec2 q=vec2(uv.x*asp,uv.y)*.8;
 float s=t*.045;
 // 布がゆっくり揺れるように座標をゆがめる
 vec2 w=vec2(fbm(vec3(q,s)),fbm(vec3(q+5.2,s+1.3)));
 float f=fbm(vec3(q+w*1.3,s*.7));
 // 斜めのやわらかな折り目（つや）
 float fold=sin((q.x*.8-q.y*1.2+f*2.6)*2.4+t*.06);
 float sheen=pow(.5+.5*fold,4.);
 float shade=pow(.5+.5*sin((q.x*.8-q.y*1.2+f*2.6)*2.4+t*.06-1.2),5.);
 // 文字がある左上は明るく、右下に向かって暗く
 float bias=asp>1.?smoothstep(.38,1.,uv.x)*.85+smoothstep(.6,0.,uv.y)*.25:smoothstep(.62,0.,uv.y)*1.1+smoothstep(.5,1.,uv.x)*.25;
 float n=clamp(f*.9+.42+bias*.55-.28,0.,1.);
 vec3 white=vec3(.985,.985,.98),gray=vec3(.74,.74,.725),black=vec3(.11,.11,.11);
 vec3 c=mix(white,gray,smoothstep(.25,.62,n));
 c=mix(c,black,smoothstep(.6,.95,n));
 c+=sheen*.18*(1.-smoothstep(.85,1.,n));
 c-=shade*.10*smoothstep(.15,.5,n);
 // ほんの少しの粒子感
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.025;
 gl_FragColor=vec4(c,1.);
}`;
  const sh = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = sh(gl.VERTEX_SHADER, vert), fs = sh(gl.FRAGMENT_SHADER, frag);
  if (!vs || !fs) { canvas.remove(); return; }
  const prog = gl.createProgram();
  gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); return; }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, "res"), uT = gl.getUniformLocation(prog, "t");

  // 解像度は控えめに（なめらかな絵なので、細かくしても見た目はほぼ同じ）
  const resize = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 1.5) * 0.6;
    const w = Math.max(1, Math.round(hero.clientWidth * scale));
    const h = Math.max(1, Math.round(hero.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(uRes, w, h);
  };

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = performance.now() - 20000; // 少し進んだところから始める
  let visible = true, raf = 0;
  const draw = (now) => {
    resize();
    gl.uniform1f(uT, (now - start) / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.classList.add("ready");
    if (!still && visible && !document.hidden) raf = requestAnimationFrame(draw);
  };
  const play = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };

  new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (visible) play(); }).observe(hero);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) play(); });
  window.addEventListener("resize", () => (still ? play() : null));
  play();
})();
