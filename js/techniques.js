// TÉCNICAS (P13). Dibujos animados cortos del Modo Barra guiado, uno por técnica. Funciones puras que devuelven SVG.
// El movimiento está en styles.css (clases tec-*) y solo usa transform y opacity, sin filtros SVG, para no exigir al teléfono.
// Dibujos aprobados por Tomás el 2026-12-22: se cuela desde arriba, la piel se exprime en el borde de la copa y la
// cuchara recorre el borde del vaso mezclador.

// Trazo de contorno, igual al de las ilustraciones.
const LINE = 'fill="none" stroke="#3B332C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
const DEFS = '<defs><pattern id="tec-h1" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="7" height="7" fill="#EBC98F" fill-opacity=".25"/><path d="M0 0V7" stroke="#D9A45B" stroke-width="3" stroke-opacity=".5"/></pattern><pattern id="tec-h2" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width="5" height="5" fill="#C9CED1"/><path d="M0 0V5" stroke="#A9B0B5" stroke-width="2"/></pattern><pattern id="tec-h3" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><rect width="6" height="6" fill="#E3A24A"/><path d="M0 0V6" stroke="#CC8230" stroke-width="2.4"/></pattern><pattern id="tec-h4" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="5" height="5" fill="#F2CF45"/><path d="M0 0V5" stroke="#DDB12B" stroke-width="2"/></pattern><clipPath id="tec-cc"><path d="M187 126Q190 163 226 163Q262 163 265 126Z"/></clipPath></defs>';
const cube = (x, y, r) => '<g transform="translate('+x+' '+y+') rotate('+r+')"><rect x="-9" y="-9" width="18" height="18" rx="3" fill="#EAF3F6" fill-opacity=".92" stroke="#3B332C" stroke-width="1.8"/><path d="M-5 -3L-1 -6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>';
const MOTION_LINES = '<g ' + LINE + ' class="tec-raya"><path d="M92 62Q84 74 84 88M104 50Q98 56 95 62M228 148Q238 138 240 122M216 160Q224 156 228 150"/></g>';
const shaker = (inside) => MOTION_LINES + '<g class="tec-agita"><g transform="translate(160 100) rotate(40)"><path d="M-27 -2L-21 64Q0 72 21 64L27 -2Z" fill="url(#tec-h2)"/><path d="M-24 4L-17 -60Q0 -67 17 -60L24 4Z" fill="url(#tec-h2)"/><path d="M-19 -44Q0 -50 19 -44L22 50Q0 56 -22 50Z" fill="#F7F1E4"/><path d="M-21 14L-19 50Q0 56 19 50L21 14Q0 19 -21 14Z" fill="url(#tec-h3)"/>' + inside + '<g ' + LINE + '><path d="M-27 -2L-21 64Q0 72 21 64L27 -2"/><path d="M-24 -2L-17 -60Q0 -67 17 -60L24 -2"/><path d="M-27 -2Q0 5 27 -2"/></g></g></g>';
const COUPE = '<ellipse cx="226" cy="187" rx="34" ry="5" fill="#9C8F7E" fill-opacity=".35"/><g clip-path="url(#tec-cc)"><path d="M187 126Q190 163 226 163Q262 163 265 126Z" fill="#fff" fill-opacity=".45"/>@@</g><g ' + LINE + '><path d="M185 120Q188 164 226 164Q264 164 267 120"/><ellipse cx="226" cy="120" rx="41" ry="6"/><path d="M224 164V182M228 164V182M202 185Q226 178 250 185Q226 191 202 185Z"/><path d="M195 132Q199 148 210 154" stroke="#fff" stroke-width="3"/></g>';
const SPOON = '<g class="tec-borde"><path d="M160 10V146" stroke="#3B332C" stroke-width="6.4" stroke-linecap="round"/><path d="M160 10V146" stroke="#C9CED1" stroke-width="3" stroke-linecap="round"/><ellipse cx="160" cy="152" rx="7" ry="11" fill="#C9CED1" stroke="#3B332C" stroke-width="2"/></g>';

