// Every outline at once, for the build. In the browser, lib/maps-load.ts fetches only what a page shows.
import us from "./maps-us.json";
import world from "./maps-world.json";
import { MAPS, type MapData } from "./sheets/maps";

Object.assign(MAPS, us as unknown as Record<string, MapData>, world as unknown as Record<string, MapData>);
