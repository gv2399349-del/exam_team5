const mobs = [
    ["Allay", "Passive", "A tiny flying helper that gathers items you give it.", "Allay_face.png"],
    ["Armadillo", "Passive", "A shy savanna creature that curls into a protective ball.", "Armadillo_face.png"],
    ["Axolotl", "Passive", "A colorful cave-water companion that helps in underwater fights.", "Axolotl_face.png"],
    ["Bat", "Passive", "A small cave-dweller that flutters through dark places.", "Bat_face.png"],
    ["Camel", "Passive", "A tall desert ride that can carry two adventurers.", "Camel_face.png"],
    ["Camel Husk", "Passive", "A sun-scorched camel variant found in desert encounters.", "Camel_Husk_face.png"],
    ["Cat", "Passive", "A clever village visitor that keeps creepers at a distance.", "Cat_face.png"],
    ["Chicken", "Passive", "A farmyard bird that lays eggs and flutters when falling.", "Chicken_face.png"],
    ["Cod", "Passive", "A common ocean fish that can be caught for food.", "Cod_body.png"],
    ["Copper Golem", "Passive", "A helpful copper companion that presses nearby copper buttons.", "Copper_Golem_face.png"],
    ["Cow", "Passive", "A classic farm animal that provides milk and beef.", "Cow_face.png"],
    ["Donkey", "Passive", "A sturdy mount that can carry a chest on its back.", "Donkey_face.png"],
    ["Frog", "Passive", "A swamp hopper that catches small slimes with its tongue.", "Frog_face.png"],
    ["Glow Squid", "Passive", "A deep-water squid whose glowing ink lights up signs.", "Glow_Squid_face.png"],
    ["Happy Ghast", "Passive", "A friendly flying ghast that can carry players through the sky.", "Happy_Ghast_face.png"],
    ["Horse", "Passive", "A rideable animal with varied speed, health, and coat colors.", "Horse_face.png"],
    ["Mooshroom", "Passive", "A mushroom-covered cow that lives on the rare mushroom fields.", "Mooshroom_face.png"],
    ["Mule", "Passive", "A sure-footed horse-and-donkey hybrid that can carry a chest.", "Mule_face.png"],
    ["Ocelot", "Passive", "A wild jungle cat that is quick to flee from players.", "Ocelot_face.png"],
    ["Parrot", "Passive", "A bright jungle bird that can mimic nearby hostile mobs.", "Parrot_face.png"],
    ["Pig", "Passive", "A familiar farm animal that can be ridden with a saddle.", "Pig_face.png"],
    ["Rabbit", "Passive", "A quick little animal found in several different biomes.", "Rabbit_face.png"],
    ["Salmon", "Passive", "A river and ocean fish that swims in lively schools.", "Salmon_body.png"],
    ["Sheep", "Passive", "A woolly farm animal with many possible coat colors.", "Sheep_face.png"],
    ["Skeleton Horse", "Passive", "An undead mount that can appear during a thunderstorm.", "Skeleton_Horse_face.png"],
    ["Sniffer", "Passive", "An ancient, gentle mob that digs up seeds from the past.", "Sniffer_face.png"],
    ["Snow Golem", "Passive", "A pumpkin-headed guardian that leaves a trail of snow.", "Snow_Golem_face.png"],
    ["Squid", "Passive", "A drifting ocean creature that releases ink when startled.", "Squid_face.png"],
    ["Strider", "Passive", "A lava-walking Nether creature that can be ridden across lava.", "Strider_face.png"],
    ["Sulfur Cube", "Passive", "A bouncy cube that absorbs nearby blocks and changes shape.", "Sulfur_Cube_face.png"],
    ["Tadpole", "Passive", "A tiny aquatic youngster that grows into a frog.", "Tadpole_face.png"],
    ["Tropical Fish", "Passive", "A colorful reef fish with a huge variety of patterns.", "Tropical_Fish_body.png"],
    ["Turtle", "Passive", "A beach-loving reptile whose hatchlings leave behind scutes.", "Turtle_face.png"],
    ["Villager", "Passive", "A village resident who trades goods and follows a daily routine.", "Villager_face.png"],
    ["Wandering Trader", "Passive", "A traveling merchant who offers unusual goods and leads.", "Wandering_Trader_face.png"],
    ["Zombie Horse", "Passive", "A rare undead horse that can be ridden in some editions.", "Zombie_Horse_face.png"],

    ["Bee", "Neutral", "A busy pollinator that turns hostile when its hive is disturbed.", "Bee_face.png"],
    ["Cave Spider", "Neutral", "A small cave-dwelling spider whose bite can poison.", "Cave_Spider_face.png"],
    ["Dolphin", "Neutral", "A playful ocean swimmer that can guide you toward treasure.", "Dolphin_face_(without_body).png"],
    ["Drowned", "Neutral", "An underwater zombie that may carry a trident.", "Drowned_face.png"],
    ["Enderman", "Neutral", "A tall, teleporting being that reacts when you meet its gaze.", "Enderman_face.png"],
    ["Fox", "Neutral", "A quick taiga animal that hunts, naps, and carries small items.", "Fox_face.png"],
    ["Goat", "Neutral", "A mountain climber known for its powerful charging headbutt.", "Goat_face_1.png"],
    ["Iron Golem", "Neutral", "A powerful village protector built to defend its residents.", "Iron_Golem_face.png"],
    ["Llama", "Neutral", "A pack animal that spits when angered and carries a chest.", "Llama_face.png"],
    ["Nautilus", "Neutral", "An ocean creature that can be saddled and ridden underwater.", "Nautilus_body.png"],
    ["Panda", "Neutral", "A bamboo-loving jungle bear with several distinct personalities.", "Panda_face.png"],
    ["Piglin", "Neutral", "A Nether resident that trades with players wearing gold.", "Piglin_face.png"],
    ["Polar Bear", "Neutral", "A cold-biome bear that fiercely protects its cubs.", "Polar_Bear_face.png"],
    ["Pufferfish", "Neutral", "A small fish that puffs up and stings when approached.", "Pufferfish_face.png"],
    ["Spider", "Neutral", "A nimble climber that can become hostile in the dark.", "Spider_face.png"],
    ["Trader Llama", "Neutral", "A decorated llama that accompanies the wandering trader.", "Trader_Llama_face.png"],
    ["Wolf", "Neutral", "A wild pack animal that can become a loyal tamed companion.", "Wolf_face.png"],
    ["Zombie Nautilus", "Neutral", "An undead ocean mount that roams the seas with a rider.", "Zombie_Nautilus_body.png"],
    ["Zombified Piglin", "Neutral", "A Nether undead that attacks as a group when provoked.", "Zombified_Piglin_face.png"],

    ["Blaze", "Hostile", "A floating Nether fortress guard that fires bursts of flame.", "Blaze_face.png"],
    ["Bogged", "Hostile", "A mossy skeleton that fires poison-tipped arrows from swamps.", "Bogged_face.png"],
    ["Breeze", "Hostile", "A bouncy trial-chamber foe that attacks with gusts of wind.", "Breeze_face.png"],
    ["Creaking", "Hostile", "A tree-like threat that moves when you look away from it.", "Creaking_face.png"],
    ["Creeper", "Hostile", "A silent green stalker that explodes when it gets too close.", "Creeper_face_1.png"],
    ["Elder Guardian", "Hostile", "A huge ocean monument guardian that slows nearby miners.", "Elder_Guardian_face.png"],
    ["Endermite", "Hostile", "A tiny hostile creature that can appear after teleporting.", "Endermite_face.png"],
    ["Evoker", "Hostile", "A spellcasting illager that summons fangs and vexes.", "Evoker_face.png"],
    ["Frostbite", "Hostile", "A frozen skeleton that attacks with chilling ranged strikes.", "Frostbite_face.png"],
    ["Ghast", "Hostile", "A huge floating Nether mob that launches explosive fireballs.", "Ghast_face.png"],
    ["Guardian", "Hostile", "A spiky ocean defender that attacks with a focused beam.", "Guardian_face_1.png"],
    ["Hoglin", "Hostile", "A powerful Nether beast that charges at unwary visitors.", "Hoglin_face_1.png"],
    ["Husk", "Hostile", "A desert zombie that does not burn in sunlight.", "Husk_face.png"],
    ["Magma Cube", "Hostile", "A bouncing Nether monster that splits into smaller cubes.", "Magma_Cube_face.png"],
    ["Parched", "Hostile", "A desert skeleton variant that fires arrows at intruders.", "Parched_face.png"],
    ["Phantom", "Hostile", "A flying night hunter that swoops down on sleepless players.", "Phantom_face.png"],
    ["Piglin Brute", "Hostile", "A heavily armed bastion guard that attacks without warning.", "Piglin_Brute_face.png"],
    ["Pillager", "Hostile", "A crossbow-wielding illager that leads dangerous raids.", "Pillager_face.png"],
    ["Ravager", "Hostile", "A massive raid beast that can charge and knock players back.", "Ravager_face.png"],
    ["Shulker", "Hostile", "A shell-covered End ambusher whose shots make you float.", "Shulker_face.png"],
    ["Silverfish", "Hostile", "A tiny pest that hides inside infested stone blocks.", "Silverfish_face.png"],
    ["Skeleton", "Hostile", "An undead archer that attacks from a distance.", "Skeleton_face.png"],
    ["Slime", "Hostile", "A bouncing cube that splits apart when defeated.", "Slime_face.png"],
    ["Stray", "Hostile", "A frosty skeleton whose arrows slow their targets.", "Stray_face.png"],
    ["Vex", "Hostile", "A small flying spirit that slips through walls with a sword.", "Vex_face.png"],
    ["Vindicator", "Hostile", "An axe-wielding illager that charges into close combat.", "Vindicator_face.png"],
    ["Warden", "Hostile", "A powerful blind guardian that tracks sound and vibrations.", "Warden_face.png"],
    ["Witch", "Hostile", "A potion-throwing foe that can heal and protect itself.", "Witch_face.png"],
    ["Wither Skeleton", "Hostile", "A tall Nether skeleton that carries a stone sword.", "Wither_Skeleton_face.png"],
    ["Zoglin", "Hostile", "A zombified hoglin that attacks almost anything nearby.", "Zoglin_face_1.png"],
    ["Zombie", "Hostile", "A classic undead mob that shambles toward its targets.", "Zombie_face.png"],
    ["Zombie Villager", "Hostile", "An infected villager that can be cured with the right items.", "Zombie_Villager_face.png"],

    ["Ender Dragon", "Boss", "The End's mighty dragon and one of Minecraft's defining challenges.", "Ender_Dragon_face.png"],
    ["Wither", "Boss", "A destructive, player-summoned boss that fires explosive skulls.", "Wither_face.png"],

    ["Alex", "Player", "A classic player character with a slim model and orange hair.", "Alex_face.png"],
    ["Steve", "Player", "The iconic player character, ready to build, explore, and survive.", "Steve_(player)_face.png"]
];

