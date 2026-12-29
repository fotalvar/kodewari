// Pantallas limpias para la home: recorta el móvil central de cada preview.
//   node mockups/screens.mjs   → public/<app>-screen.webp
import { join, resolve } from "node:path";
import sharp from "sharp";

const pub = resolve(import.meta.dirname, "../public");
// Sobre 900 px: x, y, ancho, alto (como en render.mjs, salvo duo, que allí corta el borde derecho).
const crops = {
	duo: [270, 73, 360, 768],
	orion: [293, 98, 314, 702],
	linx: [294, 98, 312, 702],
	buks: [293, 98, 314, 702],
	gou: [293, 98, 314, 702],
};

for (const [app, crop] of Object.entries(crops)) {
	const [left, top, width, height] = crop.map((n) => Math.round((n * 2048) / 900));
	await sharp(join(pub, `${app}-preview.webp`))
		.extract({ left, top, width, height })
		.resize(720, 1610, { fit: "fill" })
		.webp({ quality: 86 })
		.toFile(join(pub, `${app}-screen.webp`));
}
