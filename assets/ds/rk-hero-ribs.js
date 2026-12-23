/* rk-hero-ribs: inner page hero background (styles in rk-hero-ribs.css). The "Horizon sky" wash of rk-hero-sky.css, with the
   same colours, places and slow drift, seen through faint vertical glass ribs. A quiet relative of the homepage's blue ribbed hero. */
(function () {
  var box = document.querySelector('.hero,.hx,.ab-hero'); if (!box || box.querySelector('.rk-ribs')) return;
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cv = document.createElement('canvas');
  cv.className = 'rk-ribs'; cv.setAttribute('aria-hidden', 'true');
  var gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return;
  var RIB = 84, DRIFT = 26; /* rib width in px; seconds for a full sway */
  /* r size, t sway angle, n ribs, m pointer, b 1 on phone and tablet; w() lays one soft patch of colour over the sky:
     centre a and radii d as in the CSS gradients, colour k, strength s */
  var FS = 'precision highp float;uniform vec2 r;uniform float t,n,m,b;' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'vec3 w(vec3 o,vec2 p,vec2 a,vec2 d,vec3 k,float s){return mix(o,k/255.,s*clamp(1.-length((p-a)/d)/.7,0.,1.));}' +
    'vec3 sky(vec2 u){vec3 o=mix(vec3(247.,247.,245.),vec3(238.,242.,248.),u.y)/255.;' +
    'vec3 aqua=vec3(150.,224.,232.),peach=vec3(255.,206.,160.),pale=vec3(160.,196.,255.),blue=vec3(120.,164.,252.);' +
    'vec2 p=(u-.5-sin(t)*vec2(.035,-.022))/(1.02+.025*sin(t*2.))/mix(1.24,1.16,b)+.5;' +
    'if(b>.5){o=w(o,p,vec2(0.,.78),vec2(1.2,.35),aqua,.56);o=w(o,p,vec2(.5,1.),vec2(1.6,.4),peach,.72);' +
    'return w(o,p,vec2(.8,0.),vec2(1.4,.45),blue,.6);}' +
    'o=w(o,p,vec2(.1,.75),vec2(.55,.35),aqua,.5);o=w(o,p,vec2(.5,1.),vec2(.9,.4),peach,.65);' +
    'o=w(o,p,vec2(.2,0.),vec2(.6,.45),pale,.42);return w(o,p,vec2(.85,0.),vec2(.7,.55),blue,.6);}' +
    'void main(){vec2 u=gl_FragCoord.xy/r;float f=fract(u.x*n),k=f-.5;' +
    'vec3 o=sky(vec2(u.x+k*.06+m*.03,1.-u.y));o*=1.+.019*k;o-=.013*smoothstep(.90,1.,f);' +
    'o+=(h(gl_FragCoord.xy)-.5)*.012;gl_FragColor=vec4(o,1.);}';
  function shader(kind, src) { var s = gl.createShader(kind); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  var p = gl.createProgram();
  gl.attachShader(p, shader(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p, shader(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return;
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  var a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  function at(name) { return gl.getUniformLocation(p, name); }
  var R = at('r'), T = at('t'), N = at('n'), M = at('m'), B = at('b');

  /* with reduced motion the sky stands still */
  var on = true, lost = false, m = 0, target = 0, last = 0;
  function draw() {
    if (lost) return;
    gl.uniform1f(T, calm ? 0 : performance.now() / 1000 / DRIFT * 6.2832);
    gl.uniform1f(M, m); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function size() {
    var d = Math.min(devicePixelRatio || 1, 1.5), w = box.clientWidth;
    cv.width = w * d; cv.height = box.clientHeight * d;
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(R, cv.width, cv.height); gl.uniform1f(N, Math.max(5, Math.round(w / RIB)));
    gl.uniform1f(B, innerWidth < 981 ? 1 : 0);
    draw();
  }
  /* if the browser drops the drawing, the sky without ribs shows instead */
  cv.addEventListener('webglcontextlost', function () { lost = true; cv.remove(); box.classList.remove('rk-ribbed'); });
  box.insertBefore(cv, box.firstChild); box.classList.add('rk-ribbed'); size(); new ResizeObserver(size).observe(box);
  if (calm) return;
  new IntersectionObserver(function (e) { on = e[0].isIntersecting; }).observe(box);
  box.addEventListener('pointermove', function (e) { target = e.clientX / innerWidth - 0.5; });
  (function loop(now) {
    if (lost) return;
    requestAnimationFrame(loop);
    if (!on || document.hidden || now - last < 30) return;
    last = now; m += (target - m) * 0.05; draw();
  })(0);
})();
