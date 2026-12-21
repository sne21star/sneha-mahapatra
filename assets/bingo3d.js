/* bingo3d.js — every 2027 Bingo goal on Goal Island is a REAL 3D model
 * (actual geometry, lit and shaded, slowly turning), like the Library bookshelf.
 *
 * Same technique as library3d.js: ONE shared offscreen WebGL renderer draws each
 * model, then the frame is copied into a small 2D <canvas> inside that goal's
 * button, so models stay locked to their spot and never bleed outside it.
 *
 * Holders: any element with [data-model] inside .isle-obj. If three.js can't
 * load, the 3D emoji pictures already in the page stay visible.
 * Classic script + dynamic import() so it re-runs cleanly when universe.js
 * re-injects the page into the planet panel.
 */
(function () {
  var THREE_URL = "https://unpkg.com/three@0.160.0/build/three.module.js";

  function start(THREE) {
    if (!window.__BINGO3D) window.__BINGO3D = createEngine(THREE);
    window.__BINGO3D.rescan();
  }
  var cached = window.__BINGO3D_THREE || window.__LIB3D_THREE;
  if (cached) { start(cached); return; }
  import(THREE_URL)
    .then(function (THREE) { window.__BINGO3D_THREE = THREE; start(THREE); })
    .catch(function (e) { console.warn("bingo3d: could not load three.js", e); });

  function createEngine(THREE) {
    var reduced = false;                             // island is always alive, even with OS animation effects off
    var RS = 256;

    var gl = document.createElement("canvas");
    gl.width = gl.height = RS;
    var renderer = new THREE.WebGLRenderer({ canvas: gl, alpha: true, antialias: true });
    renderer.setPixelRatio(1);
    renderer.setSize(RS, RS, false);
    renderer.setClearColor(0x000000, 0);

    /* ---------- helpers ---------- */
    function M(color, o) { return new THREE.MeshStandardMaterial(Object.assign({ color: color, roughness: 0.45, metalness: 0.05 }, o || {})); }
    var GOLD = { metalness: 0.75, roughness: 0.28 };
    function mesh(geo, c, o) { return new THREE.Mesh(geo, M(c, o)); }
    function box(w, h, d, c, o) { return mesh(new THREE.BoxGeometry(w, h, d), c, o); }
    function cyl(rt, rb, h, c, seg, o) { return mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 28), c, o); }
    function sph(r, c, o) { return mesh(new THREE.SphereGeometry(r, 28, 20), c, o); }
    function cone(r, h, c, seg, o) { return mesh(new THREE.ConeGeometry(r, h, seg || 28), c, o); }
    function cap(r, len, c, o) { return mesh(new THREE.CapsuleGeometry(r, len, 8, 20), c, o); }
    function torus(r, t, c, arc, o) { return mesh(new THREE.TorusGeometry(r, t, 14, 40, arc || Math.PI * 2), c, o); }
    function at(m, x, y, z) { m.position.set(x || 0, y || 0, z || 0); return m; }
    function rot(m, x, y, z) { m.rotation.set(x || 0, y || 0, z || 0); return m; }
    function G() { var g = new THREE.Group(); for (var i = 0; i < arguments.length; i++) g.add(arguments[i]); return g; }
    function starGeo(outer, inner, depth) {
      var s = new THREE.Shape();
      for (var i = 0; i < 10; i++) {
        var r = i % 2 ? inner : outer, a = Math.PI / 2 + i * Math.PI / 5;
        if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      s.closePath();
      var g = new THREE.ExtrudeGeometry(s, { depth: depth, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.06, bevelSegments: 3 });
      g.center();
      return g;
    }
    function lathe(pts, c, o) {
      return mesh(new THREE.LatheGeometry(pts.map(function (p) { return new THREE.Vector2(p[0], p[1]); }), 36), c, Object.assign({ side: THREE.DoubleSide }, o || {}));
    }

    /* ---------- models (one per goal icon) ---------- */
    var MODELS = {
      castle: function () {
        var wall = 0xfdf2f8, roof = 0x8b5cf6, g = G(at(box(1.5, 0.85, 1.0, wall), 0, -0.35, 0));
        [[-0.72, -0.45], [0.72, -0.45], [-0.72, 0.45], [0.72, 0.45]].forEach(function (p) {
          g.add(at(cyl(0.22, 0.24, 1.15, wall), p[0], -0.2, p[1]));
          g.add(at(cone(0.3, 0.5, roof), p[0], 0.62, p[1]));
        });
        g.add(at(cyl(0.34, 0.36, 1.55, wall), 0, 0, 0));
        g.add(at(cone(0.44, 0.7, 0xec4899), 0, 1.12, 0));
        g.add(at(box(0.04, 0.35, 0.04, 0x64748b), 0, 1.6, 0));
        g.add(at(box(0.26, 0.16, 0.02, 0xfacc15), 0.14, 1.7, 0));
        g.add(at(cyl(0.2, 0.2, 0.05, 0x7c3aed, 24), 0, -0.48, 0.52));
        g.children[g.children.length - 1].rotation.x = Math.PI / 2;
        g.add(at(box(0.36, 0.42, 0.06, 0x6d28d9), 0, -0.57, 0.5));
        return g;
      },
      running_shoe: function () {
        var g = G(
          at(box(1.9, 0.2, 0.72, 0xffffff), 0, -0.32, 0),
          at(rot(cap(0.34, 1.05, 0xa78bfa), 0, 0, Math.PI / 2), 0.05, 0.02, 0),
          at(sph(0.42, 0xa78bfa), -0.55, 0.22, 0),
          at(cyl(0.3, 0.32, 0.28, 0x7c3aed), -0.6, 0.52, 0),
          at(rot(torus(0.36, 0.06, 0x22d3ee, Math.PI), 0, 0, 0.2), 0.05, 0.02, 0.33)
        );
        for (var i = 0; i < 3; i++) g.add(at(box(0.05, 0.05, 0.5, 0xffffff), -0.15 + i * 0.22, 0.34 - i * 0.04, 0));
        return g;
      },
      money_bag: function () {
        var g = G(
          at(rot(sph(0.72, 0xe5b567, { roughness: 0.75 }), 0, 0, 0), 0, -0.2, 0),
          at(cyl(0.2, 0.3, 0.32, 0xe5b567, 24, { roughness: 0.75 }), 0, 0.55, 0),
          at(rot(torus(0.24, 0.07, 0x92400e), Math.PI / 2, 0, 0), 0, 0.5, 0),
          at(cone(0.36, 0.3, 0xe5b567, 24, { roughness: 0.75 }), 0, 0.86, 0)
        );
        g.children[0].scale.set(1, 0.92, 1);
        g.children[3].rotation.x = Math.PI;
        g.add(at(rot(cyl(0.3, 0.3, 0.08, 0x16a34a, 28), Math.PI / 2, 0, 0), 0, -0.15, 0.7));
        for (var i = 0; i < 3; i++) g.add(at(cyl(0.28, 0.28, 0.08, 0xfacc15, 28, GOLD), 0.85, -0.86 + i * 0.09, 0.3));
        return g;
      },
      scroll: function () {
        var paper = 0xfef3c7;
        var g = G(
          at(rot(cyl(0.4, 0.4, 1.5, paper, 28, { roughness: 0.85 }), 0, 0, Math.PI / 2)),
          at(rot(cyl(0.5, 0.5, 0.2, 0xfcd34d, 28, { roughness: 0.7 }), 0, 0, Math.PI / 2), -0.82, 0, 0),
          at(rot(cyl(0.5, 0.5, 0.2, 0xfcd34d, 28, { roughness: 0.7 }), 0, 0, Math.PI / 2), 0.82, 0, 0),
          at(rot(cyl(0.08, 0.08, 2.1, 0x92400e, 12), 0, 0, Math.PI / 2)),
          at(rot(torus(0.42, 0.06, 0xef4444), 0, Math.PI / 2, 0), 0, 0, 0)
        );
        return g;
      },
      parachute: function () {
        var cols = [0xef4444, 0xfacc15, 0x22d3ee, 0xf472b6, 0x22c55e, 0xfb923c];
        var g = new THREE.Group();
        cols.forEach(function (c, i) {
          var geo = new THREE.SphereGeometry(0.9, 16, 10, i * Math.PI / 3, Math.PI / 3, 0, Math.PI / 2);
          g.add(at(mesh(geo, c, { side: THREE.DoubleSide }), 0, 0.35, 0));
        });
        for (var k = 0; k < 6; k++) {
          var a = k * Math.PI / 3, x = Math.cos(a) * 0.85, z = Math.sin(a) * 0.85;
          var ln = cyl(0.012, 0.012, 1.05, 0x475569, 6);
          ln.position.set(x / 2, -0.15, z / 2);
          ln.lookAt(0, -0.7, 0); ln.rotateX(Math.PI / 2);
          g.add(ln);
        }
        g.add(at(box(0.36, 0.32, 0.36, 0xb45309, { roughness: 0.8 }), 0, -0.72, 0));
        return g;
      },
      mobile_phone: function () {
        var g = G(
          box(0.95, 1.75, 0.14, 0x1e293b, { roughness: 0.3, metalness: 0.4 }),
          at(box(0.82, 1.55, 0.02, 0x0891b2, { emissive: 0x0e7490, emissiveIntensity: 0.6 }), 0, 0, 0.08)
        );
        var cs = [0xf472b6, 0xfacc15, 0x22c55e, 0xa78bfa, 0xfb923c, 0x38bdf8, 0xef4444, 0xffffff, 0x2dd4bf];
        cs.forEach(function (c, i) {
          g.add(at(box(0.18, 0.18, 0.04, c, { emissive: c, emissiveIntensity: 0.35 }), -0.24 + (i % 3) * 0.24, 0.42 - Math.floor(i / 3) * 0.26, 0.1));
        });
        g.add(at(box(0.3, 0.05, 0.03, 0x334155), 0, 0.7, 0.09));
        g.rotation.z = -0.12;
        return g;
      },
      books: function () {
        var g = new THREE.Group(), cols = [0xef4444, 0x3b82f6, 0xfacc15, 0x22c55e, 0xa78bfa];
        cols.forEach(function (c, i) {
          var b = G(box(1.5, 0.28, 1.05, c, { roughness: 0.6 }), at(box(1.4, 0.22, 1.0, 0xfffbeb, { roughness: 0.9 }), 0.06, 0, 0));
          b.position.y = -0.6 + i * 0.3; b.rotation.y = (i % 2 ? -1 : 1) * 0.14;
          g.add(b);
        });
        return g;
      },
      balance_scale: function () {
        var gold = function (geo) { return mesh(geo, 0xfbbf24, GOLD); };
        var g = G(
          at(gold(new THREE.CylinderGeometry(0.45, 0.55, 0.15, 28)), 0, -0.9, 0),
          at(gold(new THREE.CylinderGeometry(0.06, 0.06, 1.6, 12)), 0, -0.1, 0),
          at(gold(new THREE.BoxGeometry(1.9, 0.08, 0.08)), 0, 0.66, 0),
          at(gold(new THREE.SphereGeometry(0.12, 16, 12)), 0, 0.78, 0)
        );
        [-0.88, 0.88].forEach(function (x) {
          g.add(at(cyl(0.012, 0.012, 0.7, 0x92400e, 6), x, 0.3, 0));
          g.add(at(gold(new THREE.CylinderGeometry(0.4, 0.28, 0.12, 28)), x, -0.08, 0));
        });
        return g;
      },
      crayon: function () {
        var g = new THREE.Group();
        [[0x22c55e, -0.4], [0xf472b6, 0], [0x3b82f6, 0.4]].forEach(function (p, i) {
          var c = G(
            cyl(0.18, 0.18, 1.3, p[0], 20, { roughness: 0.6 }),
            at(cyl(0.19, 0.19, 0.7, 0xfef3c7, 20, { roughness: 0.9 }), 0, -0.15, 0),
            at(cyl(0.11, 0.18, 0.22, p[0], 20, { roughness: 0.6 }), 0, 0.76, 0),
            at(cone(0.11, 0.2, p[0], 20, { roughness: 0.6 }), 0, 0.97, 0)
          );
          c.position.set(p[1] * 1.2, -0.1, 0);
          c.rotation.z = -p[1] * 0.8;
          g.add(c);
        });
        return g;
      },
      microphone: function () {
        var g = G(
          at(sph(0.42, 0x94a3b8, { metalness: 0.8, roughness: 0.35 }), 0, 0.62, 0),
          at(mesh(new THREE.SphereGeometry(0.435, 14, 10), 0x334155, { wireframe: true }), 0, 0.62, 0),
          at(cyl(0.3, 0.3, 0.12, 0xfacc15, 28, GOLD), 0, 0.26, 0),
          at(cyl(0.2, 0.13, 1.1, 0x1e293b, 28, { roughness: 0.3, metalness: 0.4 }), 0, -0.38, 0),
          at(box(0.08, 0.16, 0.04, 0x22d3ee, { emissive: 0x22d3ee, emissiveIntensity: 1 }), 0, -0.1, 0.18)
        );
        g.rotation.z = -0.25;
        return g;
      },
      performing_arts: function () {
        function mask(c, happy) {
          var face = sph(0.6, c, { roughness: 0.35 }); face.scale.set(1, 1.15, 0.4);
          var m = G(face,
            at(sph(0.1, 0x1e293b), -0.22, 0.18, 0.22),
            at(sph(0.1, 0x1e293b), 0.22, 0.18, 0.22),
            at(rot(torus(0.2, 0.045, 0x1e293b, Math.PI), 0, 0, happy ? Math.PI : 0), 0, happy ? -0.18 : -0.34, 0.22));
          return m;
        }
        var a = mask(0xfacc15, true), b = mask(0x22d3ee, false);
        a.position.set(-0.38, 0.15, 0.1); a.rotation.z = 0.25;
        b.position.set(0.42, -0.15, -0.1); b.rotation.z = -0.25;
        return G(a, b, at(rot(torus(0.7, 0.03, 0xec4899), 0.3, 0, 0), 0, 0, -0.1));
      },
      light_bulb: function () {
        return G(
          at(sph(0.62, 0xfef08a, { emissive: 0xfacc15, emissiveIntensity: 0.85, transparent: true, opacity: 0.92, roughness: 0.15 }), 0, 0.3, 0),
          at(rot(torus(0.16, 0.035, 0xfb923c, Math.PI, { emissive: 0xf97316, emissiveIntensity: 1.5 }), 0, 0, 0), 0, 0.22, 0),
          at(cyl(0.3, 0.26, 0.3, 0xfef08a, 24, { emissive: 0xfacc15, emissiveIntensity: 0.6 }), 0, -0.3, 0),
          at(cyl(0.27, 0.27, 0.12, 0x94a3b8, 24, { metalness: 0.8, roughness: 0.3 }), 0, -0.5, 0),
          at(cyl(0.26, 0.26, 0.12, 0xcbd5e1, 24, { metalness: 0.8, roughness: 0.3 }), 0, -0.63, 0),
          at(cyl(0.25, 0.25, 0.12, 0x94a3b8, 24, { metalness: 0.8, roughness: 0.3 }), 0, -0.76, 0),
          at(cone(0.16, 0.16, 0x334155), 0, -0.9, 0)
        );
      },
      sports_medal: function () {
        var g = G(
          at(rot(cyl(0.55, 0.55, 0.14, 0xfbbf24, 36, GOLD), Math.PI / 2, 0, 0), 0, -0.35, 0),
          at(rot(cyl(0.44, 0.44, 0.16, 0xf59e0b, 36, GOLD), Math.PI / 2, 0, 0), 0, -0.35, 0.01),
          at(mesh(starGeo(0.3, 0.13, 0.08), 0xef4444, { roughness: 0.35 }), 0, -0.35, 0.12),
          at(rot(box(0.32, 1.0, 0.05, 0x3b82f6), 0, 0, 0.35), -0.2, 0.55, -0.03),
          at(rot(box(0.32, 1.0, 0.05, 0xef4444), 0, 0, -0.35), 0.2, 0.55, -0.02)
        );
        return g;
      },
      bank: function () {
        var stone = 0xf1f5f9;
        var tri = new THREE.Shape(); tri.moveTo(-1, 0); tri.lineTo(1, 0); tri.lineTo(0, 0.55); tri.closePath();
        var roof = new THREE.ExtrudeGeometry(tri, { depth: 0.95, bevelEnabled: false });
        roof.translate(0, 0, -0.475);
        var g = G(
          at(box(1.9, 0.14, 1.1, 0xe2e8f0), 0, -0.85, 0),
          at(box(1.7, 0.14, 0.95, stone), 0, -0.71, 0),
          at(box(1.8, 0.16, 1.0, stone), 0, 0.5, 0),
          at(mesh(roof, 0x0ea5e9, { roughness: 0.4 }), 0, 0.58, 0)
        );
        for (var i = 0; i < 4; i++) g.add(at(cyl(0.12, 0.12, 1.05, stone, 18), -0.6 + i * 0.4, -0.1, 0.3));
        g.add(at(rot(cyl(0.18, 0.18, 0.06, 0xfacc15, 28, GOLD), Math.PI / 2, 0, 0), 0, 0.72, 0.5));
        return g;
      },
      lotion_bottle: function () {
        return G(
          lathe([[0, -0.9], [0.5, -0.9], [0.55, -0.8], [0.55, 0.25], [0.42, 0.45], [0.2, 0.55], [0, 0.55]], 0xf9a8d4, { roughness: 0.3 }),
          at(box(0.62, 0.55, 0.05, 0xffffff, { roughness: 0.6 }), 0, -0.3, 0.53),
          at(sph(0.12, 0xf472b6), 0, -0.3, 0.57),
          at(cyl(0.12, 0.12, 0.3, 0xffffff), 0, 0.7, 0),
          at(cyl(0.2, 0.2, 0.1, 0xffffff), 0, 0.88, 0),
          at(box(0.42, 0.08, 0.1, 0xffffff), 0.18, 0.95, 0)
        );
      },
      artist_palette: function () {
        var shape = new THREE.Shape();
        shape.absellipse(0, 0, 1.0, 0.8, 0, Math.PI * 2, false, 0);
        var hole = new THREE.Path(); hole.absellipse(-0.45, -0.3, 0.14, 0.14, 0, Math.PI * 2, true, 0);
        shape.holes.push(hole);
        var geo = new THREE.ExtrudeGeometry(shape, { depth: 0.1, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 });
        var g = G(mesh(geo, 0xf5d0a9, { roughness: 0.7 }));
        [[0xef4444, 0.35, 0.4], [0xfacc15, 0.65, 0.05], [0x3b82f6, 0.45, -0.38], [0x22c55e, 0.0, -0.5], [0xf472b6, -0.15, 0.48]].forEach(function (p) {
          var blob = sph(0.17, p[0], { roughness: 0.25 }); blob.scale.set(1, 1, 0.5);
          g.add(at(blob, p[1], p[2], 0.17));
        });
        var brush = G(cyl(0.05, 0.05, 1.2, 0x92400e, 12), at(cyl(0.07, 0.06, 0.16, 0x94a3b8, 12, GOLD), 0, 0.66, 0), at(cone(0.07, 0.24, 0x3b82f6, 12), 0, 0.86, 0));
        brush.position.set(0.15, 0.1, 0.3); brush.rotation.z = -0.7;
        g.add(brush);
        g.rotation.x = -0.35;
        return g;
      },
      glasses: function () {
        var frame = 0x1e293b, g = new THREE.Group();
        [-0.5, 0.5].forEach(function (x) {
          g.add(at(torus(0.38, 0.07, frame), x, 0, 0));
          g.add(at(rot(cyl(0.36, 0.36, 0.03, 0x67e8f9, 32, { transparent: true, opacity: 0.45, roughness: 0.05 }), Math.PI / 2, 0, 0), x, 0, 0));
          g.add(at(rot(box(0.05, 0.05, 0.9, frame), 0, 0, 0), x * 1.75, 0.08, -0.45));
        });
        g.add(at(rot(torus(0.14, 0.05, frame, Math.PI), 0, 0, 0), 0, 0.05, 0));
        return g;
      },
      shopping_bags: function () {
        function bag(c, h) {
          return G(box(0.85, h, 0.45, c, { roughness: 0.55 }),
            at(torus(0.2, 0.035, 0xffffff, Math.PI), 0, h / 2, 0.12),
            at(torus(0.2, 0.035, 0xffffff, Math.PI), 0, h / 2, -0.12));
        }
        var a = bag(0xf472b6, 1.1), b = bag(0x2dd4bf, 0.85);
        a.position.set(-0.3, 0.05, -0.1); b.position.set(0.38, -0.08, 0.2); b.rotation.y = -0.3;
        return G(a, b, at(mesh(starGeo(0.14, 0.06, 0.03), 0xfacc15), -0.3, 0.1, 0.15));
      },
      airplane: function () {                          // chubby cartoon plane, nose toward you so it can have a face
        var B = 0x38bdf8, R = 0xf43f5e;
        var g = G(
          at(rot(cap(0.58, 0.7, 0xffffff, { roughness: 0.3 }), 0, 0, Math.PI / 2)),
          at(box(0.62, 0.09, 2.4, B, { roughness: 0.35 }), 0.0, -0.12, 0),
          at(box(0.32, 0.07, 1.05, B), -0.8, 0.12, 0),
          at(rot(box(0.46, 0.62, 0.08, R), 0, 0, -0.4), -0.82, 0.5, 0),
          at(rot(torus(0.44, 0.075, R), 0, Math.PI / 2, 0), 0.74, 0, 0),
          at(sph(0.26, 0x0ea5e9, { metalness: 0.3, roughness: 0.15 }), 0.18, 0.5, 0)
        );
        g.children[5].scale.set(1, 0.5, 0.9);
        g.rotation.y = -1.32;
        return g;
      },      notebook: function () {
        var g = G(
          box(1.25, 1.6, 0.26, 0x7c3aed, { roughness: 0.55 }),
          at(box(1.15, 1.52, 0.2, 0xfffbeb, { roughness: 0.9 }), 0.04, 0, 0),
          at(box(1.27, 0.1, 0.28, 0xfacc15), 0.0, -0.35, 0),
          at(mesh(starGeo(0.16, 0.07, 0.04), 0xfacc15), 0.1, 0.25, 0.15)
        );
        for (var i = 0; i < 7; i++) g.add(at(rot(torus(0.12, 0.025, 0x94a3b8, Math.PI * 2, GOLD), 0, Math.PI / 2, 0), -0.62, -0.6 + i * 0.2, 0));
        return g;
      },
      receipt: function () {
        var g = G(box(0.95, 1.7, 0.04, 0xffffff, { roughness: 0.8 }));
        for (var i = 0; i < 6; i++) g.add(at(box(i === 5 ? 0.6 : 0.7 - (i % 2) * 0.2, 0.05, 0.01, i === 5 ? 0x16a34a : 0x94a3b8), -0.05 + (i % 2) * 0.1 - (i === 5 ? 0.1 : 0), 0.6 - i * 0.22, 0.03));
        for (var k = 0; k < 6; k++) g.add(at(rot(cone(0.08, 0.1, 0xffffff, 4), 0, Math.PI / 4, Math.PI), -0.4 + k * 0.16, -0.9, 0));
        g.add(at(rot(cyl(0.26, 0.26, 0.07, 0xfacc15, 28, GOLD), Math.PI / 2, 0, 0), 0.5, -0.7, 0.15));
        g.rotation.z = 0.08;
        return g;
      },
      glowing_star: function () {
        var g = G(mesh(starGeo(0.85, 0.38, 0.28), 0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.45, roughness: 0.3 }));
        [0xef4444, 0xfacc15, 0x3b82f6, 0x22c55e].forEach(function (c, i) {
          var a = i * Math.PI / 2 + Math.PI / 4;
          g.add(at(sph(0.15, c, { emissive: c, emissiveIntensity: 0.4 }), Math.cos(a) * 1.05, Math.sin(a) * 1.05, 0));
        });
        g.userData.spinOrbit = true;
        return g;
      },
      open_book: function () {
        var g = G(
          at(rot(box(1.0, 0.05, 1.3, 0xbe123c), 0, 0, 0.22), -0.48, -0.12, 0),
          at(rot(box(1.0, 0.05, 1.3, 0xbe123c), 0, 0, -0.22), 0.48, -0.12, 0),
          at(rot(box(0.94, 0.14, 1.22, 0xfffbeb, { roughness: 0.9 }), 0, 0, 0.22), -0.46, -0.02, 0),
          at(rot(box(0.94, 0.14, 1.22, 0xfffbeb, { roughness: 0.9 }), 0, 0, -0.22), 0.46, -0.02, 0)
        );
        for (var i = 0; i < 4; i++) {
          g.add(at(rot(box(0.6, 0.01, 0.04, 0x94a3b8), 0, 0, 0.22), -0.46, 0.07, -0.4 + i * 0.24));
          g.add(at(rot(box(0.6, 0.01, 0.04, 0x94a3b8), 0, 0, -0.22), 0.46, 0.07, -0.4 + i * 0.24));
        }
        g.add(at(rot(box(0.08, 0.8, 0.02, 0xfacc15), 0, 0, 0), 0.0, -0.4, 0.62));
        g.rotation.x = 0.55;
        return g;
      },
      guitar: function () {
        var red = 0xef4444, g = G(
          at(cyl(0.62, 0.62, 0.3, red, 32, { roughness: 0.3 }), 0, -0.55, 0),
          at(cyl(0.46, 0.46, 0.3, red, 32, { roughness: 0.3 }), 0, 0.05, 0),
          at(cyl(0.18, 0.18, 0.32, 0x1e293b, 24), 0, -0.2, 0),
          at(box(0.18, 1.2, 0.1, 0x92400e), 0, 0.75, 0.1),
          at(box(0.28, 0.34, 0.1, 0x78350f), 0, 1.45, 0.1),
          at(box(0.5, 0.08, 0.06, 0x1e293b), 0, -0.75, 0.17)
        );
        g.children.slice(0, 3).forEach(function (m) { m.rotation.x = Math.PI / 2; });
        for (var s = 0; s < 3; s++) g.add(at(cyl(0.008, 0.008, 2.0, 0xe2e8f0, 4), -0.05 + s * 0.05, 0.4, 0.17));
        g.rotation.z = -0.4;
        return g;
      },
      amphora: function () {
        var g = G(
          lathe([[0, -0.95], [0.28, -0.95], [0.32, -0.85], [0.22, -0.7], [0.55, -0.35], [0.62, 0.0], [0.5, 0.35], [0.2, 0.6], [0.18, 0.8], [0.3, 0.92], [0.26, 0.95]], 0xea580c, { roughness: 0.75 }),
          at(cyl(0.6, 0.6, 0.12, 0x1e293b, 36, { roughness: 0.75 }), 0, 0.05, 0),
          at(cyl(0.56, 0.6, 0.06, 0xfacc15, 36, { roughness: 0.6 }), 0, -0.2, 0)
        );
        [-1, 1].forEach(function (s) { g.add(at(rot(torus(0.22, 0.05, 0xea580c, Math.PI), 0, 0, s * Math.PI / 2), s * 0.32, 0.55, 0)); });
        return g;
      },
      handshake: function () {
        var skin = 0xf2b48a, g = new THREE.Group();
        [[-1, 0x3b82f6, 0x1d4ed8], [1, 0xf472b6, 0xdb2777]].forEach(function (s) {
          var side = s[0];
          g.add(at(rot(cyl(0.26, 0.3, 0.9, s[1], 24), 0, 0, side * 1.15), side * 1.0, -0.38, 0));
          g.add(at(rot(cyl(0.3, 0.3, 0.12, s[2], 24), 0, 0, side * 1.15), side * 0.62, -0.2, 0));
          g.add(at(rot(cap(0.22, 0.5, skin, { roughness: 0.6 }), 0, 0, side * 1.25), side * 0.32, -0.04, side * 0.08));
        });
        for (var i = 0; i < 4; i++) g.add(at(rot(cap(0.07, 0.22, skin, { roughness: 0.6 }), Math.PI / 2, 0, 0), -0.2 + i * 0.13, 0.12 - Math.abs(i - 1.5) * 0.03, 0.22));
        g.add(at(rot(cap(0.08, 0.2, skin, { roughness: 0.6 }), 0, 0, 0.9), 0.12, 0.3, -0.05));
        g.add(at(sph(0.12, 0xfacc15, GOLD), 0, 0.62, 0));
        return g;
      },
      necktie: function () {
        var blade = new THREE.Shape();
        blade.moveTo(-0.16, 0.55); blade.lineTo(0.16, 0.55); blade.lineTo(0.38, -0.75); blade.lineTo(0, -1.05); blade.lineTo(-0.38, -0.75); blade.closePath();
        var geo = new THREE.ExtrudeGeometry(blade, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 3 });
        geo.translate(0, 0, -0.06);
        var g = G(
          at(mesh(geo, 0x4f46e5, { roughness: 0.4 }), 0, -0.1, 0),
          at(rot(cyl(0.2, 0.28, 0.34, 0x4338ca, 4), 0, Math.PI / 4, Math.PI), 0, 0.62, 0.03)
        );
        for (var i = 0; i < 3; i++) g.add(at(rot(box(0.7, 0.07, 0.05, 0xfacc15, GOLD), 0, 0, -0.55), 0, 0.15 - i * 0.38, 0.1));
        [-1, 1].forEach(function (s) { g.add(at(rot(box(0.55, 0.32, 0.06, 0xffffff), 0, 0, s * 0.55), s * 0.36, 0.78, -0.05)); });
        return g;
      },
      fire: function () {
        var flame = function (r, h, c) { return lathe([[0, 0], [r * 0.7, 0.05 * h], [r, 0.3 * h], [r * 0.8, 0.6 * h], [r * 0.35, 0.85 * h], [0, h]], c, { emissive: c, emissiveIntensity: 0.35, roughness: 0.5 }); };
        return G(
          at(flame(0.75, 2.0, 0xf97316), 0, -1, 0),
          at(flame(0.5, 1.35, 0xfacc15), 0, -0.95, 0.22),
          at(flame(0.25, 0.7, 0xfef9c3), 0, -0.9, 0.42),
          at(rot(flame(0.32, 0.9, 0xef4444), 0, 0, 0.35), -0.58, -1, 0),
          at(rot(flame(0.28, 0.75, 0xef4444), 0, 0, -0.35), 0.58, -1, 0)
        );
      },
      ballet_shoes: function () {
        var pink = 0xf9a8d4, g = new THREE.Group();
        [-1, 1].forEach(function (s) {
          var shoe = G(
            at(rot(cap(0.3, 0.9, pink, { roughness: 0.3 }), 0, 0, Math.PI / 2), 0, 0, 0),
            at(rot(cyl(0.2, 0.22, 0.04, 0xfce7f3, 24), 0, 0, 0), -0.1, 0.27, 0),
            at(rot(torus(0.24, 0.035, 0xec4899), Math.PI / 2, 0, 0), -0.1, 0.25, 0)
          );
          shoe.children[0].scale.set(1, 1, 0.72);
          shoe.add(at(rot(box(0.05, 0.9, 0.05, 0xec4899), 0, 0, s * 0.35), -0.1 - s * 0.15, 0.7, 0));
          shoe.position.set(s * 0.12, s > 0 ? -0.2 : 0.1, s * 0.3);
          shoe.rotation.y = s * 0.25; shoe.rotation.z = s > 0 ? 0 : 0.5;
          g.add(shoe);
        });
        return g;
      },
      house: function () {
        var tri = new THREE.Shape(); tri.moveTo(-0.95, 0); tri.lineTo(0.95, 0); tri.lineTo(0, 0.75); tri.closePath();
        var roof = new THREE.ExtrudeGeometry(tri, { depth: 1.1, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 });
        roof.translate(0, 0, -0.55);
        var g = G(
          at(box(1.5, 1.0, 0.95, 0xfef3c7), 0, -0.4, 0),
          at(mesh(roof, 0xf43f5e, { roughness: 0.5 }), 0, 0.1, 0),
          at(box(0.18, 0.45, 0.18, 0x9a3412), 0.45, 0.55, -0.15),
          at(box(0.34, 0.55, 0.04, 0x0e7490), 0, -0.62, 0.49),
          at(sph(0.035, 0xfacc15, GOLD), 0.1, -0.62, 0.52),
          at(box(0.3, 0.28, 0.04, 0x7dd3fc, { roughness: 0.1 }), -0.48, -0.3, 0.49),
          at(box(0.3, 0.28, 0.04, 0x7dd3fc, { roughness: 0.1 }), 0.48, -0.3, 0.49),
          at(box(0.2, 0.1, 0.2, 0x22c55e), -0.48, -0.5, 0.55),
          at(box(1.9, 0.08, 1.3, 0x86efac), 0, -0.94, 0.1)
        );
        [[-0.55, 0xf472b6], [-0.42, 0xfacc15]].forEach(function (f) { g.add(at(sph(0.06, f[1]), f[0], -0.42, 0.6)); });
        return g;
      },
      framed_picture: function () {
        var gold = 0xf59e0b, g = new THREE.Group();
        var art = new THREE.Group();
        art.add(at(box(1.5, 1.0, 0.04, 0xe0f2fe, { transparent: true, opacity: 0.45, roughness: 0.05, metalness: 0.1 }), 0, 0, 0));
        [[1.6, 0.1, 0, 0.55], [1.6, 0.1, 0, -0.55], [0.1, 1.2, -0.8, 0], [0.1, 1.2, 0.8, 0]].forEach(function (b) { art.add(at(box(b[0], b[1], 0.1, gold, GOLD), b[2], b[3], 0)); });
        [[-0.45, 0.2, 0.22, 0xf472b6], [0.05, -0.15, 0.28, 0x22d3ee], [0.45, 0.22, 0.18, 0xfacc15], [-0.2, -0.28, 0.14, 0x8b5cf6], [0.4, -0.25, 0.12, 0x22c55e]].forEach(function (d) {
          var blob = at(cyl(d[2], d[2], 0.03, d[3], 24, { transparent: true, opacity: 0.85, roughness: 0.2 }), d[0], d[1], 0.03);
          blob.rotation.x = Math.PI / 2; art.add(blob);
        });
        art.position.set(0, 0.25, 0.08); art.rotation.x = -0.12;
        g.add(art);
        g.add(at(rot(box(0.07, 1.9, 0.07, 0x92400e), 0.1, 0, 0.12), -0.6, -0.35, -0.05));
        g.add(at(rot(box(0.07, 1.9, 0.07, 0x92400e), 0.1, 0, -0.12), 0.6, -0.35, -0.05));
        g.add(at(rot(box(0.07, 1.6, 0.07, 0x92400e), -0.45, 0, 0), 0, -0.45, -0.35));
        g.add(at(box(1.5, 0.08, 0.2, 0x92400e), 0, -0.3, 0.12));
        return g;
      },
      flexed_biceps: function () {
        var g = G(at(rot(cyl(0.07, 0.07, 1.9, 0x94a3b8, 16, { metalness: 0.8, roughness: 0.25 }), 0, 0, Math.PI / 2)));
        [-1, 1].forEach(function (s) {
          g.add(at(rot(cyl(0.48, 0.48, 0.18, 0x334155, 32, { roughness: 0.4 }), 0, 0, Math.PI / 2), s * 0.62, 0, 0));
          g.add(at(rot(cyl(0.36, 0.36, 0.16, 0x0ea5e9, 32, { roughness: 0.35 }), 0, 0, Math.PI / 2), s * 0.8, 0, 0));
          g.add(at(rot(cyl(0.11, 0.11, 0.08, 0xfacc15, 16, GOLD), 0, 0, Math.PI / 2), s * 0.93, 0, 0));
        });
        g.rotation.z = 0.15;
        return g;
      },
      robot: function () {
        var body = 0xe2e8f0, eye = { emissive: 0x22d3ee, emissiveIntensity: 0.9 };
        var g = G(
          at(box(1.0, 0.75, 0.8, body, { metalness: 0.35, roughness: 0.3 }), 0, 0.45, 0),
          at(box(0.78, 0.42, 0.04, 0x0f172a, { roughness: 0.2 }), 0, 0.45, 0.41),
          at(sph(0.09, 0x22d3ee, eye), -0.18, 0.5, 0.44),
          at(sph(0.09, 0x22d3ee, eye), 0.18, 0.5, 0.44),
          at(rot(torus(0.1, 0.025, 0x22d3ee, Math.PI, eye), 0, 0, Math.PI), 0, 0.38, 0.44),
          at(cyl(0.03, 0.03, 0.3, 0x94a3b8, 10), 0, 0.97, 0),
          at(sph(0.1, 0xf472b6, { emissive: 0xf472b6, emissiveIntensity: 0.4 }), 0, 1.15, 0),
          at(sph(0.13, 0x94a3b8), -0.56, 0.45, 0), at(sph(0.13, 0x94a3b8), 0.56, 0.45, 0),
          at(box(0.85, 0.75, 0.6, 0x38bdf8, { metalness: 0.3, roughness: 0.35 }), 0, -0.4, 0),
          at(rot(cap(0.1, 0.45, 0x94a3b8), 0, 0, 0.35), -0.58, -0.38, 0),
          at(rot(cap(0.1, 0.45, 0x94a3b8), 0, 0, 2.6), 0.6, -0.05, 0),
          at(cyl(0.13, 0.13, 0.2, 0x334155), -0.2, -0.88, 0), at(cyl(0.13, 0.13, 0.2, 0x334155), 0.2, -0.88, 0)
        );
        var heart = new THREE.Shape();
        heart.moveTo(0, -0.12); heart.bezierCurveTo(-0.22, 0.02, -0.12, 0.18, 0, 0.08); heart.bezierCurveTo(0.12, 0.18, 0.22, 0.02, 0, -0.12);
        var hg = new THREE.ExtrudeGeometry(heart, { depth: 0.05, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 });
        g.add(at(mesh(hg, 0xf43f5e, { emissive: 0xf43f5e, emissiveIntensity: 0.3 }), 0, -0.35, 0.3));
        g.add(at(mesh(starGeo(0.14, 0.06, 0.04), 0xfacc15, GOLD), 0.78, 0.25, 0));
        return g;
      },
      chart_increasing: function () {
        var cols = [0x5eead4, 0x22d3ee, 0x38bdf8, 0x22c55e], g = G(at(box(2.0, 0.1, 0.8, 0xf1f5f9), 0, -0.85, 0));
        cols.forEach(function (c, i) { var h = 0.45 + i * 0.4; g.add(at(box(0.34, h, 0.5, c, { roughness: 0.35 }), -0.66 + i * 0.44, -0.8 + h / 2, 0)); });
        var shaft = cyl(0.06, 0.06, 2.0, 0xf43f5e, 16);
        g.add(at(rot(shaft, 0, 0, -0.95), -0.05, 0.25, 0.4));
        g.add(at(rot(cone(0.18, 0.36, 0xf43f5e, 20), 0, 0, -0.95), 0.82, 0.86, 0.4));
        g.add(at(rot(cyl(0.22, 0.22, 0.06, 0xfacc15, 28, GOLD), Math.PI / 2, 0, 0), -0.75, 0.55, 0.2));
        return g;
      },
      hourglass_done: function () {
        var wood = 0x92400e, glass = { transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.1 };
        var g = G(
          at(cyl(0.7, 0.7, 0.14, wood, 32), 0, 0.95, 0),
          at(cyl(0.7, 0.7, 0.14, wood, 32), 0, -0.95, 0),
          lathe([[0.05, -0.88], [0.5, -0.86], [0.55, -0.6], [0.3, -0.2], [0.07, 0], [0.3, 0.2], [0.55, 0.6], [0.5, 0.86], [0.05, 0.88]], 0xe0f2fe, glass),
          at(cone(0.45, 0.55, 0xfbbf24, 28, { roughness: 0.9 }), 0, -0.6, 0),
          at(rot(cone(0.2, 0.18, 0xfbbf24, 20, { roughness: 0.9 }), Math.PI, 0, 0), 0, 0.12, 0),
          at(cyl(0.015, 0.015, 0.6, 0xfbbf24, 6), 0, -0.25, 0)
        );
        [0, 1, 2].forEach(function (k) { var a = k * Math.PI * 2 / 3 + 0.5; g.add(at(cyl(0.05, 0.05, 1.8, wood, 10), Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62)); });
        return g;
      },
      gift: function () {
        return G(box(1.2, 1.0, 1.2, 0x22d3ee), at(box(1.3, 0.25, 1.3, 0x06b6d4), 0, 0.6, 0),
          box(0.22, 1.02, 1.22, 0xf472b6), box(1.22, 1.02, 0.22, 0xf472b6),
          at(rot(torus(0.2, 0.07, 0xf472b6), 0, 0, 0.6), -0.18, 0.85, 0), at(rot(torus(0.2, 0.07, 0xf472b6), 0, 0, -0.6), 0.18, 0.85, 0));
      }
    };

    function fit(model, target) {
      var b = new THREE.Box3().setFromObject(model), size = new THREE.Vector3(), center = new THREE.Vector3();
      b.getSize(size); b.getCenter(center);
      model.position.sub(center);
      var s = target / Math.max(size.x, size.y, size.z);
      var wrap = new THREE.Group(); wrap.add(model); wrap.scale.setScalar(s);
      return wrap;
    }

    var items = [], running = false, last = 0;

    /* ---------- personality: every goal gets a face, little feet and arms ---------- */
    var FACE = {
      white: M(0xffffff, { roughness: 0.2 }),
      pupil: M(0x111827, { roughness: 0.15 }),
      shine: M(0xffffff, { emissive: 0xffffff, emissiveIntensity: 1 }),
      blush: M(0xfb7185, { transparent: true, opacity: 0.55, roughness: 0.6 }),
      mouth: M(0x7f1d1d, { roughness: 0.5 }),
      limb: M(0x334155, { roughness: 0.45 })
    };
    var ray = new THREE.Raycaster();
    function surfaceZ(body, x, y, fallback) {             // how far forward the model's skin is at (x, y)
      ray.set(new THREE.Vector3(x, y, 10), new THREE.Vector3(0, 0, -1));
      var hit = ray.intersectObject(body, true)[0];
      return hit ? hit.point.z : fallback;
    }
    function surfaceX(body, side, y, z, fallback) {
      ray.set(new THREE.Vector3(side * 10, y, z), new THREE.Vector3(-side, 0, 0));
      var hit = ray.intersectObject(body, true)[0];
      return hit ? hit.point.x : fallback;
    }
    // Rig = body + face + limbs, with its pivot at the feet so squash & stretch looks right.
    var LEG = 0.28, EYE = 1.3;
    function makeRig(body, noArms) {
      body.updateMatrixWorld(true);
      var bb = new THREE.Box3().setFromObject(body), h = bb.max.y - bb.min.y;
      var rig = new THREE.Group(), inner = new THREE.Group();
      body.position.y -= bb.min.y; inner.add(body); rig.add(inner);
      inner.updateMatrixWorld(true);
      var top = h, cz = (bb.max.z + bb.min.z) / 2;
      var fy = h < 0.9 ? h * 0.62 : h * 0.56;
      var face = new THREE.Group(), eyes = [];
      [-1, 1].forEach(function (sd) {
        var x = sd * 0.31, ey = fy + 0.03, z = surfaceZ(inner, x, ey, surfaceZ(inner, 0, ey, bb.max.z));
        var eye = new THREE.Group(), ball = new THREE.Group();
        var w = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), FACE.white); w.scale.set(1, 1.1, 0.55);
        var pu = new THREE.Mesh(new THREE.SphereGeometry(0.125, 18, 14), FACE.pupil); pu.position.set(0, -0.015, 0.09); pu.scale.set(1, 1.1, 0.6);
        var sh = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), FACE.shine); sh.position.set(0.05, 0.07, 0.165);
        ball.add(w, pu, sh); ball.scale.setScalar(EYE); eye.add(ball); eye.position.set(x, ey, z + 0.02);
        face.add(eye); eyes.push(eye);
        var bx = sd * 0.5, by = fy - 0.27, bz = surfaceZ(inner, bx, by, z);
        var bl = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), FACE.blush); bl.scale.set(1.2, 0.6, 0.3); bl.position.set(bx, by, bz + 0.01);
        face.add(bl);
      });
      var my = fy - 0.31, mz = surfaceZ(inner, 0, my, surfaceZ(inner, 0, fy, bb.max.z));
      var mouth = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.022, 8, 20, Math.PI), FACE.mouth);
      mouth.rotation.z = Math.PI; mouth.position.set(0, my + 0.05, mz + 0.02);
      face.add(mouth);
      inner.add(face);
      // stubby legs (pivot at the hip) so steps, kicks & splits actually read on screen
      var legs = [];
      [-1, 1].forEach(function (sd) {
        var hip = new THREE.Group(); hip.position.set(sd * 0.2, LEG, cz);
        var leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, LEG - 0.1, 6, 10), FACE.limb); leg.position.y = -LEG / 2;
        var foot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), FACE.limb); foot.scale.set(1, 0.6, 1.45); foot.position.set(0, -LEG + 0.06, 0.08);
        hip.add(leg, foot); rig.add(hip); legs.push(hip);
      });
      var arms = [];
      if (!noArms) [-1, 1].forEach(function (sd) {
        var ay = h * 0.45, ax = surfaceX(inner, sd, ay, cz, sd * 0.6);
        var pivot = new THREE.Group(); pivot.position.set(ax, ay, cz);
        var arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.36, 6, 12), FACE.limb);
        arm.position.set(sd * 0.22, -0.08, 0); arm.rotation.z = sd * 1.1;
        var hand = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), FACE.white);
        hand.position.set(sd * 0.4, -0.2, 0);
        pivot.add(arm, hand); inner.add(pivot); arms.push(pivot);
      });
      // trophies for a finished goal: a little crown on top and sunglasses over the eyes (spring in later)
      ray.set(new THREE.Vector3(0, 10, cz), new THREE.Vector3(0, -1, 0));
      var hitTop = ray.intersectObject(body, true)[0];
      var crown = new THREE.Group();
      crown.add(rot(torus(0.3, 0.06, 0xfbbf24, null, GOLD), Math.PI / 2, 0, 0));
      for (var k = 0; k < 5; k++) {
        var a = k / 5 * Math.PI * 2;
        crown.add(at(cone(0.08, 0.26, 0xfbbf24, 12, GOLD), Math.cos(a) * 0.3, 0.15, Math.sin(a) * 0.3));
        crown.add(at(sph(0.045, k % 2 ? 0x22d3ee : 0xf472b6, { roughness: 0.2 }), Math.cos(a) * 0.3, 0.3, Math.sin(a) * 0.3));
      }
      crown.add(at(sph(0.075, 0xef4444, { roughness: 0.15, metalness: 0.2 }), 0, 0.03, 0.33));
      crown.position.set(0, (hitTop ? hitTop.point.y : top) - 0.02, cz); crown.rotation.z = -0.2;
      crown.visible = false; inner.add(crown);
      var shades = new THREE.Group(), lensM = M(0x0f172a, { metalness: 0.6, roughness: 0.12 });
      eyes.forEach(function (e) {
        var l = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * EYE, 0.22 * EYE, 0.05, 24), lensM);
        l.rotation.x = Math.PI / 2; l.scale.set(1.08, 1, 0.9); l.position.set(e.position.x, e.position.y + 0.01, e.position.z + 0.18);
        shades.add(l);
      });
      var bridge = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.04), lensM);
      bridge.position.set(0, eyes[0].position.y + 0.1, eyes[0].position.z + 0.18);
      shades.add(bridge); shades.visible = false; face.add(shades);
      // remember the body's own colours so it can turn gold and back
      var mats = [];
      body.traverse(function (n) {
        if (!n.material) return;
        (Array.isArray(n.material) ? n.material : [n.material]).forEach(function (m) {
          if (!m.color || mats.some(function (o) { return o.m === m; })) return;
          mats.push({ m: m, c: m.color.clone(), mt: m.metalness || 0, r: m.roughness == null ? 0.5 : m.roughness,
                      e: m.emissive ? m.emissive.clone() : null, ei: m.emissiveIntensity == null ? 1 : m.emissiveIntensity });
        });
      });
      inner.position.y = LEG;                            // after the raycasts above
      return { rig: rig, inner: inner, eyes: eyes, mouth: mouth, arms: arms, legs: legs, h: top + LEG, hc: (top + LEG) / 2,
               crown: crown, shades: shades, mats: mats };
    }
    var GOLD_C = new THREE.Color(0xfcd34d), GOLD_E = new THREE.Color(0x7c4a03), GLOW_E = new THREE.Color(0xfff3b0);
    function tint(c, g, boost) {                          // g: 0 = own colours, 1 = golden; boost: extra glow pulse
      if (Math.abs(g - (c.tg || 0)) < 0.003 && Math.abs(boost - (c.tb || 0)) < 0.003) return;
      c.tg = g; c.tb = boost;
      c.mats.forEach(function (o) {
        var m = o.m;
        m.color.copy(o.c).lerp(GOLD_C, g * 0.72);
        if (m.metalness != null) m.metalness = o.mt + (0.35 - o.mt) * g;
        if (m.roughness != null) m.roughness = o.r + (0.3 - o.r) * g;
        if (o.e) { m.emissive.copy(o.e).lerp(GOLD_E, g * 0.7).lerp(GLOW_E, Math.min(boost, 1) * 0.75); m.emissiveIntensity = o.ei + boost * 0.9; }
      });
    }
    function spring(it, k, on) {                          // bouncy 0 → 1 pop for the crown / shades
      var v = (it[k + "v"] || 0) + ((on ? 1 : 0) - (it[k] || 0)) * 0.22;
      v *= 0.72; it[k + "v"] = v; it[k] = (it[k] || 0) + v;
      return it[k];
    }

    /* ---------- treasure chests (one per bingo line) ---------- */
    function chestModel() {
      var wood = 0x9a5b2c, dark = 0x5b3214, gold = 0xfbbf24;
      var g = new THREE.Group();
      g.add(at(box(1.5, 0.78, 0.98, wood, { roughness: 0.75 }), 0, 0.39, 0));
      g.add(at(box(1.54, 0.1, 1.02, dark, { roughness: 0.7 }), 0, 0.74, 0));
      g.add(at(box(1.54, 0.1, 1.02, dark, { roughness: 0.7 }), 0, 0.05, 0));
      [-0.5, 0.5].forEach(function (x) { g.add(at(box(0.14, 0.8, 1.02, gold, GOLD), x, 0.39, 0)); });
      var loot = new THREE.Group();
      for (var k = 0; k < 14; k++) {
        var coin = cyl(0.12, 0.12, 0.04, gold, 18, GOLD);
        coin.position.set((Math.random() * 2 - 1) * 0.55, 0.74 + Math.random() * 0.12, (Math.random() * 2 - 1) * 0.3);
        coin.rotation.set(Math.random() * 1.2, 0, Math.random() * 1.2);
        loot.add(coin);
      }
      [0xf472b6, 0x22d3ee, 0xa3e635, 0xc084fc].forEach(function (c, k) {
        var gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.12), M(c, { roughness: 0.1, metalness: 0.2, emissive: c, emissiveIntensity: 0.35 }));
        gem.position.set(-0.45 + k * 0.3, 0.86, (k % 2 ? 0.1 : -0.12)); loot.add(gem);
      });
      loot.visible = false; g.add(loot);
      var lid = new THREE.Group(); lid.position.set(0, 0.78, -0.49);
      var dome = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.49, 1.5, 28, 1, false, 0, Math.PI), M(wood, { roughness: 0.75, side: THREE.DoubleSide }));
      dome.rotation.z = Math.PI / 2; dome.position.z = 0.49; lid.add(dome);
      [-0.5, 0.5].forEach(function (x) {
        var band = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.51, 0.14, 28, 1, false, 0, Math.PI), M(gold, Object.assign({ side: THREE.DoubleSide }, GOLD)));
        band.rotation.z = Math.PI / 2; band.position.set(x, 0, 0.49); lid.add(band);
      });
      g.add(lid);
      var lock = G(at(box(0.24, 0.28, 0.08, gold, GOLD), 0, 0, 0), at(torus(0.08, 0.025, 0x94a3b8, Math.PI, { metalness: 0.7, roughness: 0.3 }), 0, 0.14, 0),
                   at(sph(0.035, 0x5b3214), 0, -0.02, 0.045));
      lock.position.set(0, 0.62, 0.53); g.add(lock);
      var light = new THREE.PointLight(0xffd27a, 0, 4); light.position.set(0, 1.25, 0.35); g.add(light);
      return { g: g, lid: lid, loot: loot, lock: lock, light: light };
    }
    var bigR = null, bigGl = null, BIG = 512;
    function makeChest(holder, big) {
      var scene = new THREE.Scene();
      var cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50); cam.position.set(0, 1.9, 4.6); cam.lookAt(0, 0.62, 0);
      scene.add(new THREE.HemisphereLight(0xe0f7ff, 0xfde68a, 1.15));
      var key = new THREE.DirectionalLight(0xfff7e6, 2.4); key.position.set(-3, 5, 5); scene.add(key);
      var rim = new THREE.DirectionalLight(0x67e8f9, 1.1); rim.position.set(4, 1, -3); scene.add(rim);
      var k = chestModel(); k.g.rotation.y = big ? -0.25 : -0.5; scene.add(k.g);
      if (holder.getAttribute("data-state") === "open" && !big) { k.lid.rotation.x = -1.9; k.light.intensity = 6; }
      var cv = document.createElement("canvas"); cv.className = "isle-chest-3d";
      holder.appendChild(cv);
      var pr = Math.min(devicePixelRatio || 1, 2);
      cv.width = cv.height = Math.round((big ? 420 : 200) * pr);
      var it = { kind: "chest", big: big, holder: holder, cv: cv, ctx: cv.getContext("2d"), scene: scene, cam: cam, k: k,
                 phase: Math.random() * 100, revealT: 0, lv: 0 };
      holder.addEventListener("bingo:reveal", function () { it.revealT = performance.now(); });
      return it;
    }
    function chestFrame(it, t) {
      var st = it.holder.getAttribute("data-state") || "locked", k = it.k, lt = t / 1000 + it.phase;
      var sh = it.revealT && t - it.revealT < 1100 ? (t - it.revealT) / 1100 : -1;
      var open = st === "open" && sh < 0;
      var target = open ? -1.9 : st === "near" ? -Math.max(0, Math.sin(lt * 5)) * 0.14 : 0;
      it.lv += (target - k.lid.rotation.x) * (open ? 0.16 : 0.3); it.lv *= 0.8; k.lid.rotation.x += it.lv;
      var rz = 0, hop = 0;
      if (sh >= 0) { rz = Math.sin(t / 26) * 0.1 * (0.3 + sh); hop = Math.abs(Math.sin(t / 55)) * 0.12 * sh; }
      else if (st === "near") rz = Math.sin(lt * 10) * 0.07 * Math.max(0, Math.sin(lt * 1.7));
      k.g.rotation.z = rz; k.g.position.y = hop + Math.sin(lt * 1.8) * 0.02;
      k.light.intensity += ((open ? 7 : 0) - k.light.intensity) * 0.08;
      k.loot.visible = k.lid.rotation.x < -0.25;
      k.lock.visible = st !== "open" || sh >= 0;
      draw(it);
    }
    function draw(it) {
      var r = renderer, src = gl, S = RS;
      if (it.big) {
        if (!bigR) {
          bigGl = document.createElement("canvas"); bigGl.width = bigGl.height = BIG;
          bigR = new THREE.WebGLRenderer({ canvas: bigGl, alpha: true, antialias: true });
          bigR.setPixelRatio(1); bigR.setSize(BIG, BIG, false); bigR.setClearColor(0x000000, 0);
        }
        r = bigR; src = bigGl; S = BIG;
      }
      r.render(it.scene, it.cam);
      it.ctx.clearRect(0, 0, it.cv.width, it.cv.height);
      it.ctx.drawImage(src, 0, 0, S, S, 0, 0, it.cv.width, it.cv.height);
    }

    /* ---------- particles (confetti, emoji rain, sparkle trails) as tiny DOM spans on the goal ---------- */
    var FX_MAX = 70;
    function fx(it, mode, list, n, x, y) {
      var b = it.btn; if (!b || !list || !list.length) return;
      for (var k = 0; k < n; k++) {
        if ((it.fxN || 0) >= FX_MAX) return;
        var e = list[Math.floor(Math.random() * list.length)], dot = e.charAt(0) === "#", s = document.createElement("span");
        s.className = "isle-fx fx-" + mode + (dot ? " is-dot" : "");
        s.setAttribute("aria-hidden", "true");
        if (dot) s.style.setProperty("--c", e); else s.textContent = e;
        var a = Math.random() * Math.PI * 2, d = 0.9 + Math.random() * 1.5, spread = mode === "burst" || mode === "confetti";
        s.style.setProperty("--x0", (x + (mode === "rain" ? (Math.random() * 2 - 1) * 1.4 : 0)).toFixed(2) + "em");
        s.style.setProperty("--y0", y.toFixed(2) + "em");
        s.style.setProperty("--dx", (spread ? Math.cos(a) * d : (Math.random() * 2 - 1) * 0.7).toFixed(2) + "em");
        s.style.setProperty("--dy", (spread ? Math.sin(a) * d * 0.7 - 0.9 : 0).toFixed(2) + "em");
        s.style.setProperty("--r", Math.round((Math.random() * 2 - 1) * 540) + "deg");
        var dur = mode === "trail" ? 800 : mode === "ring" ? 750 : 1200 + Math.random() * 600;
        s.style.setProperty("--t", Math.round(dur) + "ms");
        b.appendChild(s); it.fxN = (it.fxN || 0) + 1;
        setTimeout(function (node) { return function () { node.remove(); it.fxN--; }; }(s), dur + 80);
      }
    }
    function catColor(it) { return (it.btn && it.btn.style.getPropertyValue("--cat").trim()) || "#22d3ee"; }

    function makeItem(holder) {
      var btn = holder.closest(".isle-obj");
      var build = MODELS[holder.getAttribute("data-model")] || MODELS.gift;

      var scene = new THREE.Scene();
      var cam = new THREE.PerspectiveCamera(30, 1, 0.1, 50); cam.position.set(0, 0.7, 5.6); cam.lookAt(0, 0, 0);
      scene.add(new THREE.HemisphereLight(0xe0f7ff, 0xfde68a, 1.1));
      var key = new THREE.DirectionalLight(0xfff7e6, 2.4); key.position.set(-3, 5, 5); scene.add(key);
      var rim = new THREE.DirectionalLight(0x67e8f9, 1.2); rim.position.set(4, 1, -3); scene.add(rim);

      var c = makeRig(fit(build(), 1.75), NO_ARMS[holder.getAttribute("data-model")]);
      c.rig.position.y = BASE_Y;
      scene.add(c.rig);

      var cv = document.createElement("canvas");
      cv.className = "isle-obj-3d";
      holder.appendChild(cv);
      var pr = Math.min(devicePixelRatio || 1, 2), px = 220;
      cv.width = cv.height = Math.round(px * pr);

      var item = { holder: holder, btn: btn, cv: cv, ctx: cv.getContext("2d"), scene: scene, cam: cam, c: c,
                   float: btn && btn.querySelector(".isle-obj-float"), shadow: btn && btn.querySelector(".isle-obj-shadow"),
                   phase: Math.random() * 100, hover: 0, hoverTarget: 0, look: 0, sleep: 0,
                   nextBlink: 0, blinkT: -1, nextHop: 0, hopT: -1, exciteT: -1, wx: 0, wy: 0,
                   model: holder.getAttribute("data-model"), goal: null, pauseUntil: Math.random() * 3000, sayUntil: 0 };
      if (btn) {
        btn.style.translate = "";
        btn.querySelectorAll(".isle-say, .isle-obj-foot").forEach(function (n) { n.remove(); });
        if (item.float) {
          item.say = document.createElement("span"); item.say.className = "isle-say"; item.say.setAttribute("aria-hidden", "true");
          item.float.appendChild(item.say);
          item.foot = document.createElement("span"); item.foot.className = "isle-obj-foot";
          btn.insertBefore(item.foot, item.float);
        }
        btn.addEventListener("pointerenter", function () { item.hoverTarget = 1; });
        btn.addEventListener("pointerleave", function () { item.hoverTarget = 0; });
        btn.addEventListener("focus", function () { item.hoverTarget = 1; });
        btn.addEventListener("blur", function () { item.hoverTarget = 0; });
        btn.addEventListener("click", function () { item.exciteT = performance.now(); });
        // page → engine: this goal was just finished / a neighbour in its line was
        btn.addEventListener("bingo:done", function () {
          item.victory = { t0: performance.now() }; item.exciteT = -1; item.act = null; item.goal = null; item.cheer = null;
        });
        btn.addEventListener("bingo:cheer", function (e) {
          var d = e.detail || {};
          if (item.victory) return;
          item.cheer = { t0: performance.now() + (d.delay || 0), dir: d.dir || 0, talk: d.talk };
        });
        if (btn.classList.contains("is-done")) {         // already done when the page loaded: straight to golden form
          item.goldOn = item.crownOn = item.shadesOn = true; item.gold = 1; item.cr = 1; item.sh = 1;
          tint(c, 1, 0);
        }
      }
      return item;
    }

    function dispose(it) {
      if (it.cv && it.cv.parentNode) it.cv.parentNode.removeChild(it.cv);
      it.scene.traverse(function (n) {
        if (n.geometry) n.geometry.dispose();
        if (n.material) (Array.isArray(n.material) ? n.material : [n.material]).forEach(function (m) { if (!isFace(m)) m.dispose(); });
      });
    }
    function isFace(m) { for (var k in FACE) if (FACE[k] === m) return true; return false; }

    var EXCITE = 1500, BASE_Y = -1.2, VICTORY = 2700, CHEER_DUR = 1500;
    var ACT_DUR = { dance: 3800, break: 3600, jacks: 2600, twirl: 1700,
                    loop: 2600, lap: 3000, rocket: 2400, handstand: 3200, flipflop: 2400, robot: 2600, pirouette: 2800,
                    wobble: 2600, bow: 2400, bounce: 2600, glow: 2600, spin: 2400, selfie: 2400 };
    // each goal's signature move: [motion, particles ("#hex" = dot, else emoji), particle mode, victory shout]
    var SIG = {
      airplane: ["loop", ["☁️", "#ffffff", "#bae6fd"], "trail", "Philippines, here I come! ✈️"],
      running_shoe: ["lap", ["💨", "#fde68a", "#e5e7eb"], "trail", "Sub-10 mile! 🏃‍♀️"],
      crayon: ["lap", ["#ef4444", "#f59e0b", "#facc15", "#22c55e", "#3b82f6", "#a855f7"], "trail", "Mini Doodz is LIVE! 🖍️"],
      money_bag: ["bounce", ["💵", "🪙", "💰"], "rain", "Saved it ALL! 💰"],
      chart_increasing: ["rocket", ["📈", "💹", "#22c55e"], "rise", "To the moon! 📈"],
      sports_medal: ["rocket", ["🏅", "✨", "#fbbf24"], "rise", "10K CHAMPION! 🏅"],
      flexed_biceps: ["handstand", ["💪", "✨", "#fcd34d"], "rise", "Hold it… HOLD IT! 💪"],
      hourglass_done: ["flipflop", ["⏳", "#fcd34d", "#fde68a"], "rain", "Screen time: crushed ⌛"],
      robot: ["robot", ["⚡", "🔩", "#67e8f9"], "burst", "BEEP BOOP. GOAL COMPLETE 🤖"],
      ballet_shoes: ["pirouette", ["✨", "#f9a8d4", "#fbcfe8"], "trail", "Full split! 🩰"],
      balance_scale: ["wobble", ["⚖️", "✨", "#fcd34d"], "rise", "Goal weight: hit! ⚖️"],
      lotion_bottle: ["wobble", ["🫧", "🫧", "#bae6fd"], "rise", "Glowing skin era! 🧴"],
      handshake: ["bow", ["🤝", "✨", "#a5b4fc"], "rise", "New connection! 🤝"],
      necktie: ["bow", ["👔", "💼", "✨"], "rise", "Big-league networking! 👔"],
      books: ["bounce", ["📖", "📚", "📕"], "rain", "20 books DONE! 📚"],
      framed_picture: ["bounce", ["🎨", "#f472b6", "#38bdf8", "#facc15"], "burst", "A masterpiece! 🖼️"],
      glasses: ["bounce", ["👓", "✨", "#93c5fd"], "rise", "Crystal-clear vision! 👓"],
      shopping_bags: ["bounce", ["🛍️", "💳", "💸"], "rain", "10 paying customers! 🛍️"],
      light_bulb: ["glow", ["💡", "✨", "#fde047"], "rise", "PATENTED! 💡"],
      house: ["glow", ["🔑", "🏡", "✨"], "rise", "Home sweet home! 🏡"],
      glowing_star: ["spin", ["⭐", "🌟", "✨"], "burst", "Work superstar! ⭐"],
      mobile_phone: ["selfie", ["📸", "✨", "#ffffff"], "burst", "Pitch: NAILED 📱"],
      castle: ["rocket", ["🎆", "🎇", "✨"], "burst", "Hello, Scotland! 🏰"],
      fire: ["dance", ["🔥", "🔥", "✨"], "rise", "500K VIEWS! 🔥"],
      scroll: ["twirl", ["✍️", "📜", "✨"], "rise", "The novel is DONE! 📜"]
    };
    function sigOf(it) { return SIG[it.model] || ["bounce", ["✨", "🎉"], "rise", "I DID IT! 🎉"]; }
    function ease(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }
    var PROUD = ["Done & dusted 😎", "Officially iconic 👑", "Told you we'd do it ✨", "Golden era 🌟", "Still glowing ✨",
                 "Checked off ✓", "Look at me shine 💛", "Victory lap? Victory LIFE 🏆", "Proud of you, Sneha 💙", "Who's next? 👀"];
    var CONGRATS = ["Congrats!! 🎉", "YESSS! 🙌", "Go go go! 🥳", "So proud! 💛", "Bestie did it! 👏", "Woohoo! ✨", "That's my line-mate! 🤩"];
    var WALK_X = 1.1, WALK_Y = 0.22, WALK_SPEED = 0.95;     // em, em, em per second
    var MAX_TALKERS = 3;
    var HELLO = ["Hi Sneha! 👋", "Hello! 💙", "Aloha! 🌺", "Hey there! ✨", "Hiii! 🫧", "You got this! 💪"];
    var CHEER = ["Yay! 🎉", "Let's gooo! 🚀", "Pick me! 🙌", "Woohoo! ✨", "Ooh, me? 🥹"];
    // per-goal lines from bingo-say.js, dealt from a shuffled deck so nothing repeats until the deck runs out
    function nextLine(it) {
      if (!it.deck || !it.deck.length) {
        var bank = (window.BINGO_SAY && window.BINGO_SAY[it.model]) || HELLO;
        it.deck = bank.slice();
        for (var i = it.deck.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), tmp = it.deck[i]; it.deck[i] = it.deck[j]; it.deck[j] = tmp; }
      }
      return it.deck.pop();
    }
    function hintOf(it) {                                   // "Just 1 more for 🎈 Hot-air balloon ride!" (set by the page)
      try { var h = JSON.parse((it.btn && it.btn.dataset.hint) || "[]"); return h.length ? h[Math.floor(Math.random() * h.length)] : null; }
      catch (e) { return null; }
    }
    // pops a speech bubble; talkers = how many are already chatting (-1 = always allowed)
    function say(it, t, talkers, pool) {
      if (!it.say || (talkers >= 0 && talkers >= MAX_TALKERS)) return;
      var line, hint = (!pool || pool === PROUD) && Math.random() < (pool ? 0.4 : 0.3) ? hintOf(it) : null;
      if (hint) line = hint;
      else if (pool) line = pool[Math.floor(Math.random() * pool.length)];
      else if (Math.random() < 0.12) line = HELLO[Math.floor(Math.random() * HELLO.length)];
      else line = nextLine(it);
      it.say.textContent = line;
      it.sayUntil = t + 2600 + line.length * 45;
    }
    var NO_ARMS = { robot: 1, handshake: 1 };
    function frame(t) {
      items = items.filter(function (it) { if (document.contains(it.holder)) return true; dispose(it); return false; });
      if (!items.length) { running = false; return; }
      requestAnimationFrame(frame);
      if (t - last < 30) return;                           // ~30fps is plenty
      var dt = Math.min((t - last) / 1000, 0.1); last = t;
      var sec = t / 1000;
      var talkers = 0;
      for (var j = 0; j < items.length; j++) if (items[j].sayUntil > t) talkers++;
      for (var i = 0; i < items.length; i++) {
        var it = items[i], c = it.c;
        var r = it.holder.getBoundingClientRect();
        if (!r.width || r.bottom < -80 || r.top > innerHeight + 80 || r.right < -80 || r.left > innerWidth + 80) continue;
        if (it.kind === "chest") { chestFrame(it, t); continue; }
        var done = it.btn && it.btn.classList.contains("is-done");
        var active = it.btn && it.btn.classList.contains("is-active");
        var lt = sec + it.phase;
        it.hover += (((active ? 1 : it.hoverTarget) || 0) - it.hover) * 0.2;
        it.sleep *= 0.9;
        var awake = 1 - it.sleep;

        // ---- finished? victory flip first, then golden form with crown + shades ----
        if (!done) { it.victory = null; it.goldOn = it.crownOn = it.shadesOn = false; if (it.act && it.act.forced) it.act = null; }
        else if (!it.victory) it.goldOn = it.crownOn = it.shadesOn = true;
        var vic = it.victory ? (t - it.victory.t0) / VICTORY : 2;
        if (it.victory && vic >= 1) {
          it.victory = null; it.goldOn = it.crownOn = it.shadesOn = true;
          it.act = { type: sigOf(it)[0], t0: t, forced: true, sig: true, win: true };
          it.nextShow = t + 20000 + Math.random() * 20000;
        }
        var victorious = vic < 1;

        // a neighbour in the same line just finished: turn to it and cheer
        var ch = it.cheer && t >= it.cheer.t0 ? (t - it.cheer.t0) / CHEER_DUR : -1;
        if (ch > 1) { it.cheer = null; ch = -1; }
        var cheering = ch >= 0;
        if (cheering && !it.cheer.said) { it.cheer.said = true; if (it.cheer.talk) say(it, t, -1, CONGRATS); }

        // excited triple-hop when clicked
        var ex = it.exciteT >= 0 ? (t - it.exciteT) / EXCITE : 2;
        if (ex > 1) it.exciteT = -1;
        var exciting = ex <= 1 && !victorious;

        // ---- what is it up to? walk somewhere, or bust out a move (on its own random cycle) ----
        var px0 = it.wx, py0 = it.wy;
        var free = !done && !reduced && awake > 0.9 && !exciting && !active && !cheering && !victorious;
        var keep = it.act && it.act.forced && !victorious && !cheering && !exciting;
        if (!free) { it.goal = null; if (!keep) it.act = null; }
        if (done || reduced) { it.wx *= 0.95; it.wy *= 0.95; }
        else if (free) {
          if (!it.goal && !it.act && t > it.pauseUntil) {
            var r0 = Math.random();
            if (r0 < 0.5) {
              var gx, gy, tries = 0;
              do { gx = (Math.random() * 2 - 1) * WALK_X; gy = (Math.random() * 2 - 1) * WALK_Y; }
              while (Math.abs(gx - it.wx) < 0.6 && ++tries < 8);
              it.goal = [gx, gy];
            } else if (r0 < 0.93) it.act = { type: r0 < 0.66 ? "dance" : r0 < 0.77 ? "break" : r0 < 0.86 ? "jacks" : "twirl", t0: t };
            else it.act = { type: sigOf(it)[0], t0: t, sig: true };   // sometimes a sneak peek of its signature move
          }
          if (it.goal) {
            var dx = it.goal[0] - it.wx, dy = it.goal[1] - it.wy, d = Math.hypot(dx, dy);
            var stride = Math.min(d, WALK_SPEED * dt * (0.55 + 0.45 * Math.min(d / 0.2, 1)));
            if (d < 0.01) { it.goal = null; it.pauseUntil = t + 300 + Math.random() * 1400; }
            else { it.wx += dx / d * stride; it.wy += dy / d * stride; }
          }
        }
        // golden ones show off their signature move every 20-40s
        if (done && !victorious && !it.act && !cheering && !exciting && !active && t > (it.nextShow || 0)) {
          if (it.nextShow) it.act = { type: sigOf(it)[0], t0: t, forced: true, sig: true };
          it.nextShow = t + 20000 + Math.random() * 20000;
        }
        var vx = (it.wx - px0) / Math.max(dt, 0.001), vy = (it.wy - py0) / Math.max(dt, 0.001);
        var vel = Math.hypot(vx, vy);
        var speed = Math.min(vel / WALK_SPEED, 1);

        // chatter on its own random cycle
        if (done && !victorious && !cheering && it.sayUntil < t && Math.random() < dt * 0.03) say(it, t, talkers, PROUD);
        if (exciting && it.exciteT > 0 && !it.saidExcited) { it.saidExcited = true; say(it, t, -1, CHEER); }
        if (!exciting) it.saidExcited = false;
        if (!it.nextTalk) it.nextTalk = t + 1500 + Math.random() * 9000;
        if (!done && !exciting && !cheering && t > it.nextTalk) {
          if (talkers < MAX_TALKERS) { say(it, t, talkers); talkers++; }
          it.nextTalk = t + 6000 + Math.random() * 12000;
        }

        // ---- choreography: each move = a pose (hop in em, squash, body angles, limb angles) ----
        var hop = 0, squash = 0, spin = 0, flip = 0, sway = 0, tilt = 0, yaw = null, happy = 0, glow = 0, offX = 0, offY = 0;
        var armZ = null, armX = [0, 0], legX = [0, 0], legZ = [0, 0];
        var walking = speed > 0.05;
        if (walking) {                                     // bouncy cartoon walk: up on every step
          it.walkPh = (it.walkPh || 0) + dt * 11 * Math.max(speed, 0.5);
          var s1 = Math.sin(it.walkPh), bounce = Math.abs(s1);
          hop = bounce * 0.15 * speed; squash = (0.45 - bounce) * 0.16 * speed;
          sway = s1 * 0.17 * speed;
          legX = [s1 * 0.85 * speed, -s1 * 0.85 * speed];
          armX = [-s1 * 1.0 * speed, s1 * 1.0 * speed];
        }
        if (done && !it.act && !victorious) {              // golden idle: a little groove, all smiles
          var gb = lt * 2.6;
          sway = Math.sin(gb) * 0.1; hop = Math.max(0, Math.sin(gb * 2)) * 0.05; happy = 1;
          armZ = [-(0.45 + Math.max(0, Math.sin(gb)) * 0.5), 0.45 + Math.max(0, -Math.sin(gb)) * 0.5];
          legX = [Math.sin(gb) * 0.18, -Math.sin(gb) * 0.18];
        }
        if (it.act) {
          var type = it.act.type, el = t - it.act.t0, p = el / ACT_DUR[type], q;
          happy = 1;
          if (p >= 1) {
            it.act = null; it.pauseUntil = t + 400 + Math.random() * 1600; happy = done ? 1 : 0;
            it.look = Math.atan2(Math.sin(it.look), Math.cos(it.look));
          }
          else if (type === "dance") {                    // bop to the beat, disco arms, side steps
            var b = el / 1000 * 2.2 * Math.PI * 2;
            hop = Math.max(0, Math.sin(b)) * 0.22; squash = -Math.sin(b) * 0.12;
            sway = Math.sin(b / 2) * 0.32; yaw = Math.sin(b / 4) * 0.75;
            armZ = [-(1.4 + Math.sin(b / 2) * 1.2), 1.4 - Math.sin(b / 2) * 1.2];
            legX = [Math.sin(b / 2) * 0.55, -Math.sin(b / 2) * 0.55]; legZ = [-0.15, 0.15];
          } else if (type === "break") {                  // crouch → flip → head spin → flip back → freeze
            if (p < 0.14) { var q0 = p / 0.14; squash = Math.sin(q0 * Math.PI) * 0.3; armX = [-1.1, -1.1]; }
            else if (p < 0.28) { var q1 = (p - 0.14) / 0.14; flip = q1 * Math.PI; hop = Math.sin(q1 * Math.PI) * 0.6; armZ = [-1.7, 1.7]; legZ = [-0.3, 0.3]; }
            else if (p < 0.74) {
              var q2b = (p - 0.28) / 0.46; flip = Math.PI; spin = (q2b * q2b * (3 - 2 * q2b)) * Math.PI * 2 * 4;
              armZ = [-1.5, 1.5]; legZ = [-0.75, 0.75]; legX = [Math.sin(el / 60) * 0.5, -Math.sin(el / 60) * 0.5];
            }
            else if (p < 0.88) { var q3 = (p - 0.74) / 0.14; flip = Math.PI + q3 * Math.PI; hop = Math.sin(q3 * Math.PI) * 0.75; armZ = [-2.5, 2.5]; legZ = [-0.3, 0.3]; }
            else { var q4 = (p - 0.88) / 0.12; squash = Math.sin(q4 * Math.PI) * 0.22; armZ = [-0.5, 2.8]; sway = 0.2; legZ = [-0.35, 0.05]; }
          } else if (type === "jacks") {                  // 4 jumping jacks
            var jf = (p * 4) % 1, ja = Math.sin(jf * Math.PI);
            hop = ja * 0.36; squash = jf < 0.12 || jf > 0.9 ? 0.14 : -ja * 0.1;
            armZ = [-(0.3 + ja * 2.6), 0.3 + ja * 2.6]; legZ = [-ja * 0.55, ja * 0.55];
          } else if (type === "twirl") {                  // ballerina double spin on one foot
            var e2 = ease(p);
            spin = e2 * Math.PI * 4; hop = Math.sin(p * Math.PI) * 0.3;
            armZ = [-2.6, 2.6]; legX = [0, -Math.sin(p * Math.PI) * 1.3];
          } else if (type === "loop") {                   // airplane: a full loop-the-loop in the sky
            var la = ease(p) * Math.PI * 2;
            offX = Math.sin(la) * 1.1; hop = (1 - Math.cos(la)) * 0.95; flip = la; yaw = 0.25;
            armZ = [-2.2, 2.2]; legZ = [-0.4, 0.4];
          } else if (type === "lap") {                    // runs a lap around its pad
            var ra = ease(p) * Math.PI * 2, rp = el / 1000 * Math.PI * 2 * 3.6, rs = Math.sin(rp);
            offX = Math.sin(ra) * 1.5; offY = -(1 - Math.cos(ra)) * 0.35; yaw = Math.PI / 2 + ra;
            hop = Math.abs(rs) * 0.16; squash = (0.45 - Math.abs(rs)) * 0.12;
            legX = [rs * 1.1, -rs * 1.1]; armX = [-rs * 1.3, rs * 1.3]; armZ = [-0.5, 0.5];
          } else if (type === "rocket") {                 // crouch, blast off spinning, land
            if (p < 0.16) { q = p / 0.16; squash = Math.sin(q * Math.PI / 2) * 0.35; armX = [-1, -1]; }
            else if (p < 0.8) { q = (p - 0.16) / 0.64; hop = Math.sin(q * Math.PI) * 2.4; spin = ease(q) * Math.PI * 4; armZ = [-2.9, 2.9]; legZ = [-0.1, 0.1]; squash = -0.15 * Math.sin(q * Math.PI); }
            else { q = (p - 0.8) / 0.2; squash = Math.sin(q * Math.PI) * 0.3; armZ = [-2.2, 2.2]; }
          } else if (type === "handstand") {              // calisthenics: flip into a handstand, hold, flip back
            if (p < 0.2) { q = ease(p / 0.2); flip = q * Math.PI; hop = Math.sin(q * Math.PI) * 0.45; armZ = [-2.6, 2.6]; }
            else if (p < 0.8) { flip = Math.PI; armZ = [-2.75, 2.75]; legZ = [-0.85, 0.85]; sway = Math.sin(el / 260) * 0.07; }
            else { q = ease((p - 0.8) / 0.2); flip = Math.PI + q * Math.PI; hop = Math.sin(q * Math.PI) * 0.45; armZ = [-2.4, 2.4]; }
          } else if (type === "flipflop") {               // hourglass: turns itself over, twice
            var half = p < 0.5 ? 0 : 1, qq = Math.min((p - half * 0.5) / 0.32, 1);
            flip = (half + ease(qq)) * Math.PI; hop = Math.sin(qq * Math.PI) * 0.4; armZ = [-1.8, 1.8];
          } else if (type === "robot") {                  // jerky robot dance
            var stp = Math.floor(el / 260);
            yaw = [0, 0.8, 0, -0.8][stp % 4]; hop = stp % 2 ? 0.16 : 0; squash = stp % 2 ? -0.06 : 0.08;
            legX = stp % 2 ? [0.5, -0.2] : [-0.2, 0.5]; tilt = stp % 4 === 2 ? 0.15 : 0;
          } else if (type === "pirouette") {              // ballet: triple pirouette, then drops into a split
            if (p < 0.72) { q = ease(p / 0.72); spin = q * Math.PI * 6; hop = Math.sin(q * Math.PI) * 0.35; armZ = [-2.8, 2.8]; legX = [0, -1.3]; }
            else { q = Math.min((p - 0.72) / 0.1, 1); legZ = [-1.35 * q, 1.35 * q]; squash = 0.28 * q; armZ = [-2.2, 2.2]; }
          } else if (type === "wobble") {                 // balance: tips side to side
            var wb = el / 1000 * Math.PI * 2 * 1.6;
            sway = Math.sin(wb) * 0.45; hop = Math.abs(Math.sin(wb)) * 0.1;
            armZ = [-(1.2 + Math.sin(wb) * 0.9), 1.2 - Math.sin(wb) * 0.9]; legZ = [-0.2, 0.2];
          } else if (type === "bow") {                    // a gracious double bow
            var bw = (p * 2) % 1, bs = Math.sin(bw * Math.PI);
            tilt = bs * 0.6; armX = [bs * 0.9, -bs * 0.4]; armZ = [-0.2, 0.3 + bs * 0.6];
          } else if (type === "bounce") {                 // four big happy bounces
            var bf = (p * 4) % 1, bh = Math.sin(bf * Math.PI);
            hop = bh * 0.55; squash = bf < 0.12 || bf > 0.9 ? 0.16 : -bh * 0.12;
            armZ = [-(1.2 + bh * 1.6), 1.2 + bh * 1.6]; legZ = [-bh * 0.3, bh * 0.3]; spin = Math.floor(p * 4) === 3 ? ease(bf) * Math.PI * 2 : 0;
          } else if (type === "glow") {                   // lights up, pulse by pulse
            glow = Math.pow(Math.sin(p * Math.PI * 3), 2); hop = glow * 0.18; squash = -glow * 0.08;
            armZ = [-(1 + glow * 1.8), 1 + glow * 1.8]; sway = Math.sin(el / 300) * 0.08;
          } else if (type === "spin") {                   // superstar spin
            spin = ease(p) * Math.PI * 6; hop = Math.sin(p * Math.PI) * 0.7; glow = Math.sin(p * Math.PI);
            armZ = [-2.7, 2.7]; legZ = [-0.3, 0.3];
          } else if (type === "selfie") {                 // phone: strike a pose, flash, pose again
            var pose = Math.floor(p * 3);
            yaw = [0.35, -0.35, 0][pose]; sway = [0.15, -0.15, 0][pose]; tilt = -0.08;
            armZ = pose === 2 ? [-2.6, 2.6] : [-0.6, 2.7]; hop = Math.max(0, Math.sin(p * 3 * Math.PI)) * 0.1;
            if (it.act.win && it.act.flash !== pose && (p * 3) % 1 > 0.4) { it.act.flash = pose; fx(it, "ring", ["#ffffff"], 1, it.wx, it.wy - 1); }
          }
          if (it.act && it.act.win) sigFx(it, t, p, it.wx + offX, it.wy + offY - hop - 1);
        }
        if (cheering) {                                    // neighbour cheer: two hops, facing the winner
          var hh = Math.sin(((ch * 2) % 1) * Math.PI);
          hop = hh * 0.42; squash = -hh * 0.1; yaw = it.cheer.dir * 0.8; sway = 0; happy = 1;
          armZ = [-(1.8 + hh * 0.9), 1.8 + hh * 0.9]; legZ = [-hh * 0.3, hh * 0.3];
        }
        if (exciting) {                                    // the click celebration: triple hop + spin
          var k = ex * 3, n = Math.floor(k), f = k - n, H = [0.75, 1.0, 0.6][Math.min(n, 2)];
          if (f < 0.15) { squash = Math.sin(f / 0.15 * Math.PI) * 0.2; hop = 0; }
          else { var q5 = (f - 0.15) / 0.85; hop = Math.sin(q5 * Math.PI) * H; squash = -Math.sin(q5 * Math.PI) * 0.18; }
          spin = n === 1 ? (f < 0.15 ? 0 : (f - 0.15) / 0.85) * Math.PI * 2 : 0;
          legZ = [-Math.min(hop, 1) * 0.5, Math.min(hop, 1) * 0.5]; happy = 1;
        }
        if (victorious) {                                  // I DID IT: crouch, huge backflip, land golden, fist pumps, shades
          var v = vic; happy = 1; yaw = 0;
          if (!it.victory.said) { it.victory.said = true; say(it, t, -1, [sigOf(it)[3]]); }
          if (v < 0.12) { q = v / 0.12; squash = Math.sin(q * Math.PI / 2) * 0.34; armX = [-1.2, -1.2]; armZ = [-0.4, 0.4]; legZ = [-0.2, 0.2]; }
          else if (v < 0.44) {
            q = (v - 0.12) / 0.32; hop = Math.sin(q * Math.PI) * 1.6; squash = -Math.sin(q * Math.PI) * 0.15;
            flip = -ease(Math.max(0, (q - 0.1) / 0.85)) * Math.PI * 2; armZ = [-2.7, 2.7]; legZ = [-0.4, 0.4];
          }
          else if (v < 0.52) { q = (v - 0.44) / 0.08; squash = Math.sin(q * Math.PI) * 0.32; armZ = [-1.3, 1.3]; legZ = [-0.3, 0.3]; }
          else if (v < 0.82) {
            q = (v - 0.52) / 0.3; var pump = Math.sin(q * Math.PI * 6);
            hop = Math.max(0, pump) * 0.2; sway = pump * 0.1;
            armZ = [-(1.5 + Math.max(0, pump) * 1.4), 1.5 + Math.max(0, -pump) * 1.4];
          }
          else { q = (v - 0.82) / 0.18; armZ = [-2.5, 2.5]; hop = Math.sin(q * Math.PI) * 0.14; tilt = -0.1; }
          if (v >= 0.44 && !it.victory.landed) {
            it.victory.landed = true; it.goldOn = it.crownOn = true;
            fx(it, "ring", ["#fcd34d"], 1, 0, -0.9);
            fx(it, "confetti", [catColor(it), catColor(it), "#fcd34d", "#ffffff", "#f472b6", "#22d3ee", "#a3e635"], 34, 0, -1);
          }
          if (v >= 0.8) it.shadesOn = true;
        }

        // DOM: move + hop the whole character; its contact shadow shrinks as it leaves the ground
        var X = it.wx + offX, Y = it.wy + offY, depth = 1 + Y * 0.35;
        if (it.float) it.float.style.transform = "translate(" + X.toFixed(3) + "em," + (Y - hop).toFixed(3) + "em) scale(" + depth.toFixed(3) + ")";
        if (it.foot) it.foot.style.transform = "translate(" + X.toFixed(3) + "em," + Y.toFixed(3) + "em) scale(" + (depth * (1 - Math.min(hop, 1) * 0.5)).toFixed(3) + ")";

        // gold & trophies
        it.gold = (it.gold || 0) + ((it.goldOn ? 1 : 0) - (it.gold || 0)) * 0.1;
        it.glowV = (it.glowV || 0) + (glow - (it.glowV || 0)) * 0.25;
        tint(c, it.gold, it.glowV + (it.gold > 0.5 ? (Math.sin(lt * 2) * 0.5 + 0.5) * 0.15 : 0));
        var cr = spring(it, "cr", it.crownOn), shd = spring(it, "sh", it.shadesOn);
        c.crown.visible = cr > 0.02; c.crown.scale.setScalar(Math.max(cr, 0.001));
        c.crown.rotation.y = Math.sin(lt * 1.5) * 0.2;
        c.shades.visible = shd > 0.02; c.shades.position.y = (1 - Math.min(shd, 1)) * 0.8; c.shades.scale.setScalar(Math.max(Math.min(shd, 1.2), 0.001));

        // body
        var breathe = Math.sin(lt * 2.2) * 0.025;
        var sy = 1 + breathe - squash, sxz = 1 - breathe * 0.5 + squash * 0.5;
        c.rig.scale.set(sxz, sy, sxz);
        var lookAround = Math.sin(lt * 0.5) * 0.5 + Math.sin(lt * 1.3) * 0.15;
        var face = (vel ? vx / vel : 0) * 1.0 * speed;
        var target = yaw !== null ? yaw : exciting ? 0 : (walking && speed > 0.25 ? face : (it.hover > 0.3 || done ? 0 : lookAround * awake));
        it.look += (target - it.look) * 0.15;
        var phi = it.look + spin;
        c.rig.rotation.set(0.06 - it.hover * 0.04 + tilt, phi, sway + flip + (exciting ? Math.sin(ex * Math.PI * 6) * 0.06 : 0));
        // flips turn around the middle of the body (not the feet), so it stays in frame
        var hc = c.hc, sf = Math.sin(flip);
        c.rig.position.set(hc * sf * Math.cos(phi), BASE_Y + hc * (1 - Math.cos(flip)), -hc * sf * Math.sin(phi));

        // arms: pump while walking, wave on hover, choreography poses, up when excited
        c.arms.forEach(function (a, i2) {
          var sd = i2 ? 1 : -1, z;
          if (exciting) z = sd * (2.2 + Math.sin(ex * Math.PI * 12) * 0.35);
          else if (armZ) z = armZ[i2];
          else if (it.hover > 0.3 && sd > 0 && !walking) z = 2.0 + Math.sin(lt * 10) * 0.45;
          else z = sd * 0.2;
          a.rotation.z += (z - a.rotation.z) * 0.4;
          a.rotation.x += (armX[i2] - a.rotation.x) * 0.5;
        });
        c.legs.forEach(function (l, i2) {
          l.rotation.x += (legX[i2] - l.rotation.x) * 0.6;
          l.rotation.z += (legZ[i2] - l.rotation.z) * 0.45;
        });
        // eyes: blink, squint happily when excited or showing off
        if (t > it.nextBlink) { it.blinkT = t; it.nextBlink = t + 1800 + Math.random() * 3200; }
        var blink = it.blinkT >= 0 && t - it.blinkT < 140 ? 0.1 : 1;
        var squint = exciting || cheering || (happy && flip === 0 && it.act && (it.act.type === "dance" || it.act.sig));
        var eyeY = Math.min(blink, squint ? 0.35 : 1);
        c.eyes.forEach(function (e) { e.scale.y += (eyeY - e.scale.y) * 0.5; });
        var talking = it.sayUntil > t;
        if (it.say) it.say.classList.toggle("is-on", talking);
        if (it.btn) it.btn.classList.toggle("is-talking", talking);
        var m = exciting || happy || victorious ? 1.5 : 1 + it.hover * 0.25;
        var chat = talking ? 1 + Math.abs(Math.sin(lt * 13)) * 0.9 : 1;   // mouth moves while it talks
        c.mouth.scale.set(m, m * (exciting || victorious ? 1.4 : chat), 1);

        draw(it);
      }
    }
    // particles that go with each signature move
    function sigFx(it, t, p, x, y) {
      var s = sigOf(it), mode = s[2], list = s[1];
      if (mode === "burst") {
        if (!it.act.burst && p > 0.35) { it.act.burst = true; fx(it, "burst", list, 18, x, y); }
        return;
      }
      if (t < (it.act.fxT || 0)) return;
      it.act.fxT = t + (mode === "trail" ? 90 : 160);
      fx(it, mode, list, mode === "trail" ? 1 : 2, mode === "rain" ? 0 : x, mode === "rain" ? -3.2 : y);
    }
    function ensureLoop() { if (!running && items.length) { running = true; requestAnimationFrame(frame); } }

    function rescan() {
      items.forEach(dispose); items = [];
      var holders = document.querySelectorAll(".isle-obj [data-model]");
      holders.forEach(function (h) { items.push(makeItem(h)); });
      document.querySelectorAll(".isle-chest [data-chest]").forEach(function (h) { items.push(makeChest(h, false)); });
      document.querySelectorAll(".isle").forEach(function (s) { s.classList.add("has3d"); });
      ensureLoop();
    }

    // play(i, "dance" | "break" | "jacks" | "twirl") — handy for testing a move on one character
    function play(i, type) { var it = items[i]; if (it && ACT_DUR[type]) { it.goal = null; it.act = { type: type, t0: performance.now(), sig: type === sigOf(it)[0] }; } }
    // add(holder): a big one-off chest (the reward reveal overlay)
    function add(holder) { var it = makeChest(holder, true); items.push(it); ensureLoop(); return it; }
    return { rescan: rescan, play: play, add: add };
  }
})();
