// Mockups de la home: una escena por app, con el arte real de cada proyecto
// hermano (../wullet, ../Orion, ../linx, ../buks, ../Goü). No entra en el build.
//   node mockups/render.mjs [duo|orion|linx|buks|gou]   → public/<app>-mockup.webp
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const home = resolve(import.meta.dirname, "..");
const repos = resolve(home, "..");
const read = (p) => readFileSync(join(repos, p), "utf8");
const url = (p) => pathToFileURL(join(repos, p)).href;
const svgUrl = (p) => `data:image/svg+xml,${encodeURIComponent(read(p))}`;
const tmp = mkdtempSync(join(tmpdir(), "mockups-"));

// Las previews de las landings llevan el móvil central de frente: se recorta
// de ahí la pantalla. Coordenadas sobre 900 px: x, y, ancho, alto.
async function screen(app, [x, y, w, h]) {
	const k = 2048 / 900;
	const out = join(tmp, `${app}-screen.png`);
	await sharp(join(home, `public/${app}-preview.webp`))
		.extract({ left: Math.round(x * k), top: Math.round(y * k), width: Math.round(w * k), height: Math.round(h * k) })
		.png()
		.toFile(out);
	return pathToFileURL(out).href;
}

const FONTS =
	"https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;700&family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Geist:wght@400;500;600&family=Instrument+Serif&family=JetBrains+Mono:wght@500&family=Overpass:wght@800&family=Plus+Jakarta+Sans:wght@500;600;800&family=Space+Grotesk:wght@700&display=block";

