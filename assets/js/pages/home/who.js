/* Homepage "Who we are" (styles in who.css): the words come in with the scroll, a band of blue runs through them,
   the last word changes, then the three facts rise. Behind it, faint rings of warm light from the bottom right corner. */
(function () {
  var sec = document.getElementById('who'); if (!sec) return;
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function all(s) { return [].slice.call(sec.querySelectorAll(s)); }
  var words = all('.who-w'), say = sec.querySelector('.who-say'), facts = all('li'), spot = [], wide = 0;

  /* where each word sits along the one wide gradient */
  function lay() {
    var a = say.getBoundingClientRect(); wide = Math.min(a.width, 1152);
    spot = words.map(function (x) { var r = (x.closest('.who-roll') || x).getBoundingClientRect(); return r.left - a.left + (r.top - a.top) * 0.55; });
    words.forEach(function (x) { x.style.backgroundSize = wide * 3.6 + 'px 100%'; });
  }
  function tint(p) { words.forEach(function (x, i) { x.style.backgroundPosition = -(spot[i] + wide * 1.36 * p) + 'px 0'; }); }
  function soft(v) { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }

  if (calm) {
    var still = function () { lay(); tint(1); };
    still(); document.fonts.ready.then(still); addEventListener('resize', still);
  } else {
    sec.classList.add('run');
    var steps = all('.who-l .who-w').filter(function (x) { return !x.closest('.who-roll'); }).concat(all('.who-roll'));
    var run = function () {
      var r = sec.getBoundingClientRect(), H = innerHeight, p = Math.min(1, Math.max(0, (H * 0.6 - r.top) / (r.height - H * 0.5)));
      steps.forEach(function (x, i) {
        var t = soft((p / 0.45 * (steps.length + 2) - i) / 2);
        x.style.opacity = (0.26 + 0.74 * t).toFixed(3); x.style.transform = 'translateY(' + ((1 - t) * 0.18).toFixed(3) + 'em)';
      });
      tint(soft((p - 0.04) / 0.86));
      facts.forEach(function (x, k) { x.style.setProperty('--o', soft((p - 0.36 - k * 0.07) / 0.16).toFixed(3)); });
      sec.style.setProperty('--w', p > 0.78 ? 2 : p > 0.56 ? 1 : 0);
      sec.style.setProperty('--r', soft((p - 0.1) / 0.8).toFixed(4));
    };
    var fit = function () { lay(); run(); };
    fit(); document.fonts.ready.then(fit); addEventListener('resize', fit); addEventListener('scroll', run, { passive: true });
  }

  /* the rings; if the browser can't draw them, the plain gradient in who.css shows */
  var box = sec.querySelector('.who-sun'), cv = document.createElement('canvas');
  var gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return;
  var COLOURS = ['#FFCF5C', '#FFE59F', '#FFF9E9', '#D3E0FF', '#EEF3FF'];
  var FS = 'precision highp float;uniform vec2 r;uniform float t,n;uniform vec3 c[5];' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'vec3 pal(float x){x=clamp(x,0.,1.)*4.;vec3 a=mix(c[0],c[1],smoothstep(0.,1.,x));a=mix(a,c[2],smoothstep(1.,2.,x));a=mix(a,c[3],smoothstep(2.,3.,x));return mix(a,c[4],smoothstep(3.,4.,x));}' +
    'void main(){vec2 p=gl_FragCoord.xy/r.y;float x=distance(p,vec2(r.x/r.y*.9,-.12))*n,i=floor(x),k=fract(x)-.5;' +
    'vec3 o=pal(i/n*.78+k*.13+.05*sin(i*.8-t*.4))+.02*smoothstep(.4,.5,k);gl_FragColor=vec4(o+(h(gl_FragCoord.xy)-.5)*.012,1.);}';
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
  var R = at('r'), T = at('t'), N = at('n'), rgb = [];
  COLOURS.forEach(function (h) { [1, 3, 5].forEach(function (i) { rgb.push(parseInt(h.slice(i, i + 2), 16) / 255); }); });
  gl.uniform3fv(at('c'), rgb);
  var on = true, lost = false, last = 0;
  function draw(s) { if (lost) return; gl.uniform1f(T, s + 5); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function size() {
    var d = Math.min(devicePixelRatio || 1, 1.5), w = box.clientWidth, H = box.clientHeight;
    cv.width = w * d; cv.height = H * d; gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(R, cv.width, cv.height); gl.uniform1f(N, H / (w > 640 ? 74 : 52));
    draw(calm ? 6 : performance.now() / 1000);
  }
  cv.addEventListener('webglcontextlost', function () { lost = true; cv.remove(); });
  box.appendChild(cv); size(); new ResizeObserver(size).observe(box);
  if (calm) return;
  new IntersectionObserver(function (e) { on = e[e.length - 1].isIntersecting; }).observe(box);
  (function loop(now) {
    if (lost) return;
    requestAnimationFrame(loop);
    if (!on || document.hidden || now - last < 30) return;
    last = now; draw(now / 1000);
  })(0);
})();
