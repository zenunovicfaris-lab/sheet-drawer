import { MAPS, type MapData } from "./sheets/maps";

/** Which outlines a kind of sheet needs, if any. */
export const mapFor = (kind: string) => (kind === "usmap" ? "us" : kind === "worldmap" || kind === "region" ? "world" : undefined);
/** Fetches them in the browser. Only map pages call this. */
export async function loadMap(id: "us" | "world") {
  const data = id === "us" ? await import("./maps-us.json") : await import("./maps-world.json");
  Object.assign(MAPS, data.default as unknown as Record<string, MapData>);
}
