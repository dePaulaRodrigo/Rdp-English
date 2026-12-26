// Envia o código por e-mail e, se o aluno pedir, a confirmação da lista de novidades (Brevo).
// O código e o e-mail passam por aqui e não são gravados no banco nem nos registros da função.
// Segredos (painel do Supabase, Edge Functions, Secrets): BREVO_API_KEY, MAIL_FROM, SITE_URL, BREVO_LIST_ID, BREVO_TEMPLATE_ID.
// Publicar com verify_jwt desligado: o formulário é público; quem protege é mail_gate (supabase-email.sql).
const env = (k: string) => Deno.env.get(k) ?? "";
const SITE = (env("SITE_URL") || "https://depaularodrigo.github.io/Rdp-English/").replace(/\/?$/, "/");
const ORIGINS = new Set([new URL(SITE).origin, "https://depaularodrigo.github.io"]);
// Palavras de códigos atuais e antigos: sem isso, alguém poderia enviar frases próprias a estranhos em nome do site.
const WORDS = new Set("able acid acorn actor agent airport airship album almond alpaca amber anchor angle ant antelope antenna anvil apple apricot apron arch arena armchair arrow atom attic autumn avocado axle baby backpack badge badger bag bagel baguette baker bakery balcony bale ball ballad balloon bamboo banana banjo banner barber barge barley barn barrel basil basin basket bathrobe battery bay beach beacon bead beam bean bear beard beaver bed bee beetle beetroot bell belt bench beret berry bib bicycle bike birch bird biscuit bison blanket blaze blender blimp blossom blouse blueberry boat bolt bonnet bonus book bookcase bookmark boot booth bottle boulder bouquet bow bowl box bracelet brain branch brass bread breeze brick bridge brim bronze brooch brook broom brownie brush bubble bucket buckle buffalo builder bumblebee bun bundle bunny burger burrito bus bush butcher butter buttercup butterfly button cabbage cabin cabinet cable cactus cafe cage cake calendar calf camel camera camp canary candle cane canoe canopy canvas canyon cap cape captain caramel carbon card cardigan cargo carol carousel carpenter carpet carriage carrot cart carton cartoon cashew cask castle cat catfish cattle cave cedar celery cellar cello cereal chain chair chalk charger chart cheese cheetah chef cherry chest chestnut chick chicken chime chimney chipmunk chisel chocolate chorus cider cinder cinema circle circus citizen city clam clarinet clay cliff clinic cloak clock cloud clover coach coal coast coat cobalt cocoa coconut coffee coin collar colt comb comet compass concert cone cook cookie copper coral cord cork corn cot cottage cotton couch cove cow crab cracker crane crate crayon cream creek crest cricket crown crumb crust crystal cub cucumber cuff cup cupboard cupcake curtain cushion daisy dancer dandelion dart dawn deer denim dentist desert desk dessert dial diamond diary dice dock doctor dog doll dolphin dome domino donkey donut door doorway dough dove dragon dragonfly drawer dress driver driveway drum dryer duck duet dumpling dune dusk duvet eagle earring earth easel echo egg eggplant elephant elk ember emerald engine envelope eraser espresso fabric factory falcon fan farm farmer faucet feast feather fence fender fern ferret ferry festival fiber fiddle field fig fin finch firefly fish fisher flag flake flame flamingo flask fleece flint flipper flock flower fluff flute foal foam folder forest fork fort fossil fountain fox frame freezer fridge fringe frisbee frog fruit funnel fur gadget galaxy gale gallery garage garden gardener garland garlic gazelle gear gecko gelato gem geyser giant gift ginger giraffe glacier glass glaze glider globe glove glow glue goat goblet goggles gold goldfish goose gorilla gown grain granite granola grape grass gravel grill grove guide guitar gust gym hairpin hall hallway hammer hammock hamper hamster handle hanger harbor hare harmony harp harvest hat hatch hawk hay hazel hazelnut headband hearth hedge hedgehog helm helmet hen herb heron highway hill hilltop hippo hive hobby holiday honey hoodie hook hoop horizon horse hose hospital hotel house hut inch ink iris iron island ivory ivy jacket jade jaguar jam jar jasmine jeans jeep jellyfish jet jewel jigsaw journal joystick jug juice jungle kangaroo kayak kernel ketchup kettle key keyboard kiosk kitchen kite kitten kiwi koala lab lace ladder lagoon lake lamb lamp lane lantern laptop lark lasso lava lavender lawn leaf leash ledge legend lemon lemonade lens leopard lettuce library lid lily lime linen lion lizard llama loaf lobby lobster lock locker locket lodge loft lollipop loom lotion lotus lumber lunch lunchbox lyric magnet magnolia magpie mall manatee mango map maple marble marigold market marsh mast mat mattress meadow meatball medal melody melon metal meteor microwave milkshake mill mint mirror moat monkey moon moose mop mosaic moss motel motor mound mountain muffin mug mule mural museum mushroom music nail napkin necklace nectar needle nest net noodle nook notebook notepad novel nugget nurse nut nutmeg oak oar oasis oat oatmeal ocean octopus office olive onion opal opera orange orbit orca orchard orchid organ ostrich otter oven overcoat owl oyster paddle pagoda pail paint painter palace palette palm pan pancake panda panther pantry papaya paper parade parcel park parrot parsley pasta pastry patio pea peach peacock peak peanut pear pearl pebble pecan pedal peel pelican pen pencil pendant penguin pepper perch petal piano picnic pie pier pig pigeon pillar pillow pilot pine pineapple pipe pizza plane planet plank plant plate plaza plum plumber plume pocket pod poem poet poetry pond pony poodle pool popcorn poppy popsicle porch port portrait postcard poster potato potter pouch powder prairie pretzel prism pudding pulley pumpkin puppy puzzle quartz quill quilt rabbit raccoon radio radish raft railway rain rainbow raincoat raisin rake ranch raspberry recipe reed reef reindeer rhino ribbon rice riddle ridge rim ring river riverbank robe robin rock rocket roof rooftop rooster rope rose rosemary rover ruby rudder rug sack saddle safari sail sailboat sailor salad salmon salsa sandal sandbox sandwich satellite satin sauce saucer savanna scarf school scientist scissors scone scooter screen scroll seashore season seed sesame shack shawl shed sheep shelf shell shepherd shirt shoe shop shore shovel shrimp shrub sidewalk silk silver singer sink skate sketch skillet skirt slate sled sleeve slipper slope sloth smoothie snack sneaker snorkel snow snowboard sock sofa song soup spade spark sparrow spatula spice spider spinach sponge spool spoon spout spring spruce square squirrel stable stadium stairway stamp star starfish station statue stew sticker stingray stitch stone stool stork story stove straw stream street studio stump subway sugar suitcase summer sun sundae sunflower sunrise sunset surfboard sushi swamp swan sweater swing symbol syrup table tablet taco tailor tangerine tart tassel taxi tea teacher teacup teapot telescope tent theater thorn thread thyme ticket tide tiger tile timber toast toaster toffee tofu tomato torch tortilla tote towel tower town toy tractor trail train tray tree treehouse tripod trivia trolley trophy trout truck trumpet trunk tub tuba tulip tuna tune tunnel turkey turnip turtle twig ukulele umbrella valley van vanilla vapor vase velvet vest village vine vinegar vineyard violet violin visor volcano voyage wafer waffle wagon wallet walnut walrus wand wardrobe watch waterfall wave wax whale wheat wheel whisk whistle wick wig willow wind windmill window winter wire wizard wolf wood wool wreath wrench wristband yacht yak yard yarn yogurt yolk zebra zinc zipper zoo".split(" "));

