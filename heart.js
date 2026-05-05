var c = document.getElementById('c');
var a = c.getContext('2d');

c.width = window.innerWidth;
c.height = window.innerHeight;

var e = [];
var h = [];
var O = c.width;
var Q = c.height;

var v = 32;
var M = Math;
var R = M.random;
var C = M.cos;
var S = M.sin;
var Y = 6.3;

// Build heart path
for (var i = 0; i < Y; i += 0.2) {
	h.push([
		O / 2 + 180 * M.pow(S(i), 3),
		Q / 2 - 12 * (15 * C(i) - 5 * C(2 * i) - 2 * C(3 * i) - C(4 * i))
	]);
}

var pathCount = h.length;

// Create trails
for (var i = 0; i < v; i++) {
	var x = R() * O;
	var y = R() * Q;

	var H = i / v * 80 + 280;
	var Sat = R() * 40 + 60;
	var B = R() * 60 + 20;

	var f = [];

	for (var k = 0; k < v; k++) {
		f[k] = {
			x: x,
			y: y,
			X: 0,
			Y: 0,
			R: (1 - k / v) + 1,
			S: R() + 1,
			q: ~~(R() * pathCount),
			D: i % 2 * 2 - 1,
			F: R() * 0.2 + 0.7,
			f: "hsla(" + ~~H + "," + ~~Sat + "%," + ~~B + "%,.1)"
		};
	}

	e[i] = f;
}

function render(particle) {
	a.fillStyle = particle.f;
	a.beginPath();
	a.arc(particle.x, particle.y, particle.R, 0, Math.PI * 2, true);
	a.fill();
}

function loop() {
	a.fillStyle = "rgba(0,0,0,.2)";
	a.fillRect(0, 0, O, Q);

	for (var i = 0; i < v; i++) {
		var f = e[i];
		var u = f[0];
		var q = h[u.q];

		if (!q) continue;

		var D = u.x - q[0];
		var E = u.y - q[1];
		var G = M.sqrt(D * D + E * E) || 1;

		if (G < 10) {
			if (R() > 0.95) {
				u.q = ~~(R() * pathCount);
			} else {
				if (R() > 0.99) u.D *= -1;
				u.q += u.D;
				u.q %= pathCount;
				if (u.q < 0) u.q += pathCount;
			}
		}

		u.X += (-D / G) * u.S;
		u.Y += (-E / G) * u.S;

		u.x += u.X;
		u.y += u.Y;

		render(u);

		u.X *= u.F;
		u.Y *= u.F;

		for (var k = 0; k < v - 1; k++) {
			var T = f[k];
			var N = f[k + 1];

			N.x -= (N.x - T.x) * 0.7;
			N.y -= (N.y - T.y) * 0.7;

			render(N);
		}
	}
}

(function doit() {
	requestAnimationFrame(doit);
	loop();
})();