const collections = {
    mechanics: null,
    blocks: null,
    items: null
};

const collectionDetails = {
    mobs: {
        eyebrow: "THE CREATURE CATALOG",
        heading: "Find your next encounter.",
        label: "creatures",
        placeholder: "Search the field guide...",
        note: "Variants such as colors, biomes, and villager professions are grouped with their base mob.",
        empty: "No mobs found"
    },
    mechanics: {
        eyebrow: "THE GAMEPLAY GUIDE",
        heading: "Learn how the world works.",
        label: "mechanics",
        placeholder: "Search game mechanics...",
        note: "Gameplay topics and summaries are gathered from the current Minecraft Wiki mechanics index.",
        empty: "No mechanics found"
    },
    blocks: {
        eyebrow: "THE BLOCK LIBRARY",
        heading: "Build your world, one block at a time.",
        label: "blocks",
        placeholder: "Search blocks...",
        note: "Browse vanilla Java Edition blocks with item forms and technical blocks.",
        empty: "No blocks found"
    },
    items: {
        eyebrow: "THE INVENTORY",
        heading: "Pack for the adventure.",
        label: "items",
        placeholder: "Search items...",
        note: "Browse vanilla Java Edition items, including placeable block items and spawn eggs.",
        empty: "No items found"
    }
};

