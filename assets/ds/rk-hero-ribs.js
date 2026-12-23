/* rk-hero-ribs: inner page hero background (styles in rk-hero-ribs.css). One flat, warm cream behind faint vertical
   glass ribs, with a soft band of light crossing from left to right. Related to the homepage's blue ribbed hero, but quieter. */
(function () {
  var box = document.querySelector('.hero,.hx,.ab-hero'); if (!box || box.querySelector('.rk-ribs')) return;
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cv = document.createElement('canvas');
  cv.className = 'rk-ribs'; cv.setAttribute('aria-hidden', 'true');
  var gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return;
  var CREAM = [252, 243, 225], RIB = 84, SECONDS = 7; /* #FCF3E1; one pass of the light */
  /* r size, t how far the light has crossed (0 to 1), n ribs, m pointer; f place inside a rib, e distance from the light */
  var FS = 'precision highp float;uniform vec2 r;uniform float t,n,m;uniform vec3 c;' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'float g(float d,float s){return exp(-d*d*s);}' +
    'void main(){vec2 u=gl_FragCoord.xy/r;float f=fract(u.x*n),k=f-.5;' +
    'float e=u.x+m*.05+(u.y-.5)*.30+k*.09-(-.42+1.84*t);' +
    'float w=smoothstep(0.,.1,t)*smoothstep(1.,.9,t);' + /* fades in and out at the ends, so the loop never jumps */
    'vec3 o=c+w*(vec3(.012,.045,.112)*g(e,30.)-vec3(.012,.032,.068)*(g(e+.3,26.)+.6*g(e-.3,26.)));' +
    'o*=1.+.019*k;o-=.013*smoothstep(.90,1.,f);' +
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
  var R = at('r'), T = at('t'), N = at('n'), M = at('m');
  gl.uniform3f(at('c'), CREAM[0] / 255, CREAM[1] / 255, CREAM[2] / 255);

  /* with reduced motion there is no light, so the banner is plain cream with still ribs */
  var on = true, lost = false, m = 0, target = 0, last = 0, start = performance.now();
  function draw() {
    if (lost) return;
    gl.uniform1f(T, calm ? 0 : ((performance.now() - start) / 1000 / SECONDS) % 1);
    gl.uniform1f(M, m); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function size() {
    var d = Math.min(devicePixelRatio || 1, 1.5), w = box.clientWidth;
    cv.width = w * d; cv.height = box.clientHeight * d;
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(R, cv.width, cv.height); gl.uniform1f(N, Math.max(5, Math.round(w / RIB)));
    draw();
  }
  /* if the browser drops the drawing, the plain cream behind it shows instead */
  cv.addEventListener('webglcontextlost', function () { lost = true; cv.remove(); });
  box.insertBefore(cv, box.firstChild); size(); new ResizeObserver(size).observe(box);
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
