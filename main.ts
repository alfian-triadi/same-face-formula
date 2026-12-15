import { mkdirSync, writeFileSync } from "node:fs";

// One reusable AI-image formula: same face, same style, same light.
const lines = [
  "SAME FACE EVERY SCENE: 3 locks verbatim, swap only [SCENE].",
  "FACE:'Sari,34,Indonesian,oval face,high cheekbones,brown almond eyes,straight brows,mole left cheek,centre-parted shoulder-length black hair,natural skin'",
  "STYLE:'warm 35mm editorial,Portra #C98A5E/#7A4A2B/#E8DCC8,soft grain,no filter' LIGHT:'golden window light camera-left,3200K,soft shadows,catchlight 10 o'clock,bg 1 stop darker'",
  "TEMPLATE:[FACE]+[STYLE]+[LIGHT]+'[SCENE:place,action,wardrobe,prop],[SHOT:50mm,eye-level,waist-up]',seed [SEED],ref wt .8 NEG:'other person,age shift,mole moved,new hair,neon,flash,text'",
  "SARIx3,locks untouched:1 dawn market,batik scarf,mangoes,laughing 2 rainy train,denim jacket,city bokeh 3 rooftop dusk,cream knit,watering chillies,string lights",
  "QC fail=regen:mole left?eyes/brows/hair-part same?light left+catchlight 10,3200K?palette=3 hexes,no new hue?2 fails:ref wt+.05,shorten [SCENE],never edit locks.",
  "REUSE:new face=rewrite FACE once (front/3-4/profile);keep rest—formula carries identity.",
];
const entry = lines.join("\n");
if (entry.length > 1000) throw new Error(`entry too long: ${entry.length}`);
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry);
} catch {}
console.log(entry);
console.error(`chars=${entry.length}`);
