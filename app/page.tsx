import dynamic from "next/dynamic";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import { BubbleBurst, ScrollBubbles } from "./components/BubbleEffects";

/* Lazy-load below-the-fold sections for faster initial paint */
const Details = dynamic(() => import("./components/Details"), {
  loading: () => (
    <div className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto h-96 rounded-2xl bg-white/[0.02] animate-pulse" />
    </div>
  ),
});

const Prizes = dynamic(() => import("./components/Prizes"), {
  loading: () => (
    <div className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto h-96 rounded-2xl bg-white/[0.02] animate-pulse" />
    </div>
  ),
});

const Inspiration = dynamic(() => import("./components/Inspiration"), {
  loading: () => (
    <div className="py-24 md:py-32 px-6 md:px-8">
      <div className="max-w-6xl mx-auto h-96 rounded-2xl bg-white/[0.02] animate-pulse" />
    </div>
  ),
});

const Footer = dynamic(() => import("./components/Footer"), {
  loading: () => null,
});

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050508] text-white">
      <BubbleBurst />
      <ScrollBubbles />
      <Navbar />
      <main>
        <Hero />
        <Details />
        <Prizes />
        <Inspiration />
      </main>
      <Footer />
    </div>
  );
}
