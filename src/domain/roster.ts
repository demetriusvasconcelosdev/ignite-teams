export const hasPlayer = (
  players: { group: string; name: string }[],
  group: string,
  name: string,
) => players.some((v) => v.group === group && v.name === name.trim());
