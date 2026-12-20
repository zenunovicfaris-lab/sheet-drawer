// Writes lib/maps-us.json and lib/maps-world.json: simplified outlines. Sources: US Census Bureau (us-atlas) and Natural Earth (world-atlas), both public domain.
import fs from "node:fs";
import { createRequire } from "node:module";
import * as topo from "topojson-client";
import * as simp from "topojson-simplify";
import { geoPath, geoEqualEarth, geoAzimuthalEqualArea, geoConicEqualArea } from "d3-geo";
const req = createRequire(import.meta.url), us = req("us-atlas/states-albers-10m.json"), world = req("world-atlas/countries-50m.json"), world110 = req("world-atlas/countries-110m.json");
const R = (d) => d.replace(/-?\d+\.\d+/g, (n) => String(Math.round(n * 10) / 10));
const ring = (d) => d.split("Z").filter((p) => p.length > 24).map((p) => p + "Z").join(""); // drop specks
const s = simp.simplify(simp.presimplify(us), 0.55), out = {};
const pathUS = geoPath();
out.us = { x0: -56, w: 1084, h: 600, items: topo.feature(s, s.objects.states).features.filter((f) => Number(f.id) < 57).map((f) => { const c = pathUS.centroid(f); return [f.properties.name, ring(R(pathUS(f))) || R(pathUS(f)), Math.round(c[0]), Math.round(c[1])]; }) };
const build = (t, weight, proj, W, H, keep, fit) => {
  const w = simp.simplify(simp.presimplify(t), weight), all = topo.feature(w, w.objects.countries).features, fs = all.filter(keep);
  proj.fitExtent([[4, 4], [W - 4, H - 4]], fit ?? { type: "FeatureCollection", features: fs }); if (fit) proj.clipExtent([[0, 0], [W, H]]);
  const p = geoPath(proj); return { w: W, h: H, items: (fit ? all : fs).map((f) => { const d = p(f); if (!d) return null; const c = p.centroid(f); return [f.properties.name, ring(R(d)) || R(d), Math.round(c[0]), Math.round(c[1])]; }).filter((x) => x && x[1].length > 8) };
};
const box = (a, b, c, d) => ({ type: "MultiPoint", coordinates: [[a, b], [c, b], [c, d], [a, d], [(a + c) / 2, d], [(a + c) / 2, b]] });
out.world = build(world110, 0.15, geoEqualEarth(), 1000, 500, (f) => f.properties.name !== "Antarctica");
out.europe = build(world, 0.02, geoConicEqualArea().parallels([43, 62]).rotate([-15, 0]), 760, 800, () => true, box(-11, 35.5, 41, 70));
const AFRICA = "Algeria|Angola|Benin|Botswana|Burkina Faso|Burundi|Cabo Verde|Cameroon|Central African Rep.|Chad|Comoros|Congo|Côte d'Ivoire|Dem. Rep. Congo|Djibouti|Egypt|Eq. Guinea|Eritrea|eSwatini|Ethiopia|Gabon|Gambia|Ghana|Guinea|Guinea-Bissau|Kenya|Lesotho|Liberia|Libya|Madagascar|Malawi|Mali|Mauritania|Mauritius|Morocco|Mozambique|Namibia|Niger|Nigeria|Rwanda|S. Sudan|São Tomé and Principe|Senegal|Seychelles|Sierra Leone|Somalia|Somaliland|South Africa|Sudan|Tanzania|Togo|Tunisia|Uganda|W. Sahara|Zambia|Zimbabwe";
const SOUTH = "Argentina|Bolivia|Brazil|Chile|Colombia|Ecuador|Falkland Is.|Guyana|Paraguay|Peru|Suriname|Uruguay|Venezuela|France";
const NORTH = "Canada|United States of America|Mexico|Guatemala|Belize|El Salvador|Honduras|Nicaragua|Costa Rica|Panama|Cuba|Jamaica|Haiti|Dominican Rep.|Bahamas|Puerto Rico|Trinidad and Tobago|Greenland|Barbados|Dominica|Saint Lucia|Grenada|Antigua and Barb.|St. Vin. and Gren.|St. Kitts and Nevis";
const names = new Set(topo.feature(world, world.objects.countries).features.map((f) => f.properties.name));
for (const l of [AFRICA, SOUTH, NORTH]) for (const n of l.split("|")) if (!names.has(n)) console.log("not in the data:", n);
const region = (weight, proj, W, H, list, b) => { const r = build(world, weight, proj, W, H, () => true, b), ok = new Set(list.split("|")); r.items = r.items.filter((x) => ok.has(x[0])); return r; };
out.africa = region(0.04, geoAzimuthalEqualArea().rotate([-18, -2]), 760, 800, AFRICA, box(-19, -35.5, 52, 37.5));
const ASIA = "Afghanistan|Armenia|Azerbaijan|Bahrain|Bangladesh|Bhutan|Brunei|Cambodia|China|Cyprus|Georgia|India|Indonesia|Iran|Iraq|Israel|Japan|Jordan|Kazakhstan|Kuwait|Kyrgyzstan|Laos|Lebanon|Malaysia|Maldives|Mongolia|Myanmar|Nepal|North Korea|Oman|Pakistan|Palestine|Philippines|Qatar|Russia|Saudi Arabia|Singapore|South Korea|Sri Lanka|Syria|Taiwan|Tajikistan|Thailand|Timor-Leste|Turkey|Turkmenistan|United Arab Emirates|Uzbekistan|Vietnam|Yemen";
for (const n of ASIA.split("|")) if (!names.has(n)) console.log("not in the data:", n);
out.asia = region(0.06, geoConicEqualArea().parallels([10, 50]).rotate([-92, 0]), 1000, 760, ASIA, box(40, -8, 142, 62));
out.south = region(0.04, geoAzimuthalEqualArea().rotate([60, 20]), 640, 820, SOUTH, box(-82.5, -56, -34, 13));
out.north = region(0.06, geoConicEqualArea().parallels([20, 60]).rotate([96, 0]), 860, 860, NORTH, box(-150, 8, -56, 78));
const { us: states, ...rest } = out;
fs.writeFileSync("lib/maps-us.json", JSON.stringify({ us: states }));
fs.writeFileSync("lib/maps-world.json", JSON.stringify(rest));
for (const [k, v] of Object.entries(out)) console.log(k, v.items.length, Math.round(JSON.stringify(v).length / 1024) + " KB");
