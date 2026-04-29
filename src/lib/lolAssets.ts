export const DDRAGON_VERSION =
  process.env.NEXT_PUBLIC_DDRAGON_VERSION ?? "16.9.1";

const DDRAGON_CDN = "https://ddragon.leagueoflegends.com";

const championKeyMap: Record<string, string> = {
  "Kai'Sa": "Kaisa",
  "Lee Sin": "LeeSin",
  "Jarvan IV": "JarvanIV",
  "Kha'Zix": "Khazix",
  "Kog'Maw": "KogMaw",
  "LeBlanc": "Leblanc",
  "Master Yi": "MasterYi",
  "Miss Fortune": "MissFortune",
  "Nunu & Willump": "Nunu",
  "Rek'Sai": "RekSai",
  "Renata Glasc": "Renata",
  "Tahm Kench": "TahmKench",
  "Twisted Fate": "TwistedFate",
  "Vel'Koz": "Velkoz",
  "Wukong": "MonkeyKing",
  "Xin Zhao": "XinZhao"
};

const itemImageMap: Record<string, string> = {
  Boots: "3006",
  Cleaver: "3071",
  Control: "2055",
  Eclipse: "6692",
  Guinsoo: "3124",
  Horizon: "4628",
  Infinity: "3031",
  "Jak'Sho": "6665",
  "Knight's Vow": "3109",
  Kraken: "6672",
  Locket: "3190",
  Luden: "6655",
  Manamune: "3004",
  Nashor: "3115",
  Oracle: "3364",
  Rabadon: "3089",
  Serylda: "6694",
  Shadowflame: "4645",
  Shurelya: "2065",
  Sterak: "3053",
  Sunfire: "3068",
  Sundered: "6610",
  Thornmail: "3075",
  Trinity: "3078",
  Void: "3135",
  Wardstone: "4643",
  Zeal: "3086",
  Zhonya: "3157"
};

const spellImageMap: Record<string, string> = {
  Barrier: "SummonerBarrier",
  Clarity: "SummonerMana",
  Cleanse: "SummonerBoost",
  Exhaust: "SummonerExhaust",
  Flash: "SummonerFlash",
  Ghost: "SummonerHaste",
  Heal: "SummonerHeal",
  Ignite: "SummonerDot",
  Smite: "SummonerSmite",
  Teleport: "SummonerTeleport"
};

const runeImageMap: Record<string, string> = {
  Comet: "Styles/7202_Sorcery.png",
  Domination: "Styles/7200_Domination.png",
  Electro: "Styles/7200_Domination.png",
  Fleet: "Styles/7201_Precision.png",
  Inspiration: "Styles/7203_Whimsy.png",
  Lethal: "Styles/7201_Precision.png",
  Precision: "Styles/7201_Precision.png",
  Resolve: "Styles/7204_Resolve.png",
  Sorcery: "Styles/7202_Sorcery.png"
};

export function championKey(championName: string) {
  return championKeyMap[championName] ?? championName.replace(/[^A-Za-z0-9]/g, "");
}

export function championIconUrl(championName: string) {
  return `${DDRAGON_CDN}/cdn/${DDRAGON_VERSION}/img/champion/${championKey(
    championName
  )}.png`;
}

export function championSplashUrl(championName: string) {
  return `${DDRAGON_CDN}/cdn/img/champion/splash/${championKey(championName)}_0.jpg`;
}

export function profileIconUrl(profileIconId: number) {
  return `${DDRAGON_CDN}/cdn/${DDRAGON_VERSION}/img/profileicon/${profileIconId}.png`;
}

export function itemIconUrl(name: string) {
  if (/^\d+$/.test(name)) {
    return `${DDRAGON_CDN}/cdn/${DDRAGON_VERSION}/img/item/${name}.png`;
  }

  const itemId = itemImageMap[name];
  return itemId ? `${DDRAGON_CDN}/cdn/${DDRAGON_VERSION}/img/item/${itemId}.png` : null;
}

export function spellIconUrl(name: string) {
  const spellId = spellImageMap[name];
  return spellId
    ? `${DDRAGON_CDN}/cdn/${DDRAGON_VERSION}/img/spell/${spellId}.png`
    : null;
}

export function runeIconUrl(name: string) {
  const runePath = runeImageMap[name];
  return runePath ? `${DDRAGON_CDN}/cdn/img/perk-images/${runePath}` : null;
}

export function gameAssetUrl(name: string) {
  return spellIconUrl(name) ?? runeIconUrl(name) ?? itemIconUrl(name);
}

export type LaneRole = "top" | "jungle" | "middle" | "bottom" | "utility";

export function laneRoleIconUrl(role: LaneRole) {
  return `https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/svg/position-${role}-light.svg`;
}

const rankedTiers = new Set([
  "iron",
  "bronze",
  "silver",
  "gold",
  "platinum",
  "emerald",
  "diamond",
  "master",
  "grandmaster",
  "challenger"
]);

export function rankedEmblemUrl(tier: string) {
  const normalizedTier = tier.trim().toLowerCase();

  if (!rankedTiers.has(normalizedTier)) {
    return null;
  }

  return `https://raw.communitydragon.org/latest/plugins/rcp-fe-lol-static-assets/global/default/ranked-emblem/emblem-${normalizedTier}.png`;
}
