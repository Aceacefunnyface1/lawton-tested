export type GuideProduct = {
  name: string;
  bullets: string[];
  whyItWorks: string;
  affiliatePlaceholder: string;
  amazonUrl: string;
};

export type Guide = {
  slug: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  intro: string;
  cardSummary: string;
  metaDescription: string;
  problems: string[];
  products: [GuideProduct, GuideProduct, GuideProduct];
};

function buildAmazonSearchUrl(query: string) {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}`;
}

function buildPlaceholder(name: string) {
  return `AFFILIATE_LINK_${name
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_|_$/g, "")}`;
}

function product(
  name: string,
  bullets: string[],
  whyItWorks: string,
): GuideProduct {
  return {
    name,
    bullets,
    whyItWorks,
    affiliatePlaceholder: buildPlaceholder(name),
    amazonUrl: buildAmazonSearchUrl(name),
  };
}

export const guides: Guide[] = [
  {
    slug: "allergy-relief",
    title: "Allergy Relief for Dust and Pollen Season",
    shortTitle: "Allergy Relief",
    categoryLabel: "Dust and Allergies",
    intro:
      "Between red dirt, spring pollen, and dry wind, Lawton allergies can hit hard fast. These picks help cut down indoor irritation and make bad air days easier to manage.",
    cardSummary:
      "Simple picks for pollen, dry air, and that constant dusty-house feeling.",
    metaDescription:
      "Lawton allergy relief guide with practical product picks for dust, pollen, and sinus irritation.",
    problems: ["Dust", "Pollen", "Sinus pressure"],
    products: [
      product(
        "Claritin 24 Hour",
        [
          "Once-daily antihistamine for common indoor and outdoor allergy symptoms",
          "Useful when dusty wind and pollen spikes make breathing miserable",
          "Easy starting point for day-to-day symptom control",
        ],
        "Lawton gets plenty of dry wind and airborne junk, so a steady daily allergy tablet can help take the edge off before symptoms snowball.",
      ),
      product(
        "LEVOIT Core 300 Air Purifier",
        [
          "Compact purifier designed for bedrooms and smaller living spaces",
          "Helps reduce airborne dust, dander, and fine particles indoors",
          "Good fit for apartments, bedrooms, and pet-heavy homes",
        ],
        "When the dust outside keeps finding its way inside, an air purifier can make a bedroom or main living area feel much easier to tolerate overnight.",
      ),
      product(
        "Vicks Sinus Inhaler",
        [
          "Warm steam can feel soothing during sinus pressure flare-ups",
          "Simple at-home option for congestion-heavy days",
          "Pairs well with other basic allergy routines",
        ],
        "Dry air and dust can leave your sinuses feeling scorched. A steam option gives some people quick relief when Oklahoma air gets especially rough.",
      ),
    ],
  },
  {
    slug: "bug-tick-yard-sprays",
    title: "Bug and Tick Yard Sprays That Make Backyard Time Easier",
    shortTitle: "Bug & Tick Yard Sprays",
    categoryLabel: "Bugs and Yard Care",
    intro:
      "Heat, grass, pets, and standing water can turn a Lawton yard into bug central. These picks help you cut down on fleas, ticks, and crawling pests where people actually hang out.",
    cardSummary:
      "Backyard help for ticks, fleas, and the general bug takeover that hits with warmer weather.",
    metaDescription:
      "Lawton guide to bug and tick yard sprays with picks for fleas, ticks, and perimeter defense.",
    problems: ["Fleas", "Ticks", "Yard bugs"],
    products: [
      product(
        "Wondercide Yard Spray",
        [
          "Made for outdoor flea, tick, and mosquito control",
          "Attaches to a hose for easier yard coverage",
          "Useful for pet households trying to get ahead of seasonal bug pressure",
        ],
        "If dogs are in and out of the yard all day, a yard-focused spray can help reduce the bug load before it gets tracked straight into the house.",
      ),
      product(
        "Ortho Home Defense",
        [
          "Popular perimeter treatment for common crawling insects",
          "Works well along entry points, garages, and foundation lines",
          "Good backup when bugs keep crossing from outside to inside",
        ],
        "Lawton bug problems often start outside and move in. A perimeter spray helps create a simple first line of defense around doors, cracks, and garage edges.",
      ),
      product(
        "OFF Deep Woods",
        [
          "Portable personal bug repellent for outdoor work and evening use",
          "Useful when mowing, trimming, or cleaning up brush",
          "Easy option to keep in a truck, tackle box, or yard bin",
        ],
        "Sometimes the fix is just something that works fast while you are outside. This is the practical grab-and-go option for buggy evenings and overgrown areas.",
      ),
    ],
  },
  {
    slug: "storm-prep",
    title: "Storm Prep for Outages, High Wind, and Fast-Moving Weather",
    shortTitle: "Storm Prep",
    categoryLabel: "Storms and Safety",
    intro:
      "Lawton storms can knock power out fast and leave you scrambling in the dark. These picks cover a few of the basics that matter when weather starts moving your way.",
    cardSummary:
      "Backup power, reliable light, and a little extra readiness before the weather turns.",
    metaDescription:
      "Lawton storm prep guide with product picks for power outages, emergency lighting, and severe weather readiness.",
    problems: ["Outages", "Wind", "Emergency prep"],
    products: [
      product(
        "Jackery Explorer 300",
        [
          "Portable power station for phones, lights, and small essentials",
          "Useful for short outages and emergency charging",
          "Simple option when you do not need a full generator",
        ],
        "For short outages or apartment living, a portable battery can be the easiest way to keep phones, radios, and a few basics going without overcomplicating things.",
      ),
      product(
        "Westinghouse Generator",
        [
          "Backup power option for longer outages and heavier needs",
          "Better fit for people preparing for serious storm disruption",
          "Can cover more than a small battery station when power stays out",
        ],
        "When storms hit hard enough to leave whole stretches of town waiting, having a generator in the plan can make food, cooling, and basic routines much easier to manage.",
      ),
      product(
        "GearLight Flashlights",
        [
          "Straightforward LED flashlights for cars, closets, and storm kits",
          "Good to keep spread around the house before you need them",
          "Useful for checking panels, yards, and dark rooms during outages",
        ],
        "You do not want to go hunting for light after the power is already out. A dependable flashlight set is one of the easiest wins in storm prep.",
      ),
    ],
  },
  {
    slug: "yard-cleanup",
    title: "Yard Cleanup Tools for Wind, Leaves, and Fast Regrowth",
    shortTitle: "Yard Cleanup",
    categoryLabel: "Outdoor Cleanup",
    intro:
      "Yard work in Lawton is not just mowing. Wind-blown debris, fast regrowth, and storm mess can pile up quick, so these are the types of tools that make cleanup less brutal.",
    cardSummary:
      "A practical starter set for leaf piles, limbs, and rough cleanup days.",
    metaDescription:
      "Lawton yard cleanup guide with product picks for leaves, branches, and protective gear.",
    problems: ["Leaves", "Branches", "Cleanup"],
    products: [
      product(
        "Greenworks Blower",
        [
          "Useful for quick cleanup after windy days or mowing",
          "Good for patios, driveways, and hard-to-rake corners",
          "Helps move dust, leaves, and light debris fast",
        ],
        "When wind keeps restacking debris in the same spots, a blower is often the fastest way to stay ahead of it instead of dragging out a full cleanup every time.",
      ),
      product(
        "Fiskars Lopper",
        [
          "Helpful for cutting back smaller limbs and stubborn overgrowth",
          "Useful after storms, fence-line cleanup, or general trimming",
          "Makes branch work more manageable than hacking at it with the wrong tool",
        ],
        "Lawton yards can get overgrown fast, especially around fences and tree lines. A solid lopper covers a lot of cleanup without needing powered equipment.",
      ),
      product(
        "Ironclad Gloves",
        [
          "Protective work gloves for brush, limbs, and rough debris",
          "Useful when handling thorny growth, storm junk, or broken branches",
          "A simple upgrade over using bare hands for cleanup jobs",
        ],
        "Cleanup gets more annoying when every task includes splinters, scratches, or blisters. Good gloves are cheap insurance for regular yard work.",
      ),
    ],
  },
  {
    slug: "generators",
    title: "Generator Options for Home Backup and Short Outages",
    shortTitle: "Generators",
    categoryLabel: "Backup Power",
    intro:
      "Power outages hit differently when the heat is up and the fridge is full. This page keeps generator choices simple, from larger gas backup to smaller portable power.",
    cardSummary:
      "Backup power options for bigger outages, smaller essentials, and in-between needs.",
    metaDescription:
      "Lawton generator guide with backup power options for outages during storms and extreme heat.",
    problems: ["Power outages", "Heat", "Backup planning"],
    products: [
      product(
        "Westinghouse WGen7500",
        [
          "Higher-capacity generator for more demanding backup needs",
          "Designed for homes that need more than basic charging",
          "Stronger option for storm season planning",
        ],
        "If your outage plan involves refrigerators, fans, and more than a few basics, a larger generator is usually where the conversation needs to start.",
      ),
      product(
        "Jackery Explorer 500",
        [
          "Portable battery power for small devices and short-term use",
          "Easier to store and move than a full generator",
          "Good for light emergency coverage and charging needs",
        ],
        "Not every outage calls for gas backup. A mid-size power station is often enough for phones, tablets, and a few essentials when the interruption is short.",
      ),
      product(
        "EcoFlow River",
        [
          "Compact portable power option for grab-and-go emergency use",
          "Helpful for charging smaller devices and running select low-draw items",
          "Fits people who want a lighter backup setup",
        ],
        "For renters, smaller households, or anyone easing into backup prep, this kind of portable unit can be a much more approachable first step.",
      ),
    ],
  },
  {
    slug: "cooling",
    title: "Cooling Picks for Hot Bedrooms, Stuffy Rooms, and Bad Airflow",
    shortTitle: "Cooling",
    categoryLabel: "Heat and Comfort",
    intro:
      "Lawton heat can turn bedrooms and back rooms into miserable spaces long before the day is over. These are the kinds of cooling products people look for when airflow is weak and the house will not settle down.",
    cardSummary:
      "Cooling help for bedrooms, apartments, and those extra-hot corners of the house.",
    metaDescription:
      "Lawton cooling guide with picks for fans and personal cooling products during Oklahoma heat.",
    problems: ["Heat", "Stuffy rooms", "Sleep comfort"],
    products: [
      product(
        "Dreo Tower Fan",
        [
          "Slim floor fan that works well in bedrooms and living spaces",
          "Useful for moving air without taking over the whole room",
          "A simple fix when central air needs some help",
        ],
        "A good tower fan can make a warm room feel more usable fast, especially at night when airflow matters as much as temperature.",
      ),
      product(
        "Arctic Air Pure Chill",
        [
          "Compact personal cooler for desks, side tables, or close-range use",
          "Useful for small-space relief when you just need a cooling boost nearby",
          "Often the kind of thing people try in offices or tight bedrooms",
        ],
        "Sometimes you do not need to cool the whole house. A small personal unit can help in the exact spot where you sit, sleep, or work.",
      ),
      product(
        "Chilipad Cube",
        [
          "Bed-focused cooling option aimed at sleeping more comfortably",
          "Useful for hot sleepers who overheat overnight",
          "Targets the place where heat can feel most frustrating",
        ],
        "When Oklahoma nights stay hot and the room never quite catches up, a bed cooling system can be more useful than just adding another fan across the room.",
      ),
    ],
  },
  {
    slug: "dog-itch-relief",
    title: "Dog Itch Relief for Allergies, Dry Skin, and Outdoor Irritants",
    shortTitle: "Dog Itch Relief",
    categoryLabel: "Pets and Skin Issues",
    intro:
      "Dust, grass, fleas, and heat can all make Lawton dogs miserable. These picks focus on simple support for itch-prone dogs without pretending one product fixes every cause.",
    cardSummary:
      "Practical itch relief ideas for dogs dealing with seasonal irritation and rough skin days.",
    metaDescription:
      "Lawton dog itch relief guide with product picks for allergy support, itch spray, and gentle shampoo.",
    problems: ["Dog allergies", "Itching", "Dry skin"],
    products: [
      product(
        "Zesty Paws Allergy",
        [
          "Supplement-style option often used for seasonal allergy support",
          "Appeals to dog owners looking for daily routine help",
          "Easy add-on for dogs dealing with recurring irritation",
        ],
        "When a dog is dealing with seasonal flare-ups, owners usually want something simple they can use consistently instead of only reacting when things get worse.",
      ),
      product(
        "Vet Formula Itch Spray",
        [
          "Topical spray aimed at quick spot relief for itchy skin",
          "Helpful when paws, belly, or hot spots need direct attention",
          "Useful as a between-bath option",
        ],
        "Outdoor irritants do not always wait for bath day. A spray can be the easy, immediate option when a dog comes in already scratching.",
      ),
      product(
        "Wahl Oatmeal Shampoo",
        [
          "Gentle oatmeal-based shampoo for itchy or dry-feeling skin",
          "Useful for dogs that need a calmer bath routine",
          "A simple basic to keep around during allergy season",
        ],
        "Grass, dust, and general outdoor grime build up fast. A mild shampoo gives you a straightforward reset without making a rough skin day even rougher.",
      ),
    ],
  },
];

export function getGuideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
