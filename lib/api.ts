// The one door to menu data. Pages call this instead of importing the lists,
// so a database or API can replace the body later without touching the components.
import { drinks, foods, type Group } from "./menu";

export type MenuData = { drinks: Group[]; foods: Group[] };

export async function getMenu(): Promise<MenuData> {
  return { drinks, foods };
}