const grid = document.querySelector("#mob-grid");
const searchInput = document.querySelector("#mob-search");
const resultCount = document.querySelector("#result-count");
const resultLabel = document.querySelector("#result-label");
const emptyState = document.querySelector("#empty-state");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const collectionTabs = [...document.querySelectorAll(".collection-tab")];
const filterList = document.querySelector(".filter-list");
const catalogSection = document.querySelector("#catalog-section");
const catalogEyebrow = document.querySelector("#catalog-eyebrow");
const catalogHeading = document.querySelector("#catalog-heading");
const catalogNote = document.querySelector("#catalog-note");
const emptyHeading = document.querySelector("#empty-heading");
const searchLabel = document.querySelector("#search-label");
const collectionStatus = document.querySelector("#collection-status");
const collectionStatusMessage = document.querySelector("#collection-status-message");
const retryCollectionButton = document.querySelector("#retry-collection");
let activeCategory = "All";
let activeCollection = "mobs";
const wikiOrigin = "https://minecraft.wiki";
const wikiSectionRequests = new Map();
const collectionRequests = new Map();

async function getWikiSection(page, section) {
    const key = `${page}:${section}`;
    if (!wikiSectionRequests.has(key)) {
        const parameters = new URLSearchParams({
            action: "parse",
            page,
            section: section.toString(),
            prop: "text",
            format: "json",
            origin: "*"
        });
        const request = fetch(`${wikiOrigin}/api.php?${parameters}`)
            .then(async (response) => {
                if (!response.ok) {
                    throw new Error(`Minecraft Wiki returned ${response.status} for ${page}.`);
                }
                const result = await response.json();
                const html = result.parse && result.parse.text && result.parse.text["*"];
                if (result.error || typeof html !== "string") {
                    throw new Error(`Minecraft Wiki did not return the ${page} catalog section.`);
                }
                return html;
            })
            .catch((error) => {
                wikiSectionRequests.delete(key);
                throw error;
            });
        wikiSectionRequests.set(key, request);
    }
    return wikiSectionRequests.get(key);
}