const TXT = {
  pt: { subject: "Seu código do Four Words", hi: "Este é o seu código no Four Words:", how: "Digite estas quatro palavras no site, em qualquer aparelho, para voltar ao seu progresso.", open: "Abrir o Four Words", warn: "Quem tiver o código vê o seu progresso. Se você não pediu esta mensagem, ignore-a." },
  en: { subject: "Your Four Words code", hi: "This is your Four Words code:", how: "Enter these four words on the site, on any device, to get back to your progress.", open: "Open Four Words", warn: "Anyone with the code can see your progress. If you did not ask for this message, ignore it." },
};

async function sha(s: string) {
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
}
async function gate(args: unknown): Promise<string> {
  let key = "";
  try { key = JSON.parse(env("SUPABASE_SECRET_KEYS")).default ?? ""; } catch { /* projeto só com a chave antiga */ }
  key ||= env("SUPABASE_SERVICE_ROLE_KEY");
  const headers: Record<string, string> = { apikey: key, "Content-Type": "application/json" };
  if (key.startsWith("ey")) headers.Authorization = "Bearer " + key;
  const r = await fetch(env("SUPABASE_URL") + "/rest/v1/rpc/mail_gate", { method: "POST", headers, body: JSON.stringify(args) });
  if (!r.ok) throw new Error("gate " + r.status);
  return await r.json();
}
async function brevo(path: string, body: unknown): Promise<boolean> {
  try {
    const r = await fetch("https://api.brevo.com/v3/" + path, {
      method: "POST", headers: { "api-key": env("BREVO_API_KEY"), "Content-Type": "application/json", accept: "application/json" },
      body: JSON.stringify(body), signal: AbortSignal.timeout(10000),
    });
    if (!r.ok) console.error("brevo", path, r.status);   // só o número do erro: a resposta pode conter o e-mail
    await r.body?.cancel();
    return r.ok;
  } catch { console.error("brevo", path, "sem resposta"); return false; }
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  const cors: Record<string, string> = { Vary: "Origin" };
  if (ORIGINS.has(origin)) Object.assign(cors, { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Headers": "content-type, apikey", "Access-Control-Allow-Methods": "POST" });
  const out = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return out(405, { error: "metodo" });
  if (!ORIGINS.has(origin)) return out(403, { error: "origem" });
  if (!env("BREVO_API_KEY") || !env("MAIL_FROM")) return out(503, { error: "desligado" });

  let b: Record<string, unknown>;
  try { const s = await req.text(); if (s.length > 1000) throw 0; b = JSON.parse(s); if (!b || typeof b !== "object") throw 0; } catch { return out(400, { error: "pedido" }); }
  const code = String(b.code ?? ""), email = String(b.email ?? "").trim(), news = b.news === true;
  const w = code.split(" ");
  if (w.length !== 4 || !w.every((x) => WORDS.has(x))) return out(400, { error: "codigo" });
  if (email.length > 200 || !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/.test(email)) return out(400, { error: "email" });
  const canNews = news && !!env("BREVO_LIST_ID") && !!env("BREVO_TEMPLATE_ID");
  const ip = req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "?";

  let g: string;
  try { g = await gate({ p_hash: await sha("english-practice:" + code), p_ip: ip, p_email: email, p_n: canNews ? 2 : 1 }); }
  catch (e) { console.error(String(e)); return out(500, { error: "servidor" }); }
  if (g !== "ok") return out(g === "codigo" ? 400 : 429, { error: g });

  const t = TXT[b.lang === "en" ? "en" : "pt"];
  const sent = await brevo("smtp/email", {
    sender: { name: "Four Words", email: env("MAIL_FROM") }, to: [{ email }], subject: t.subject, tags: ["codigo"],
    textContent: `${t.hi}\n\n${code}\n\n${t.how}\n${SITE}\n\n${t.warn}`,
    htmlContent: `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#000;max-width:480px;margin:auto"><p>${t.hi}</p><p style="font-size:24px;font-weight:bold;background:#eae5e2;padding:18px;border-radius:10px;text-align:center">${code}</p><p>${t.how}</p><p><a href="${SITE}" style="color:#985734">${t.open}</a></p><p style="font-size:13px;color:#5b5852">${t.warn}</p></div>`,
  });
  if (!sent) return out(502, { error: "envio" });
  // A pessoa só entra na lista depois de tocar no link de confirmação que o Brevo envia.
  const listed = canNews && await brevo("contacts/doubleOptinConfirmation", {
    email, includeListIds: [Number(env("BREVO_LIST_ID"))], templateId: Number(env("BREVO_TEMPLATE_ID")), redirectionUrl: SITE + "#confirmado",
  });
  return out(200, { ok: true, news: listed });
});
