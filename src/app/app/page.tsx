import { HomeHeader } from "@/components/app/HomeHeader";
import { TemplateFeed } from "@/components/app/TemplateFeed";

export default function AppHome() {
  return (
    <>
      <HomeHeader />
      <TemplateFeed showChips timeAware />
    </>
  );
}