function getImageSource(image) {
    if (!image) {
        return "";
    }
    const candidates = (image.getAttribute("srcset") || "")
        .split(",")
        .map((candidate) => candidate.trim().split(/\s+/)[0])
        .filter(Boolean);
    const source = candidates.length > 0 ? candidates[candidates.length - 1] : image.getAttribute("src");
    if (!source) {
        return "";
    }
    const url = new URL(source, wikiOrigin);
    return url.origin === wikiOrigin && url.pathname.startsWith("/images/") ? url.href : "";
}

function parseWikiEntries(html, collection, category) {
    const parsedDocument = new DOMParser().parseFromString(html, "text/html");
    const entries = [];
    for (const listItem of parsedDocument.querySelectorAll(".mw-parser-output li")) {
        const nameLink = [...listItem.querySelectorAll("a[title]")].find((link) =>
            link.title && !link.title.startsWith("File:") && !link.closest(".mw-editsection")
        );
        if (!nameLink) {
            continue;
        }

        const rawText = listItem.textContent.replace(/\s+/g, " ").trim();
        if (/\b(?:Bedrock Edition|BE)\s+(?:and\s+)?(?:Education\s+)?only\b/i.test(rawText)) {
            continue;
        }

        const name = nameLink.title.trim();
        const imageUrl = getImageSource(listItem.querySelector("img[src]"));
        let description;
        if (collection === "mechanics") {
            description = rawText
                .replace(nameLink.textContent.trim(), "")
                .replace(/^[\s:—–-]+/, "")
                .trim();
            if (!description) {
                description = `${category} gameplay mechanic.`;
            }
            description = description.slice(0, 240);
        } else if (collection === "blocks") {
            description = category === "Technical"
                ? "A technical block used by Java Edition game logic; its icon may be representative."
                : "A placeable block in the Java Edition catalog.";
        } else {
            description = `A Java Edition item in the ${category.toLowerCase()} collection.`;
        }
        entries.push([name, category, description, imageUrl]);
    }
    return entries;
}

