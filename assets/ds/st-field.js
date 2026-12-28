/* Reeded-glass colour field: a flat, slow-moving band of brand colour seen through vertical glass ribs. */
(() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const PAL = {
    deep: ['#0C2154', '#123598', '#2456DE', '#4478F5', '#74C6E2'],
    dusk: ['#BFD3FF', '#DCE7FF', '#F9FBFF', '#EAF0FF', '#F7F9FF'],
    white: ['#FFFFFF', '#FAFAFB', '#F0F1F4', '#DCDFE5', '#F6F7F9'],
    aqua: ['#CDF3FB', '#B4EAF7', '#D9F7FD', '#9FE3F4', '#E6FAFE'],
    mist: ['#D4E8FF', '#BBDAFF', '#E0EFFF', '#A3CDFF', '#EBF5FF'],
    sunriseDark: ['#24408A', '#1A2F66', '#0F1A36', '#1D3570', '#121D3C'],
    sunrise: ['#FFCF5C', '#FFE59F', '#FFF9E9', '#D3E0FF', '#EEF3FF'],
  };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const FS = `precision highp float;uniform vec2 r;uniform float t,n,m,z,q,g,d;uniform vec3 b;uniform vec3 c[5];
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  vec3 pal(float x){x=clamp(x,0.,1.)*4.;vec3 a=mix(c[0],c[1],smoothstep(0.,1.,x));a=mix(a,c[2],smoothstep(1.,2.,x));a=mix(a,c[3],smoothstep(2.,3.,x));return mix(a,c[4],smoothstep(3.,4.,x));}
  /* the other shapes: 1 square tiles on the page's frame, 2 rings */
  vec3 shape(){vec2 e=gl_FragCoord.xy,p=e/r.y;float A=r.x/r.y;
    if(g<1.5){vec2 a=vec2(e.x-b.y,r.y-e.y-b.z)/b.x,i=floor(a),k=fract(a)-.5;vec2 c=(i+.5)*b.x/r.y;
      float w=.5+.32*sin(c.x*2.3+c.y*1.7-t*.38)+.24*sin(c.x*1.1-c.y*3.1+t*.27)+(h(i)-.5)*.3;
      vec3 o=pal(clamp(w,0.,1.)*.74+(k.x-k.y)*.16);vec2 l=smoothstep(.5-1.6/b.x,.5,abs(k));return mix(o,vec3(1.),max(l.x,l.y)*.9);}
    float x=distance(p,vec2(A*.9,-.12))*b.z,k=fract(x)-.5;
      if(q<.5)return pal(floor(x)/b.z*.78+k*.13+.05*sin(floor(x)*.8-t*.4))+.02*smoothstep(.4,.5,k); /* data-flow: the colours run outwards from the centre */
      float w=.5+.46*sin(floor(x)*.55-t*.4+p.y*1.4);return pal(clamp(w*.6+k*.34+.1,0.,1.)*.86)+.02*smoothstep(.4,.5,k);  }
  void main(){if(g>.5){gl_FragColor=vec4(shape()+(h(gl_FragCoord.xy)-.5)*.012,1.);return;}
  vec2 u=gl_FragCoord.xy/r;float f=fract(u.x*n),k=(f-.5)*q;
  float x=u.x+k*.11+m*.05,y=u.y;
  float w=x*1.05+.22*sin(y*3.1+t*.32+x*2.2)+.13*sin(x*5.2-y*2.3-t*.24)+.10*(y-.5);
  float s=(w+k*.04)*.95+z;
  /* data-low: near the bottom edge the colours stop at this point of the palette, so that small white words there stay readable while the field moves */
  if(d>0.&&s>.35){float e=d-.35;s=mix(.35+e*(1.-exp((.35-s)/e)),s,smoothstep(.24,.8,y));}
  vec3 o=pal(s);
  o*=1.+.03*k;o+=.022*q*smoothstep(.92,1.,f);
  o+=(h(gl_FragCoord.xy)-.5)*.022;gl_FragColor=vec4(o,1.);}`;
  const make = box => {
    /* a field with a dark version uses it while the page is dark (st-dark.js) */
    const key = () => { const k = box.dataset.field + 'Dark'; return document.documentElement.dataset.theme === 'dark' && PAL[k] ? k : box.dataset.field; };
    const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true');
    const gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return;
    const sh = (k, s) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
    gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0);
    const U = k => gl.getUniformLocation(p, k), R = U('r'), T = U('t'), N = U('n'), M = U('m'); gl.uniform1f(U('z'), box.dataset.field === 'deep' ? -0.14 : -0.02);
    gl.uniform1f(U('d'), +box.dataset.low || 0);
    const shape = ['', 'tiles', 'rings'].indexOf(box.dataset.shape || ''), B = U('b'); gl.uniform1f(U('g'), shape); gl.uniform1f(U('q'), 'flow' in box.dataset ? 0 : 1); const C = U('c'); let col = PAL[key()].flatMap(rgb), name = key(); gl.uniform3fv(C, col); box.prepend(cv);
    let on = false, slow = false, tries = 0, best = 99, m = 0, mt = 0, last = 0, off = +box.dataset.t || 0;
    /* a box that changes its data-field blends to the new colours */
    const blend = () => { const to = PAL[key()].flatMap(rgb); let far = 0; col = col.map((v, i) => { const e = to[i] - v; far = Math.max(far, Math.abs(e)); return v + e * (calm ? 1 : .07); }); if (far < .003) { col = to; name = key(); } gl.uniform3fv(C, col); };
    /* the browser can take the graphics context away (sleep, a busy graphics chip): the canvas then shows nothing, so it goes, the still picture in the CSS shows, and the field is drawn afresh once */
    let dead = false; cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (dead) return; dead = true; cv.remove(); if (!box.dataset.again) { box.dataset.again = '1'; setTimeout(() => make(box), 1500); } });
    const draw = s => { if (dead) return; if (name !== key()) blend(); gl.uniform1f(T, s + off); gl.uniform1f(M, m); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const size = () => { if (dead) return; const d = Math.min(devicePixelRatio || 1, 1.5), w = box.clientWidth, H = box.clientHeight; if (cv.width === Math.floor(w * d) && cv.height === Math.floor(H * d)) return; cv.width = w * d; cv.height = H * d; gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(R, cv.width, cv.height); if (shape > 0) { const c = w > 1240 ? 96 : w > 640 ? w / 9 : w / 5; gl.uniform3f(B, c * d, w > 1240 ? (w - 1152) / 2 * d : 0, shape === 1 ? 72 * d : H / (w > 640 ? 74 : 52)); } gl.uniform1f(N, Math.max(5, Math.round(w / (+box.dataset.rib || 64)))); const go = () => draw(calm ? 6 : performance.now() / 1000); go(); };
    new ResizeObserver(size).observe(box); size();
    /* a picture that stands still takes the colours of the other theme at once */
    addEventListener('rk-theme', () => { if (!dead && (calm || slow || !on)) { name = key(); col = PAL[name].flatMap(rgb); gl.uniform3fv(C, col); draw(calm ? 6 : 9); } });
    const phone = matchMedia('(max-width:640px)').matches; if (calm || ('rest' in box.dataset && phone)) return; /* data-rest: a still picture on phones */
    /* on phones it rests once less than half of it is seen, so what comes next has the phone to itself */
    new IntersectionObserver(e => on = e[e.length - 1].isIntersecting && (!phone || e[e.length - 1].intersectionRatio > .5), { threshold: [0, .5] }).observe(box);
    box.addEventListener('pointermove', e => { const b = box.getBoundingClientRect(); mt = (e.clientX - b.left) / b.width - 0.5; });
    /* the first frames are timed: where the browser has no graphics chip to draw with, the picture stands still and the page stays quick */
    const px = new Uint8Array(4), timed = s => { const a = performance.now(); draw(s); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); best = Math.min(best, performance.now() - a); if (++tries === 3) slow = best > 7; };
    const loop = now => { if (dead) return; requestAnimationFrame(loop); if (!on || document.hidden || now - last < 30 || (slow && name === key())) return; last = now; m += (mt - m) * 0.05; (tries < 3 ? timed : draw)(now / 1000); if (tries < 3) last += 120; };
    const start = () => setTimeout(() => requestAnimationFrame(loop), 300);
    document.readyState === 'complete' ? start() : addEventListener('load', start);
  };
  /* the hero is drawn at once; a picture further down only when the visitor comes near it */
  const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); make(e.target); } }), { rootMargin: '250px 0px' });
  document.querySelectorAll('[data-field]').forEach(box => box.getBoundingClientRect().top < innerHeight ? make(box) : near.observe(box));
})();