const ART = {
  "shake": {
    label: "La coctelera, inclinada, va y viene con el hielo adentro",
    art: shaker('<g class="tec-suelto">'+cube(-7,-20,12)+cube(8,2,-18)+cube(-6,24,30)+'</g>')
  },
  "dry-shake": {
    label: "La coctelera va y viene sin hielo y la espuma crece",
    art: shaker('<g class="tec-espuma"><path d="M-20 16Q-22 -22 -14 -34Q-6 -42 0 -35Q8 -43 15 -33Q22 -20 21 16Q0 21 -20 16Z" fill="#FBF7EA" stroke="#D8C9A2" stroke-width="1.6"/><g fill="none" stroke="#CDB988" stroke-width="1.5"><circle cx="-9" cy="-16" r="4"/><circle cx="6" cy="-24" r="3"/><circle cx="9" cy="-4" r="5"/><circle cx="-6" cy="4" r="3"/></g></g>')
  },
  "stir": {
    label: "La cuchara recorre el borde del vaso mezclador y el hielo gira con ella",
    art: '<ellipse cx="160" cy="184" rx="52" ry="6" fill="#9C8F7E" fill-opacity=".35"/><path d="M116 86L120 170Q160 180 200 170L204 86Q160 95 116 86Z" fill="url(#tec-h3)"/><g class="tec-atras">' + SPOON + '</g>'+[[106,0],[134,-.3],[106,-.6],[134,-.9],[106,-1.2],[134,-1.5]].map((c,i)=>'<g class="tec-hielo" style="animation-delay:'+c[1]+'s">'+cube(160,c[0],i*37%60-30)+'</g>').join('')+'<g class="tec-frente">' + SPOON + '</g><g ' + LINE + '><path d="M112 58L119 172Q160 183 201 172L208 58"/><ellipse cx="160" cy="58" rx="48" ry="7"/><path d="M208 56L217 52"/></g><g ' + LINE + '><circle cx="276" cy="48" r="28" fill="url(#tec-h3)"/><circle cx="276" cy="48" r="28"/><g class="tec-vuelta" style="transform-origin:276px 48px"><circle cx="298" cy="48" r="5" fill="#C9CED1"/></g></g>'
  },
  "strain": {
    label: "La coctelera, casi invertida sobre la copa, deja caer el trago desde arriba a través del colador",
    art: '<path class="tec-chorro" d="M160 78V150" fill="none" stroke="#D8913A" stroke-width="5" stroke-linecap="round"/><g transform="translate(-66 0)">'+COUPE.replace('@@','<rect class="tec-sube" x="180" y="129" width="92" height="40" fill="url(#tec-h3)"/>')+'</g><g transform="translate(169 44) rotate(155) scale(.8)"><path d="M-28 -34L-21 46Q0 54 21 46L28 -34Z" fill="url(#tec-h2)"/><g ' + LINE + '><path d="M-28 -34L-21 46Q0 54 21 46L28 -34"/><path d="M-28 -34Q-48 -36 -60 -28"/><ellipse cx="0" cy="-34" rx="28" ry="7" fill="#E4E7E8"/><path d="M-20 -35h.1M-10 -37h.1M0 -34h.1M10 -37h.1M20 -35h.1M-14 -32h.1M14 -32h.1" stroke-width="3.4"/></g></g>'
  },
  "peel": {
    label: "La piel se dobla junto al borde de la copa, con la cáscara hacia el trago, y el aceite cae sobre la superficie",
    art: '<g transform="translate(160 188) scale(1.3) translate(-226 -188)">'+COUPE.replace('@@','<rect x="180" y="129" width="92" height="40" fill="url(#tec-h3)"/>')+'</g><g fill="#F7D33C" stroke="#8A5A0C" stroke-width="1">'+[[193, 94, 3.2, -1.2], [190, 99, 2.6, -1.12], [196, 101, 3.2, -1.06], [187, 95, 2.4, -1.15], [192, 103, 2.4, -1], [199, 97, 2.8, -0.96]].map(c=>'<circle class="tec-gota" cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" style="animation-delay:'+c[3]+'s"/>').join('')+'</g><g transform="translate(208 88) rotate(35) scale(.85)"><g class="tec-pliega" style="transform-origin:0 6px"><path d="M-34 -6Q0 10 34 -6Q40 1 34 8Q0 24 -34 8Q-40 1 -34 -6Z" fill="url(#tec-h4)" stroke="#3B332C" stroke-width="2.4"/><path d="M-29 -3Q0 12 29 -3" fill="none" stroke="#FBF3D5" stroke-width="4" stroke-linecap="round"/></g></g>'
  }
};

/**
 * Técnica que ilustra un paso de buildSteps, o null si ese paso no tiene dibujo.
 * La piel, solo si la receta dice que se exprime: "Piel de limón" a secas no lo pide.
 */
export function techniqueFor(step, recipe) {
  if (step.action === "garnish") {
    const peel = (recipe.garnishItems ?? []).some((g) => g.form === "peel");
    return peel && /exprimid/i.test(recipe.garnish ?? "") ? "peel" : null;
  }
  return step.action in ART && step.action !== "peel" ? step.action : null;
}

/** SVG de una técnica, con su descripción para lectores de pantalla. */
export function techniqueSvg(id) {
  const t = ART[id];
  if (!t) return "";
  return `<svg class="tec" viewBox="0 0 320 200" role="img" aria-label="${t.label}">${DEFS}<rect width="320" height="200" fill="#F3EBDD"/><path d="M62 104C54 44 120 14 176 22C246 32 276 82 254 134C234 182 142 194 98 170C72 156 66 134 62 104Z" fill="url(#tec-h1)"/>${t.art}</svg>`;
}

export const TECHNIQUES = Object.keys(ART);
