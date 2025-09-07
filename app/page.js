'use client'

import CommunityFAQ from "./components/FAQ";
import FinalCTA from "./components/FinalCAT";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import OurTeam from "./components/OurTeam";
import Roadmap from "./components/Roadmap";
import Tokenomics from "./components/Tokenomics";
import TrustTransparency from "./components/Trust";

export default function Home() {
  return (
    <>
    <Hero />
    <Tokenomics />
    <Roadmap />
    <TrustTransparency />
    <OurTeam />
    <CommunityFAQ />
    <FinalCTA />
    <Footer />
    </>
  );
}
