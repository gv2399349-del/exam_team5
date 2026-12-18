const milestones = [
    {
        version: "Pre-Classic",
        date: "May 10-16, 2009",
        era: "early",
        title: "The first prototypes",
        highlights: [
            "Private experiments established the basic idea of a world made from blocks.",
            "These earliest builds came before Minecraft was publicly playable."
        ],
        link: "https://minecraft.wiki/w/Pre-Classic"
    },
    {
        version: "Classic",
        date: "May-November 2009",
        era: "early",
        title: "Creative building goes public",
        highlights: [
            "Players could place and break blocks in a simple Creative mode.",
            "Multiplayer building arrived during the Classic era."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_Classic"
    },
    {
        version: "Indev",
        date: "December 2009-February 2010",
        era: "early",
        title: "Survival takes shape",
        highlights: [
            "Inventory, crafting, tools, armor, food, and a day-night cycle built the foundations of survival.",
            "World appearance and layout became more customizable."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_Indev"
    },
    {
        version: "Infdev",
        date: "February-June 2010",
        era: "early",
        title: "Worlds become infinite",
        highlights: [
            "Procedural terrain generation shifted toward effectively infinite worlds.",
            "Caves, ores, minecarts, and a much taller world expanded exploration."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_Infdev"
    },
    {
        version: "Alpha",
        date: "June-December 2010",
        era: "early",
        title: "Survival multiplayer arrives",
        highlights: [
            "Survival multiplayer and a growing set of crafting and combat systems arrived.",
            "The Nether and day-night survival became part of the world."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_Alpha"
    },
    {
        version: "Beta",
        date: "December 2010-November 2011",
        era: "early",
        title: "The road to the full game",
        highlights: [
            "Hunger, weather, breeding, villages, and strongholds broadened survival.",
            "The End and its dragon appeared during the final Beta development."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_Beta"
    },
    {
        version: "1.0",
        date: "November 18, 2011",
        era: "major",
        title: "Adventure Update - official release",
        highlights: [
            "Minecraft reached its full release at MINECON.",
            "The Ender Dragon, enchanting, brewing, and the End dimension completed the adventure."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.0"
    },
    {
        version: "1.1",
        date: "January 2012",
        era: "major",
        title: "New ways to start a world",
        highlights: [
            "Superflat world generation and spawn eggs were added.",
            "The update expanded language support and world options."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.1"
    },
    {
        version: "1.2",
        date: "March 2012",
        era: "major",
        title: "Jungle Update",
        highlights: [
            "Jungle biomes, ocelots, iron golems, and baby mobs joined the game.",
            "The world height limit was raised."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.2"
    },
    {
        version: "1.3",
        date: "August 2012",
        era: "major",
        title: "Trading and adventure",
        highlights: [
            "Emeralds and villager trading created a new way to get supplies.",
            "Adventure mode, temples, and single-player integrated servers arrived."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.3"
    },
    {
        version: "1.4",
        date: "October 2012",
        era: "major",
        title: "Pretty Scary Update",
        highlights: [
            "The Wither, witches, bats, and command blocks were introduced.",
            "Anvils, item frames, carrots, and potatoes added new ways to build and craft."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.4"
    },
    {
        version: "1.5",
        date: "March 2013",
        era: "major",
        title: "Redstone Update",
        highlights: [
            "Hoppers, comparators, droppers, and daylight sensors expanded automation.",
            "Weighted pressure plates and trapped chests added more redstone tools."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.5"
    },
    {
        version: "1.6",
        date: "July 2013",
        era: "major",
        title: "Horse Update",
        highlights: [
            "Horses, donkeys, and mules brought rideable travel.",
            "Leads, carpets, and hardened clay expanded building and utility."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.6"
    },
    {
        version: "1.7",
        date: "October 2013",
        era: "major",
        title: "The Update that Changed the World",
        highlights: [
            "Many new biomes and a wider range of landscapes reshaped world generation.",
            "Stained glass and new fishing mechanics added more ways to build and explore."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.7"
    },
    {
        version: "1.8",
        date: "September 2014",
        era: "major",
        title: "Bountiful Update",
        highlights: [
            "Ocean monuments, guardians, rabbits, and new stone types expanded exploration.",
            "Banners, armor stands, slime blocks, and spectator mode arrived."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.8"
    },
    {
        version: "1.9",
        date: "February 2016",
        era: "major",
        title: "Combat Update",
        highlights: [
            "Shields, dual wielding, and a redesigned combat system changed battles.",
            "End cities, shulkers, and Elytra opened up new endgame exploration."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.9"
    },
    {
        version: "1.10",
        date: "June 2016",
        era: "major",
        title: "Frostburn Update",
        highlights: [
            "Polar bears, strays, and husks added new cold- and desert-region threats.",
            "Magma blocks, fossils, and structure blocks expanded the world and building tools."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.10"
    },
    {
        version: "1.11",
        date: "November 2016",
        era: "major",
        title: "Exploration Update",
        highlights: [
            "Woodland mansions, illagers, and llamas brought new exploration challenges.",
            "Shulker boxes and the Totem of Undying added valuable adventure rewards."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.11"
    },
    {
        version: "1.12",
        date: "June 2017",
        era: "major",
        title: "World of Color Update",
        highlights: [
            "Concrete, glazed terracotta, and updated colors widened the building palette.",
            "Parrots, the recipe book, and advancements refreshed survival and progression."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.12"
    },
    {
        version: "1.13",
        date: "July 2018",
        era: "major",
        title: "Update Aquatic",
        highlights: [
            "Oceans gained swimming, coral reefs, shipwrecks, and underwater ruins.",
            "Dolphins, turtles, drowned, and tridents made aquatic exploration feel new."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.13"
    },
    {
        version: "1.14",
        date: "April 2019",
        era: "major",
        title: "Village & Pillage",
        highlights: [
            "Villages were redesigned, and pillagers brought raids to the Overworld.",
            "Foxes, scaffolding, campfires, and bamboo added new life and utility."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.14"
    },
    {
        version: "1.15",
        date: "December 2019",
        era: "major",
        title: "Buzzy Bees",
        highlights: [
            "Bees pollinate flowers and return honey to their nests.",
            "Honey bottles, honeycomb, and honey blocks brought new crafting and redstone uses."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.15"
    },
    {
        version: "1.16",
        date: "June 2020",
        era: "major",
        title: "Nether Update",
        highlights: [
            "The Nether gained new biomes, piglins, hoglins, striders, and bastion remnants.",
            "Netherite became a powerful new equipment tier."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.16"
    },
    {
        version: "1.17",
        date: "June 2021",
        era: "major",
        title: "Caves & Cliffs: Part I",
        highlights: [
            "Axolotls, goats, and glow squids joined the world.",
            "Copper, amethyst geodes, spyglasses, and lightning rods arrived."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.17"
    },
    {
        version: "1.18",
        date: "November 2021",
        era: "major",
        title: "Caves & Cliffs: Part II",
        highlights: [
            "Overworld terrain generation was overhauled with larger mountains and caves.",
            "World height expanded upward and downward, with lush caves and dripstone caves."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.18"
    },
    {
        version: "1.19",
        date: "June 2022",
        era: "major",
        title: "The Wild Update",
        highlights: [
            "The deep dark, ancient cities, and the Warden added a dangerous underground frontier.",
            "Mangrove swamps, frogs, tadpoles, allays, and mud brought new life and materials."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.19"
    },
    {
        version: "1.20",
        date: "June 2023",
        era: "major",
        title: "Trails & Tales",
        highlights: [
            "Archaeology, the sniffer, camels, and cherry groves encouraged new adventures.",
            "Armor trims, bamboo building blocks, and chiseled bookshelves expanded customization."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.20"
    },
    {
        version: "1.21",
        date: "June 13, 2024",
        era: "major",
        title: "Tricky Trials",
        highlights: [
            "Trial chambers, trial spawners, the Breeze, and the Bogged added combat challenges.",
            "The crafter, mace, and new copper and tuff blocks expanded building and automation."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.21"
    },
    {
        version: "1.21.2",
        date: "October 22, 2024",
        era: "drop",
        title: "Bundles of Bravery",
        highlights: [
            "Bundles offered a new way to organize mixed stacks of inventory items.",
            "Banner patterns and item rarity presentation were expanded."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.21.2"
    },
    {
        version: "1.21.4",
        date: "December 3, 2024",
        era: "drop",
        title: "The Garden Awakens",
        highlights: [
            "The Pale Garden biome introduced pale oak trees and the eerie Creaking.",
            "Resin and the Creaking Heart added new materials and survival discoveries."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.21.4"
    },
    {
        version: "1.21.5",
        date: "March 25, 2025",
        era: "drop",
        title: "Spring to Life",
        highlights: [
            "Warm- and cold-climate variants gave pigs, cows, and chickens new looks.",
            "Wildflowers, leaf litter, firefly bushes, and other ambient plants filled out biomes."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.21.5"
    },
    {
        version: "1.21.6",
        date: "June 17, 2025",
        era: "drop",
        title: "Chase the Skies",
        highlights: [
            "The Happy Ghast became a friendly, rideable way to travel through the skies.",
            "Harnesses, craftable saddles, and a player locator bar supported exploration."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.21.6"
    },
    {
        version: "1.21.9",
        date: "September 30, 2025",
        era: "drop",
        title: "The Copper Age",
        highlights: [
            "Copper golems, copper chests, shelves, and additional copper blocks arrived.",
            "Copper tools and armor created a new equipment tier between stone and iron."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.21.9"
    },
    {
        version: "1.21.11",
        date: "December 9, 2025",
        era: "drop",
        title: "Mounts of Mayhem",
        highlights: [
            "Spears and new mounted enemies changed combat on the move.",
            "Nautiluses, zombie nautiluses, camel husks, and new mount armor expanded travel."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_1.21.11"
    },
    {
        version: "26.1",
        date: "March 24, 2026",
        era: "drop",
        title: "Tiny Takeover",
        highlights: [
            "Baby mob models and textures were refreshed across the game.",
            "The golden dandelion arrived, and name tags became craftable."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_26.1"
    },
    {
        version: "26.2",
        date: "June 16, 2026",
        era: "drop",
        title: "Chaos Cubed",
        highlights: [
            "Sulfur caves brought sulfur cubes, sulfur, cinnabar, and new building variants.",
            "An experimental Vulkan renderer and an in-game friends list were added."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_26.2"
    },
    {
        version: "26.3",
        date: "September 15, 2026",
        era: "drop",
        title: "Wilderness Bound",
        highlights: [
            "The dappled forest introduced poplar trees, red shrubs, and shelf mushrooms.",
            "Abandoned camps, cushions, straw beds, and new stairs and slabs expanded building."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_26.3"
    },
    {
        version: "26.4",
        date: "December 8, 2026",
        era: "drop",
        title: "Deep Freeze",
        highlights: [
            "Ice caves, icicles, ice crystals, brittle ice, and frostbites brought a frozen frontier.",
            "The Freezing effect and new calcite, packed-ice, and snow building sets were added."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_26.4"
    },
    {
        version: "26.4.1",
        date: "December 17, 2026",
        era: "hotfix",
        title: "Latest hotfix",
        latest: true,
        highlights: [
            "Worlds with larger file sizes can be uploaded to Realms.",
            "Bug fixes and stability improvements."
        ],
        link: "https://minecraft.wiki/w/Java_Edition_26.4.1"
    }
];

const timeline = document.querySelector("#history-timeline");
const searchInput = document.querySelector("#history-search");
const countElement = document.querySelector("#history-count");
const emptyState = document.querySelector("#history-empty");
const filterButtons = [...document.querySelectorAll(".history-filter")];
let activeEra = "all";

function createMilestoneCard(milestone) {
    const entry = document.createElement("article");
    entry.className = "history-entry";

    const date = document.createElement("p");
    date.className = "history-date";
    date.textContent = milestone.date;

    const card = document.createElement("div");
    card.className = `history-card${milestone.latest ? " history-card-latest" : ""}`;

    const topLine = document.createElement("div");
    topLine.className = "history-card-topline";
    const version = document.createElement("span");
    version.className = "history-version";
    version.textContent = milestone.version;
    const era = document.createElement("span");
    era.className = "history-era";
    era.textContent = {
        early: "Early development",
        major: "Full release",
        drop: "Game drop",
        hotfix: "Hotfix"
    }[milestone.era];
    topLine.append(version, era);

    if (milestone.latest) {
        const latest = document.createElement("span");
        latest.className = "history-latest";
        latest.textContent = "LATEST";
        topLine.append(latest);
    }

    const heading = document.createElement("h3");
    heading.textContent = milestone.title;
    const highlights = document.createElement("ul");
    highlights.className = "history-highlights";
    for (const text of milestone.highlights) {
        const item = document.createElement("li");
        item.textContent = text;
        highlights.append(item);
    }

    const link = document.createElement("a");
    link.className = "history-source-link";
    link.href = milestone.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Read version details";
    link.setAttribute("aria-label", `Read Minecraft Wiki details for ${milestone.version}`);

    card.append(topLine, heading, highlights, link);
    entry.append(date, card);
    return entry;
}

function renderTimeline() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const filtered = milestones.filter((milestone) => {
        const matchesEra = activeEra === "all" || milestone.era === activeEra;
        const searchableText = [
            milestone.version,
            milestone.date,
            milestone.title,
            ...milestone.highlights
        ].join(" ").toLocaleLowerCase();
        return matchesEra && searchableText.includes(query);
    });

    timeline.replaceChildren(...filtered.map(createMilestoneCard));
    countElement.textContent = `${filtered.length} ${filtered.length === 1 ? "milestone" : "milestones"}`;
    emptyState.hidden = filtered.length > 0;
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeEra = button.dataset.era;
        filterButtons.forEach((filter) => {
            const selected = filter === button;
            filter.classList.toggle("selected", selected);
            filter.setAttribute("aria-pressed", selected.toString());
        });
        renderTimeline();
    });
});

searchInput.addEventListener("input", renderTimeline);
document.addEventListener("keydown", (event) => {
    if (event.key === "/" && document.activeElement !== searchInput) {
        event.preventDefault();
        searchInput.focus();
    }
    if (event.key === "Escape" && document.activeElement === searchInput) {
        searchInput.value = "";
        renderTimeline();
        searchInput.blur();
    }
});

renderTimeline();
