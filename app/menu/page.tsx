import Menu from "@/components/Menu";
import { getMenu } from "@/lib/api";

export const metadata = { title: "Menu" };

export default async function Page() {
  return <Menu data={await getMenu()} />;
}
