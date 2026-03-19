import { Hero } from "@/components/sections/Hero";
import { Concept } from "@/components/sections/Concept";
import { Business } from "@/components/sections/Business";
import { Message } from "@/components/sections/Message";
import { MVV } from "@/components/sections/MVV";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      <Concept />
      <Business />
      <Message />
      <MVV />
      <CTA />
    </div>
  );
}