const scenes = {
	// Estudio verde neón: todo tumbado en isométrico, sombras duras, negro puro.
	async duo() {
		const row = (a, b) => `<p><span>${a}</span><b>${b}</b></p>`;
		return `<style>
		body{background:#d4f34a;font-family:"Plus Jakarta Sans"}
		.disc{position:absolute;width:640px;height:640px;border-radius:50%;background:#c3e52f;left:80px;top:80px}
		.iso{position:absolute;inset:0;transform-style:preserve-3d;transform:translateY(20px) scale(.82) rotateX(48deg) rotateZ(-32deg)}
		.phone{position:absolute;left:292px;top:62px;width:300px;padding:10px;border-radius:50px;background:#0b0b0b;
			box-shadow:-3px 3px 0 #2c2c2c,-6px 6px 0 #242424,-9px 9px 0 #1c1c1c,-12px 12px 0 #141414,-15px 15px 0 #0c0c0c,-52px 58px 44px rgba(50,66,0,.42)}
		.phone img{display:block;width:100%;border-radius:41px}
		.tique{position:absolute;left:28px;top:210px;width:224px;padding:26px 22px 34px;background:#fff;color:#000;font-size:15px;
			box-shadow:-26px 30px 30px rgba(50,66,0,.3);
			clip-path:none;-webkit-mask:conic-gradient(from -45deg at bottom,#0000,#000 1deg 89deg,#0000 90deg) 50%/16px 100%}
		.tique h3{margin:0 0 14px;font-size:21px;font-weight:800;letter-spacing:-.03em}
		.tique p{display:flex;justify-content:space-between;margin:0;padding:7px 0;border-bottom:1.5px dashed #0002;font-weight:500}
		.tique b{font-weight:800}
		.split{display:flex;height:34px;margin-top:18px;border-radius:99px;overflow:hidden;font-weight:800;font-size:13px}
		.split i{display:grid;place-items:center;font-style:normal}
		.card{position:absolute;left:626px;top:392px;width:236px;height:148px;border-radius:18px;background:#0b0b0b;color:#d4f34a;
			box-shadow:-3px 3px 0 #333,-6px 6px 0 #222,-34px 40px 30px rgba(50,66,0,.34);padding:20px}
		.card::before{content:"";display:block;width:36px;height:27px;border-radius:7px;background:#d4f34a}
		.card b{position:absolute;left:20px;bottom:18px;font-size:16px;letter-spacing:.14em}
		.card::after{content:"";position:absolute;right:20px;bottom:18px;width:28px;height:28px;border-radius:50%;background:#d4f34a;box-shadow:-16px 0 0 #ffffffd9}
		.cash{position:absolute;filter:drop-shadow(-14px 26px 14px rgba(50,66,0,.32))}
		</style>
		<div class="disc"></div>
		<div class="iso">
			<div class="tique"><h3>Gastos comunes</h3>${row("Alquiler", "950 €")}${row("Súper", "312 €")}${row("Luz", "64 €")}
				<div class="split"><i style="width:58%;background:#d4f34a">Tú 58%</i><i style="width:42%;background:#000;color:#fff">42%</i></div></div>
			<div class="phone"><img src="${await screen("duo", [271, 73, 344, 768])}"></div>
			<div class="card"><b>•••• 2026</b></div>
		</div>
		<img class="cash" src="${url("wullet/public/3d-cash.png")}" style="width:270px;left:520px;top:52px;transform:rotate(8deg)">`;
	},

	// Noche berenjena: el móvil es el sol y los astros de la app lo orbitan.
	async orion() {
		globalThis.document = { createElement: () => ({ setAttribute() {} }) };
		const { planetArt } = await import(url("Orion/src/lib/ui/planetArt.ts"));
		const planet = (name, x, y, size, extra = "") =>
			`<div class="astro" style="left:${x - size / 2}px;top:${y - size / 2}px;width:${size}px;${extra}">${planetArt(name).innerHTML}</div>`;
		const signs = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"];
		// Rueda zodiacal: doce signos en círculo.
		const wheel = signs
			.map((s, i) => {
				const a = ((i * 30 - 75) * Math.PI) / 180;
				return `<image href="${svgUrl(`Orion/dist/svg icons/${s}.svg`)}" x="${400 + Math.cos(a) * 336 - 17}" y="${400 + Math.sin(a) * 336 - 17}" width="34" height="34" opacity=".8"/>`;
			})
			.join("");
		const ticks = Array.from({ length: 72 }, (_, i) => `<path d="M400 ${i % 6 ? 96 : 88}V104" transform="rotate(${i * 5} 400 400)"/>`).join("");
		// Estrellas con semilla fija: el render sale igual cada vez.
		let seed = 7;
		const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
		const stars = Array.from({ length: 130 }, () => `<circle cx="${rnd() * 800}" cy="${rnd() * 800}" r="${0.5 + rnd() * 1.3}" opacity="${0.25 + rnd() * 0.7}"/>`).join("");
		const ring = (front) =>
			[[372, 96], [300, 70]]
				.map(([rx, ry]) => `<path d="M${400 - rx} 452A${rx} ${ry} 0 0 ${front ? 0 : 1} ${400 + rx} 452" stroke="#F7D37B" stroke-width="1.6" opacity="${front ? 0.95 : 0.45}"/>`)
				.join("");
		const layer = (body, fill = "none") => `<svg class="full" viewBox="0 0 800 800" fill="${fill}">${body}</svg>`;
		return `<style>
		body{background:radial-gradient(circle at 50% 46%,#8E2A55 0,#5b2160 24%,#2b1440 48%,#120A18 76%)}
		.full{position:absolute;inset:0}
		.tilt{position:absolute;inset:0;transform:rotate(-14deg)}
		.phone{position:absolute;left:283px;top:104px;width:234px;padding:7px;border-radius:42px;background:linear-gradient(120deg,#6b4a7c,#2a1a35 40%,#1a0f22);
			box-shadow:0 0 0 1px #ffffff26,0 0 90px 10px #CF386D73,0 40px 70px #000a}
		.phone img{display:block;width:100%;border-radius:35px}
		.astro{position:absolute;filter:drop-shadow(0 12px 22px #0009)}
		.astro svg{display:block;width:100%;overflow:visible}
		</style>
		${layer(stars, "#F6EFE6")}
		${layer(`<g stroke="#F7D37B" stroke-width="1.2" opacity=".5"><circle cx="400" cy="400" r="368"/><circle cx="400" cy="400" r="304"/>${ticks}</g>${wheel}`)}
		<div class="tilt">${layer(ring(false))}${planet("Moon", 214, 397, 50)}</div>
		<div class="phone"><img src="${await screen("orion", [293, 98, 314, 702])}"></div>
		<div class="tilt">${layer(ring(true))}${planet("Saturn", 610, 520, 128)}${planet("Venus", 268, 541, 78)}${planet("Mars", 428, 547, 46)}</div>
		${planet("Neptune", 120, 220, 58)}${planet("Sun", 700, 236, 96, "filter:drop-shadow(0 0 40px #F2A56E99)")}`;
	},

	// Ilustración plana de juego de mesa: sin degradados ni brillos, cantos gruesos.
	async linx() {
		const tile = (t, x, y, r, bg) => `<span class="tile" style="left:${x}px;top:${y}px;rotate:${r}deg;--b:${bg}">${t}</span>`;
		const paw = (x, y, r, s = 1) =>
			`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse cx="0" cy="10" rx="17" ry="14"/><ellipse cx="-20" cy="-8" rx="7" ry="10"/><ellipse cx="-7" cy="-19" rx="7" ry="10"/><ellipse cx="8" cy="-19" rx="7" ry="10"/><ellipse cx="21" cy="-8" rx="7" ry="10"/></g>`;
		return `<style>
		${read("linx/src/linx/linx.css")}
		:root{--fur:#F4A03F;--fur-dark:#DD7F26;--fur-shade:#B9601C;--fur-deep:#9A4E19;--cream:#FFF0DA;--ink:#1F2937;--mouth:#5B2330;--tongue:#EE8C8C;
			--green:#22B07D;--gold:#F5B940;--spot:rgba(154,78,25,.55);--ear-in:#FFCFA3}
		*{animation:none!important;transition:none!important}
		body{background:#ffd25e;font-family:"Bricolage Grotesque";font-weight:800}
		.full{position:absolute;inset:0}
		.phone{position:absolute;left:246px;top:318px;width:308px;padding:13px;border-radius:52px;background:#1D7A57;box-shadow:0 14px 0 #13573E}
		.phone img{display:block;width:100%;border-radius:40px}
		.linx{position:absolute;left:222px;top:26px;width:356px;height:356px}
		.linx .shadow{display:none}
		.tile{position:absolute;padding:15px 24px 17px;border-radius:18px;font-size:31px;letter-spacing:-.025em;color:#22201C;background:var(--b);
			box-shadow:0 8px 0 color-mix(in srgb,var(--b) 72%,#5b2a00)}
		</style>
		<svg class="full" viewBox="0 0 800 800"><path d="M0 500Q200 400 400 470T800 420V800H0Z" fill="#ff9a4a"/>
			<g fill="#ffbe33">${paw(90, 90, -24, 1.3)}${paw(196, 40, 10)}${paw(690, 80, 20, 1.3)}${paw(604, 34, -8)}</g>
			<g fill="#f48732">${paw(120, 720, -14, 1.3)}${paw(700, 730, 18, 1.3)}</g></svg>
		<div class="linx" data-state="happy">
			<div style="display:contents">${read("linx/src/linx/defs.svg")}</div><svg viewBox="0 0 320 320">${read("linx/src/linx/body.svg")}</svg></div>
		<div class="phone"><img src="${await screen("linx", [294, 98, 312, 702])}"></div>
		${tile("encina", 44, 236, -9, "#7FD8AA")}${tile("huella", 78, 372, 6, "#FFFEFA")}${tile("ovillo", 32, 508, -5, "#9CCBFF")}
		${tile("lince", 622, 214, 8, "#FFFEFA")}${tile("rastro", 598, 352, -7, "#D3BDF3")}${tile("monte", 612, 490, 7, "#F7B9D0")}`;
	},

	// Bodegón editorial: una balda, lomos de color y el móvil como un libro más.
	async buks() {
		const mark = `<svg viewBox="0 0 28 30" fill="currentColor"><circle cx="9" cy="3" r="2.6"/><circle cx="19" cy="3" r="2.6"/><path d="M3 9q7-1 11 4 4-5 11-4v17q-7-1-11 3-4-4-11-3z"/></svg>`;
		const spine = (t, bg, ink, w, h, extra = "") =>
			`<div class="spine" style="background-color:${bg};color:${ink};width:${w}px;height:${h}px;${extra}"><b>${t}</b>${mark}</div>`;
		return `<style>
		body{background:linear-gradient(#ececf0 0 616px,#dcdce2 616px)}
		.arch{position:absolute;left:150px;top:64px;width:500px;height:552px;border-radius:250px 250px 0 0;background:#ffb79c}
		.row{position:absolute;left:0;right:0;bottom:184px;display:flex;align-items:flex-end;justify-content:center}
		.spine{position:relative;flex:none;border-radius:4px 4px 2px 2px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:22px 0 18px;
			background-image:linear-gradient(90deg,#0003,#fff3 14%,#fff0 32%,#0000 72%,#0003)}
		.spine b{writing-mode:vertical-rl;font:400 33px/1 "Instrument Serif";letter-spacing:-.01em;white-space:nowrap}
		.spine svg{width:24px;flex:none}
		.phone{flex:none;width:236px;margin:0 9px;padding:8px;border-radius:42px;background:#1b1b1c;box-shadow:0 0 0 1.5px #55555a,0 24px 44px -10px #0007;z-index:1}
		.phone img{display:block;width:100%;border-radius:34px}
		.balda{position:absolute;left:0;right:0;top:616px;height:30px;background:#2b2b2c}
		.balda::after{content:"";position:absolute;inset:30px 0 auto;height:46px;background:linear-gradient(#0003,#0000)}
		</style>
		<div class="arch"></div>
		<div class="row">
			${spine("Drácula", "#ff9ec4", "#141414", 62, 372, "transform:rotate(-7deg);transform-origin:100% 100%;margin-right:4px")}
			${spine("Frankenstein", "#5b2a86", "#fff", 56, 430)}
			${spine("La Regenta", "#f4b81c", "#141414", 74, 396)}
			${spine("Don Quijote de la Mancha", "#0d7c78", "#fff", 82, 462)}
			<div class="phone"><img src="${await screen("buks", [293, 98, 314, 702])}"></div>
			${spine("Moby Dick", "#123a8c", "#fff", 80, 448)}
			${spine("Emma", "#b9e23c", "#141414", 48, 360)}
			${spine("Orgullo y prejuicio", "#f0531c", "#141414", 66, 416)}
		</div>
		<div class="balda"></div>`;
	},
	// Plano del Eixample: manzanas con chaflán y las líneas de metro por sus calles.
	async gou() {
		const step = 116, m = 94, c = 24; // calle a calle, lado de la manzana y chaflán
		const block = `M${c} 0H${m - c}L${m} ${c}V${m - c}L${m - c} ${m}H${c}L0 ${m - c}V${c}Z`;
		const blocks = Array.from({ length: 144 }, (_, i) => `<path d="${block}" transform="translate(${(i % 12) * step + 11} ${Math.floor(i / 12) * step + 11})"/>`).join("");
		const line = (d, color) => `<path d="${d}" stroke="#fff" stroke-width="25"/><path d="${d}" stroke="${color}" stroke-width="17"/>`;
		const sign = (t, x, y, bg, ink = "#fff") => `<span class="sign" style="left:${x}px;top:${y}px;background:${bg};color:${ink}">${t}</span>`;
		return `<style>
		body{background:#1b4fd0;font-family:"Overpass";font-weight:800}
		.full{position:absolute;inset:0}
		.fade{position:absolute;inset:0 0 auto;height:210px;background:linear-gradient(#1b4fd0,#1b4fd000)}
		.phone{position:absolute;left:246px;top:96px;width:308px;padding:10px;border-radius:52px;background:#111113;box-shadow:0 0 0 2px #ffffff40,0 34px 60px #06143d99}
		.phone img{display:block;width:100%;border-radius:42px}
		.sign{position:absolute;translate:-50% -50%;min-width:76px;height:64px;padding:5px 15px 0;border:5px solid #fff;border-radius:18px;display:grid;place-items:center;font-size:33px;line-height:1;box-shadow:0 10px 20px #06143d66}
		</style>
		<svg class="full" viewBox="0 0 800 800"><g transform="translate(400 400) rotate(45) translate(-696 -696)">
			<g fill="#2b62e6">${blocks}</g>
			<g fill="none" stroke-linejoin="round">
				${line("M464 0V1392", "#37a239")}${line("M0 812H1392", "#e3242b")}${line("M928 0V580H1392", "#f5b800")}${line("M0 1044H696V1392", "#9b4a97")}
			</g></g></svg>
		<div class="fade"></div>
		<div class="phone"><img src="${await screen("gou", [293, 98, 314, 702])}"></div>
		${sign("L3", 118, 354, "#37a239", "#111")}${sign("L1", 684, 598, "#e3242b")}${sign("L4", 690, 290, "#f5b800", "#111")}${sign("L2", 112, 632, "#9b4a97")}`;
	},
};

for (const app of process.argv[2] ? [process.argv[2]] : Object.keys(scenes)) {
	const html = join(tmp, `${app}.html`);
	const shot = join(tmp, `${app}.png`);
	writeFileSync(
		html,
		`<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="${FONTS}"><style>*{box-sizing:border-box}body{margin:0;position:relative;width:800px;height:800px;overflow:hidden}</style>${await scenes[app]()}`,
	);
	execFileSync(CHROME, ["--headless=new", "--hide-scrollbars", "--force-device-scale-factor=2", "--window-size=800,800", "--virtual-time-budget=8000", `--screenshot=${shot}`, pathToFileURL(html).href], { stdio: "ignore" });
	await sharp(shot).webp({ quality: 84 }).toFile(join(home, `public/${app}-mockup.webp`));
	console.log(`public/${app}-mockup.webp`);
}
