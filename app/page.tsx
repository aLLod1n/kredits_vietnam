import Hero from "@/components/section/Hero";
import Feature from "@/components/section/Feature";
import BankList from "@/components/section/BankList";
import BestOffers from "@/components/section/BestOffers";
import TopBanks from "@/components/section/TopBanks";

export default function Home() {
  return (
    <>
      <Hero />
      <BankList />
      <BestOffers />
      <TopBanks />
      <Feature />
    </>
  );
}