async function getPageImages(names) {
    const images = new Map();
    for (let offset = 0; offset < names.length; offset += 50) {
        const titles = names.slice(offset, offset + 50);
        const parameters = new URLSearchParams({
            action: "query",
            titles: titles.join("|"),
            prop: "pageimages",
            piprop: "thumbnail",
            pithumbsize: "96",
            format: "json",
            origin: "*"
        });
        const response = await fetch(`${wikiOrigin}/api.php?${parameters}`);
        if (!response.ok) {
            throw new Error(`Minecraft Wiki returned ${response.status} while looking up catalog images.`);
        }
        const result = await response.json();
        if (result.error) {
            throw new Error("Minecraft Wiki could not look up some catalog images.");
        }
        for (const page of Object.values(result.query.pages)) {
            if (page.thumbnail && page.thumbnail.source) {
                images.set(page.title.toLocaleLowerCase(), page.thumbnail.source);
            }
        }
    }
    return images;
}

async function addMissingPageImages(entries) {
    const missingNames = entries.filter((entry) => !entry[3]).map((entry) => entry[0]);
    if (missingNames.length === 0) {
        return entries;
    }
    const pageImages = await getPageImages(missingNames);
    return entries.map((entry) => [
        entry[0],
        entry[1],
        entry[2],
        entry[3] || pageImages.get(entry[0].toLocaleLowerCase()) || ""
    ]);
}

function addRelatedTechnicalBlockImages(technical, placeable) {
    const placeableImages = new Map(
        placeable.filter((entry) => entry[3]).map((entry) => [entry[0].toLocaleLowerCase(), entry[3]])
    );
    return technical.map((entry) => {
        if (entry[3]) {
            return entry;
        }
        const name = entry[0];
        const candidates = [
            name.replace(/^Attached /i, "").replace(/ Stem$/i, ""),
            name.replace(/^Potted /i, ""),
            name.replace(/ Wall Hanging Sign$/i, " Hanging Sign"),
            name.replace(/ Wall Sign$/i, " Sign"),
            name.replace(/ Wall Banner$/i, " Banner"),
            name.replace(/ Wall Torch$/i, " Torch"),
            name.replace(/ Wall Head$/i, " Head"),
            name.replace(/ Wall Skull$/i, " Skull"),
            name.replace(/ Wall Fan$/i, " Fan"),
            name.replace(/ with .+$/, ""),
            name.replace(/^(?:Water|Lava|Powder Snow) Cauldron$/i, "Cauldron"),
            name.replace(/^Wall Torch$/i, "Torch"),
            name.replace(/ Plant$/i, ""),
            name.replace(/^Moving /i, ""),
            name.replace(/ Head$/i, "")
        ];
        const image = candidates
            .map((candidate) => placeableImages.get(candidate.toLocaleLowerCase()))
            .find(Boolean);
        const fallback = /^(?:Cave Air|Void Air)$/i.test(name)
            ? `${wikiOrigin}/images/BlockSprite_barrier.png`
            : "";
        return image || fallback ? [entry[0], entry[1], entry[2], image || fallback] : entry;
    });
}

