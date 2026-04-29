export type ParsedRiotId = {
  gameName: string;
  tagLine?: string;
};

export function parseRiotId(input: string): ParsedRiotId {
  const cleanInput = input.trim();
  const [gameName, ...tagParts] = cleanInput.split("#");
  const tagLine = tagParts.join("#").trim();

  return {
    gameName: gameName.trim(),
    tagLine: tagLine.length > 0 ? tagLine : undefined
  };
}

export function formatRiotId(gameName: string, tagLine?: string) {
  return tagLine ? `${gameName}#${tagLine}` : gameName;
}
