
"use client";
import { GridCell } from "@/components/GridCell";

export default function Home() {
  return (
    <main className="max-w-[1440px] mx-auto border-l border-foreground/10 min-h-screen">
      
      {/* 01. HERO SECTION */}
      <section className="grid grid-cols-12 w-full">
        <GridCell className="col-span-12 md:col-span-8">
          <span className="text-xs uppercase tracking-[0.2em] opacity-50">01 / Introduction</span>
          <h1 className="text-6xl md:text-9xl font-bold uppercase mt-12 mb-6 leading-[0.85] tracking-tighter">
            Suparna <br/> Dan
          </h1>
        </GridCell>
        
        <GridCell className="col-span-12 md:col-span-4 bg-[#222222] text-[#FAF3E1] flex items-end">
          <p className="text-xl leading-relaxed italic">
            CSE Undergraduate @ RCCIIT. <br/> 
            Bridging digital logic and premium brand aesthetics.
          </p>
        </GridCell>
      </section>

      {/* 02. TECH STACK */}
      <section className="grid grid-cols-12 w-full border-t border-foreground/20">
        <GridCell className="col-span-12 md:col-span-4">
          <h3 className="font-bold uppercase mb-6 text-sm tracking-widest">Core Engineering</h3>
          <ul className="space-y-3 text-lg opacity-80">
            <li>• C Programming</li>
            <li>• Digital Electronics</li>
            <li>• Semiconductors</li>
          </ul>
        </GridCell>

        <GridCell className="col-span-12 md:col-span-4">
          <h3 className="font-bold uppercase mb-6 text-sm tracking-widest">Cloud & Web</h3>
          <ul className="space-y-3 text-lg opacity-80">
            <li>• Google Cloud (GCP)</li>
            <li>• Next.js 15</li>
            <li>• Tailwind CSS v4</li>
          </ul>
        </GridCell>

        <GridCell className="col-span-12 md:col-span-4 border-r-0">
          <h3 className="font-bold uppercase mb-6 text-sm tracking-widest">Content & Design</h3>
          <ul className="space-y-3 text-lg opacity-80">
            <li>• Brand Architecture</li>
            <li>• YouTube: CIRCUIT IQ</li>
            <li>• Typography</li>
          </ul>
        </GridCell>
      </section>

    </main>
  );
}