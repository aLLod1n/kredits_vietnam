import Hero from "@/components/section/Hero";
import Feature from "@/components/section/Feature";
import Cradits from "@/components/section/Cradits";
import MicroCredits from "@/components/section/Microcredits";
import BestOffers from "@/components/section/BestOffers";
import TopBanks from "@/components/section/TopBanks";
import ApprovalSection from "@/components/section/ApprovalSection";
import FAQ1 from "@/components/section/FAQ1";
import Faq2 from "@/components/section/FAQ2";

export default function Home() {
  return (
    <>
      <Hero />
      <Cradits />
      <MicroCredits />
      <BestOffers />
      {/* <TopBanks /> */}
      <Feature />
      <ApprovalSection />
      <FAQ1 />
      <Faq2 />
    </>
  );
}