function uniqueEntries(entries) {
    const unique = new Map();
    for (const entry of entries) {
        const key = entry[0].toLocaleLowerCase();
        const existing = unique.get(key);
        if (!existing || (!existing[3] && entry[3])) {
            unique.set(key, entry);
        }
    }
    return [...unique.values()].sort((first, second) => first[0].localeCompare(second[0]));
}

async function loadVanillaBlocks() {
    const [placeableHtml, technicalHtml] = await Promise.all([
        getWikiSection("Block", 5),
        getWikiSection("Block", 6)
    ]);
    const placeable = parseWikiEntries(placeableHtml, "blocks", "Placeable");
    const technical = addRelatedTechnicalBlockImages(
        await addMissingPageImages(parseWikiEntries(technicalHtml, "blocks", "Technical")),
        placeable
    );
    return uniqueEntries([...placeable, ...technical]);
}

async function loadVanillaItems() {
    const [blockEntries, itemSections] = await Promise.all([
        loadVanillaBlocks(),
        Promise.all([
            getWikiSection("Item", 7),
            getWikiSection("Item", 8),
            getWikiSection("Item", 9),
            getWikiSection("Item", 10)
        ])
    ]);
    const categories = ["Placeable", "Usable", "Indirect use", "Spawn egg"];
    const listedItems = itemSections.flatMap((html, index) =>
        parseWikiEntries(html, "items", categories[index])
    );
    const blockItems = blockEntries
        .filter((entry) => entry[1] === "Placeable")
        .map(([name, , , image]) => [
            name,
            "Block item",
            "A placeable Java Edition block item.",
            image
        ]);
    return uniqueEntries([...listedItems, ...blockItems]);
}

async function loadCollection(collection) {
    if (collections[collection]) {
        return collections[collection];
    }
    if (!collectionRequests.has(collection)) {
        let request;
        if (collection === "blocks") {
            request = loadVanillaBlocks();
        } else if (collection === "items") {
            request = loadVanillaItems();
        } else {
            request = Promise.all([
                getWikiSection("Mechanics", 1),
                getWikiSection("Mechanics", 7),
                getWikiSection("Mechanics", 12)
            ]).then(async ([basic, complex, unintended]) => {
                const entries = [
                    ...parseWikiEntries(basic, "mechanics", "Basic"),
                    ...parseWikiEntries(complex, "mechanics", "Complex"),
                    ...parseWikiEntries(unintended, "mechanics", "Unintended")
                ];
                const withPageImages = await addMissingPageImages(entries);
                const fallbackImages = {
                    Attribute: `${wikiOrigin}/images/EffectSprite_strength.png`,
                    Bossbar: `${wikiOrigin}/images/EntitySprite_ender-dragon.png`,
                    "Instant mining": `${wikiOrigin}/images/ItemSprite_iron-pickaxe.png`,
                    "Redstone components": `${wikiOrigin}/images/BlockSprite_redstone-repeater.png`,
                    Tint: `${wikiOrigin}/images/BlockSprite_redstone-lamp.png`,
                    "Tutorial:Block and item duplication": `${wikiOrigin}/images/BlockSprite_chest.png`,
                    "Tutorial:Block update detector": `${wikiOrigin}/images/BlockSprite_redstone-lamp.png`,
                    "Tutorial:Indestructible End crystals": `${wikiOrigin}/images/EntitySprite_ender-dragon.png`,
                    "Tutorial:Instant repeaters": `${wikiOrigin}/images/BlockSprite_redstone-repeater.png`,
                    "Tutorial:Zero-ticking": `${wikiOrigin}/images/BlockSprite_redstone-repeater.png`,
                    "World seed": `${wikiOrigin}/images/ItemSprite_map.png`
                };
                const categoryImages = {
                    Basic: `${wikiOrigin}/images/ItemSprite_feather.png`,
                    Complex: `${wikiOrigin}/images/BlockSprite_anvil.png`,
                    Unintended: `${wikiOrigin}/images/ItemSprite_compass.png`
                };
                return uniqueEntries(withPageImages.map((entry) => [
                    entry[0],
                    entry[1],
                    entry[2],
                    entry[3] || fallbackImages[entry[0]] || categoryImages[entry[1]]
                ]));
            });
        }
        collectionRequests.set(collection, request);
        request.then((entries) => {
            collections[collection] = entries;
            collectionRequests.delete(collection);
            updateCollectionCount(collection);
        }, () => {
            collectionRequests.delete(collection);
        });
    }
    return collectionRequests.get(collection);
}

