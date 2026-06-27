import Hero from "@/components/hero/Hero";
import BentoGrid from "@/components/projects/BentoGrid";
import Timeline from "@/components/experience/Timeline";

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen bg-transparent">
      <Hero />
      <BentoGrid />
      <Timeline />
    </main>
  );
}
