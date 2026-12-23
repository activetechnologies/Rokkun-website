/* Homepage hero background (styles in hero-ribs.css): a flat, slow band of brand colour behind vertical glass ribs. */
(function () {
  /* the shared menu is navy; over this hero it is white until the page scrolls or a menu opens */
  var hd = document.getElementById('rk-hd'), top = '.hd:not(.sc):not(.op)', gt = top + ' .rk-gt:not(:hover):not(:focus-visible)';
  if (hd && hd.shadowRoot) {
    var st = document.createElement('style');
    st.textContent = '.tr,.tr svg,.logo svg [fill]{transition:color .3s,fill .3s,transform .35s}' +
      top + ' .tr,' + top + ' .tr svg{color:#fff}' + top + ' .pill{background:rgba(255,255,255,.18)}' +
      top + ' .logo svg [fill="#172C50" i]{fill:#fff}' + top + ' :focus-visible{outline-color:#fff}' +
      gt + '{background:#fff!important}' + gt + ' .btn-lb{color:#172C50}' + gt + ' b{background:#172C50;color:#fff}';
    hd.shadowRoot.appendChild(st);
  }

  var box = document.querySelector('#hx .hx-bg'); if (!box) return;
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cv = document.createElement('canvas');
  cv.setAttribute('aria-hidden', 'true');
  var gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' }); if (!gl) return;
  var COLOURS = ['#0C2154', '#123598', '#2456DE', '#4478F5', '#74C6E2'], RIB = 84;
  var FS = 'precision highp float;uniform vec2 r;uniform float t,n,m;uniform vec3 c[5];' +
    'float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}' +
    'vec3 pal(float x){x=clamp(x,0.,1.)*4.;vec3 a=mix(c[0],c[1],smoothstep(0.,1.,x));a=mix(a,c[2],smoothstep(1.,2.,x));a=mix(a,c[3],smoothstep(2.,3.,x));return mix(a,c[4],smoothstep(3.,4.,x));}' +
    'void main(){vec2 u=gl_FragCoord.xy/r;float f=fract(u.x*n),k=f-.5,x=u.x+k*.11+m*.05,y=u.y;' +
    'float w=x*1.05+.22*sin(y*3.1+t*.32+x*2.2)+.13*sin(x*5.2-y*2.3-t*.24)+.10*(y-.5);' +
    'vec3 o=pal((w+k*.04)*.95-.14);o*=1.+.03*k;o+=.022*smoothstep(.92,1.,f);' +
    'o+=(h(gl_FragCoord.xy)-.5)*.022;gl_FragColor=vec4(o,1.);}';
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
  var R = at('r'), T = at('t'), N = at('n'), M = at('m'), rgb = [];
  COLOURS.forEach(function (h) { [1, 3, 5].forEach(function (i) { rgb.push(parseInt(h.slice(i, i + 2), 16) / 255); }); });
  gl.uniform3fv(at('c'), rgb);

  var on = true, lost = false, m = 0, target = 0, last = 0;
  function draw(s) { if (lost) return; gl.uniform1f(T, s); gl.uniform1f(M, m); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function size() {
    var d = Math.min(devicePixelRatio || 1, 1.5), w = box.clientWidth;
    cv.width = w * d; cv.height = box.clientHeight * d;
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(R, cv.width, cv.height); gl.uniform1f(N, Math.max(5, Math.round(w / RIB)));
    draw(calm ? 6 : performance.now() / 1000);
  }
  /* if the browser drops the drawing, the plain gradient behind it shows instead */
  cv.addEventListener('webglcontextlost', function () { lost = true; cv.remove(); });
  box.appendChild(cv); size(); new ResizeObserver(size).observe(box);
  if (calm) return;
  new IntersectionObserver(function (e) { on = e[0].isIntersecting; }).observe(box);
  document.getElementById('hx').addEventListener('pointermove', function (e) { target = e.clientX / innerWidth - 0.5; });
  (function loop(now) {
    if (lost) return;
    requestAnimationFrame(loop);
    if (!on || document.hidden || now - last < 30) return;
    last = now; m += (target - m) * 0.05; draw(now / 1000);
  })(0);
})();