function updateCollectionCount(collection) {
    const countElement = document.querySelector(`[data-view-count="${collection}"]`);
    const count = collection === "mobs" ? mobs.length : collections[collection] && collections[collection].length;
    if (countElement && count !== null && count !== undefined) {
        countElement.textContent = count.toString();
    }
}

function renderCollection() {
    const entries = activeCollection === "mobs" ? mobs : collections[activeCollection];
    if (!entries) {
        return;
    }
    const query = searchInput.value.trim().toLocaleLowerCase();
    const matches = entries.filter(([name, category, description]) => {
        const matchesCategory = activeCollection !== "mobs" || activeCategory === "All" || category === activeCategory;
        const matchesSearch = `${name} ${category} ${description}`.toLocaleLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    grid.replaceChildren(...matches.map(([name, category, description, visual]) => {
        const card = document.createElement("article");
        const categorySlug = category.toLocaleLowerCase().replace(/[^a-z0-9-]+/g, "-");
        card.className = `mob-card category-${categorySlug}${activeCollection === "mobs" ? "" : " collection-card"}`;

        const artwork = document.createElement("div");
        artwork.className = activeCollection === "mobs"
            ? "mob-image-wrap"
            : `mob-image-wrap collection-art collection-art-${activeCollection}`;
        const mark = document.createElement("span");
        mark.className = "mob-index-mark";
        mark.setAttribute("aria-hidden", "true");
        mark.textContent = activeCollection === "mobs"
            ? "FIELD NOTE"
            : activeCollection === "mechanics" ? "FIELD SKILL" : activeCollection === "blocks" ? "BLOCK NOTE" : "ITEM NOTE";
        artwork.append(mark);

        const image = document.createElement("img");
        image.className = "mob-image";
        image.alt = activeCollection === "mobs" ? `${name} from Minecraft` : name;
        image.loading = "lazy";
        image.src = activeCollection === "mobs"
            ? `${wikiOrigin}/images/${encodeURI(visual)}`
            : visual;
        image.addEventListener("error", () => {
            if (activeCollection === "mobs") {
                image.src = "assets/mob-placeholder.svg";
                image.addEventListener("error", () => image.remove(), { once: true });
                return;
            }
            const unavailable = document.createElement("span");
            unavailable.className = "image-unavailable";
            unavailable.textContent = "IMAGE UNAVAILABLE";
            image.replaceWith(unavailable);
        }, { once: true });
        artwork.append(image);

        const copy = document.createElement("div");
        copy.className = "mob-card-copy";
        const categoryLabel = document.createElement("span");
        categoryLabel.className = "mob-category";
        categoryLabel.textContent = activeCollection === "mobs" && category === "Passive" ? "Peaceful" : category;
        const heading = document.createElement("h3");
        heading.textContent = name;
        const summary = document.createElement("p");
        summary.textContent = description;
        copy.append(categoryLabel, heading, summary);
        card.append(artwork, copy);
        return card;
    }));

    resultCount.textContent = matches.length.toString();
    const label = collectionDetails[activeCollection].label;
    resultLabel.textContent = matches.length === 1 ? label.replace(/s$/, "") : label;
    emptyState.hidden = matches.length > 0;
}

async function activateCollection(collection) {
    activeCollection = collection;
    activeCategory = "All";
    const details = collectionDetails[collection];

    collectionTabs.forEach((tab) => {
        const selected = tab.dataset.collection === collection;
        tab.classList.toggle("active", selected);
        tab.setAttribute("aria-selected", selected.toString());
    });
    filterButtons.forEach((button) => {
        const selected = button.dataset.category === "All";
        button.classList.toggle("selected", selected);
        button.setAttribute("aria-pressed", selected.toString());
    });

    filterList.hidden = collection !== "mobs";
    catalogSection.setAttribute("aria-label", `${details.label} field guide`);
    catalogSection.setAttribute("aria-labelledby", `tab-${collection}`);
    catalogEyebrow.textContent = details.eyebrow;
    catalogHeading.textContent = details.heading;
    catalogNote.textContent = details.note;
    emptyHeading.textContent = details.empty;
    searchInput.placeholder = details.placeholder;
    searchLabel.textContent = `Search ${details.label}`;
    resultLabel.textContent = details.label;
    searchInput.value = "";

    if (collection === "mobs") {
        collectionStatus.hidden = true;
        retryCollectionButton.hidden = true;
        renderCollection();
        return;
    }

    grid.replaceChildren();
    emptyState.hidden = true;
    resultCount.textContent = "0";
    collectionStatus.hidden = false;
    retryCollectionButton.hidden = true;
    collectionStatusMessage.textContent = `Loading the full ${details.label} catalog from Minecraft Wiki...`;
    try {
        await loadCollection(collection);
        if (activeCollection !== collection) {
            return;
        }
        collectionStatus.hidden = true;
        renderCollection();
    } catch (error) {
        console.error(`Unable to load the ${collection} catalog.`, error);
        if (activeCollection !== collection) {
            return;
        }
        collectionStatusMessage.textContent = `Couldn't load ${details.label}. Check your connection and try again.`;
        retryCollectionButton.hidden = false;
    }
}

function updateFilterCounts() {
    for (const category of ["All", "Passive", "Neutral", "Hostile", "Boss", "Player"]) {
        const count = category === "All" ? mobs.length : mobs.filter((mob) => mob[1] === category).length;
        const countElement = document.querySelector(`[data-filter-count="${category}"]`);
        countElement.textContent = count.toString();
    }
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.category;
        filterButtons.forEach((item) => {
            const selected = item === button;
            item.classList.toggle("selected", selected);
            item.setAttribute("aria-pressed", selected.toString());
        });
        renderCollection();
    });
});

collectionTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateCollection(tab.dataset.collection));
    tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
            return;
        }
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const nextTab = collectionTabs[(index + direction + collectionTabs.length) % collectionTabs.length];
        nextTab.focus();
        nextTab.click();
    });
});

retryCollectionButton.addEventListener("click", () => activateCollection(activeCollection));
searchInput.addEventListener("input", renderCollection);
document.addEventListener("keydown", (event) => {
    if (event.key === "/" && document.activeElement !== searchInput) {
        event.preventDefault();
        searchInput.focus();
    }
    if (event.key === "Escape" && document.activeElement === searchInput) {
        searchInput.value = "";
        renderCollection();
        searchInput.blur();
    }
});

const initialCategory = new URLSearchParams(window.location.search).get("category");
const initialFilter = filterButtons.find((button) => button.dataset.category === initialCategory);
updateFilterCounts();
for (const tab of collectionTabs) {
    const collection = tab.dataset.collection;
    if (collection !== "mobs") {
        tab.querySelector("[data-view-count]").textContent = "—";
    }
    updateCollectionCount(collection);
}
if (initialFilter) {
    initialFilter.click();
} else {
    renderCollection();
}
