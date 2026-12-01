/* Live globe: one shared WebGL canvas moved into the visible row. The camera ends on the approved still pose.
   o: as in kare.html, plus move [dlat, dlon, distFactor] (start offset), span [m0, m1] (satellite minutes relative
   to o.sat), close (ground rings shrink onto the point), pop (dots appear one by one), extra -> optional update(u, v) */
let REN;
function globe(o) {
  if (!REN) { REN = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); REN.setSize(1920, 1080); REN.domElement.style.cssText = "position:absolute;left:0;top:0"; }
  const holder = document.createElement("div"); holder.className = "gl"; S.appendChild(holder); S.live = true;
  const scene = new THREE.Scene(); scene.background = new THREE.Color("#010204");
  const cam = new THREE.PerspectiveCamera(30, 16 / 9, .1, 2000);
  if (o.shift) cam.setViewOffset(1920, 1080, -o.shift[0], -o.shift[1], 1920, 1080);
  const aim = o.aim ? xyz(...o.aim) : new THREE.Vector3(), [dlat, dlon, df] = o.move ?? [-6, -22, 1.16];
  const place = u => { const k = 1 - window.shot.ease.sine(u);
    cam.position.copy(xyz(o.view[0] + dlat * k, o.view[1] + dlon * k, o.view[2] * (1 + (df - 1) * k))); cam.lookAt(aim); cam.updateMatrixWorld(); };
  scene.add(new THREE.AmbientLight("#8c9ab0", 1.7));
  const sun = new THREE.DirectionalLight("#fff0d6", 2.2); sun.position.copy(xyz(o.view[0] + 20, o.view[1] - 40, 40)); scene.add(sun);
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(R, 160, 100), new THREE.MeshLambertMaterial({ map: TEX })));
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.035, 96, 64), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: "varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",
    fragmentShader: "varying vec3 n,v;void main(){float f=max(dot(n,v),0.);float a=smoothstep(0.,.3,f)*(1.-smoothstep(.3,.75,f));gl_FragColor=vec4(.4,.65,.95,a*.38);}" })));
  let seed = 3; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const sp = Array.from({ length: 2200 }, () => new THREE.Vector3(rnd() - .5, rnd() - .5, rnd() - .5).normalize().multiplyScalar(600).toArray()).flat();
  scene.add(new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(sp, 3)), new THREE.PointsMaterial({ color: "#cfd8f0", size: 1.6, sizeAttenuation: false })));
  const basic = (color, op = 1) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op });
  const put = (m, p) => { m.position.copy(p); scene.add(m); return m; };
  const lines = (o.lines ?? []).map(l => ({ l, m: put(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(l.pts), 700, l.r ?? .045, 8), basic(l.color ?? "#ff5a32", l.op)), new THREE.Vector3()) }));
  const dots = (o.dots ?? []).map(d => put(new THREE.Mesh(new THREE.SphereGeometry(d.r ?? .09, 24, 16), basic(d.color ?? "#fff2c8")), xyz(d.p[0], d.p[1], d.h ?? R * 1.008)));
  const rings = (o.rings ?? []).map(g => ({ g, m: put(new THREE.Mesh(new THREE.TorusGeometry(g.rad, g.w ?? .025, 8, 128), basic(g.color ?? "#ffa040", g.op)), g.at ?? xyz(g.p[0], g.p[1], R * 1.012)) }));
  let craft;
  if (o.sat !== undefined) {
    craft = new THREE.Group(); scene.add(craft);
    const alu = new THREE.MeshStandardMaterial({ color: "#e8ecf2", metalness: .6, roughness: .25, emissive: "#556070" });
    const spin = new THREE.Group(); craft.add(spin); craft.spin = spin;
    spin.add(new THREE.Mesh(new THREE.SphereGeometry(.2, 32, 20), alu));
    for (const [y, z, l] of [[1, 1, 1.25], [-1, -1, 1.25], [1, -1, 1.05], [-1, 1, 1.05]]) {
      const d = new THREE.Vector3(-1, y * .36, z * .36).normalize(), m = new THREE.Mesh(new THREE.CylinderGeometry(.014, .014, l, 8), alu);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); m.position.copy(d).multiplyScalar(l / 2 + .12); spin.add(m);
    }
    craft.scale.setScalar(o.satScale ?? 1);
  }
  const extra = o.extra?.(scene, cam);
  const at = (m) => { const p = orbit(m); return xyz(p.lat, p.lon - (o.turn ? WE * m / RAD : 0), p.r); };
  const pr = (lat, lon, r = R * 1.008) => { const v = xyz(lat, lon, r).project(cam); return [(v.x + 1) * 960, (1 - v.y) * 540]; };
  S.hooks.push((v, D) => {
    const { clamp } = window.shot, u = clamp(v / D);
    place(u);
    let m;
    if (craft) {
      const [a, b] = o.span ?? [-8, 6]; m = o.sat + a + (b - a) * u;
      craft.position.copy(at(m)); craft.lookAt(at(m + .5)); craft.rotateY(-Math.PI / 2); craft.spin.rotation.x = v * .9;
    }
    for (const { l, m: mesh } of lines) {
      const f = l.pts.m && craft ? clamp((m - l.pts.m[0]) / (l.pts.m[1] - l.pts.m[0])) : clamp((u - (l.at ?? 0)) / (l.dur ?? .7));
      mesh.geometry.setDrawRange(0, Math.floor(f * 700) * 48);
    }
    dots.forEach((d, i) => { const k = o.pop ? clamp((u - .04 - .66 * i / dots.length) * 14) : 1; d.visible = k > 0; d.scale.setScalar(k * (1 + .18 * Math.sin(v * 5 + i))); });
    rings.forEach(({ g, m: ring }, i) => {
      if (g.at && craft) ring.position.copy(craft.position);
      g.at ?? g.face ? ring.quaternion.copy(cam.quaternion) : ring.lookAt(ring.position.clone().multiplyScalar(2));
      if (o.close) { const k = window.shot.ease.sine(clamp(u / .75)); ring.scale.setScalar(2.6 - 1.6 * k + .04 * Math.sin(v * 6)); ring.material.opacity = (g.op ?? 1) * (.4 + .6 * k); return; }
      const f = (v * .55 + i / rings.length) % 1, born = !o.pop || dots[i].visible;
      ring.visible = born; ring.scale.setScalar(.35 + 1.15 * f); ring.material.opacity = .95 * (1 - f) * clamp(f * 8);
    });
    extra?.(u, v, craft);
    if (REN.domElement.parentNode !== holder) holder.appendChild(REN.domElement);
    REN.render(scene, cam);
  });
  place(1);
  // keep overlay elements glued to a point: call right after adding them (k = how many of the last elements)
  pr.pin = (ll, k = 1) => {
    const els = [...S.children].slice(-k), base = pr(...ll);
    S.hooks.push(() => { const p = pr(...ll); for (const e of els) e.style.translate = `${p[0] - base[0]}px ${p[1] - base[1]}px`; });
  };
  return pr;
}
