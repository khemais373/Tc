// node outils/site/pictos_svg.js '[["medical",0],["avocat",3]]'  → JSON des <svg>
global.window = global; require('../../commun/pictos.js');
const l = JSON.parse(process.argv[2]); console.log(JSON.stringify(l.map(([m, n, c, w]) => window.TC_PICTO(m, n, c || 'currentColor', w || 5.5))));
