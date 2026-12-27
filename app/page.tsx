"use client";
import { useState } from "react";
import CloudBackdrop from "@/components/CloudBackdrop";
import Details from "@/components/Details";
import { ScrollAids } from "@/components/Extras";
import Agent from "@/components/Agent";
import Header from "@/components/Header";
import ReelHalo from "@/components/ReelHalo";
export default function Page() {
  const [night, setNight] = useState(true);
  const contact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  return (
    <main className={night ? "text-white" : "text-[#1b2045]"}>
      <CloudBackdrop night={night} />
      <Header night={night} onToggle={() => setNight(!night)} />
      <ReelHalo night={night} onContact={contact} />
      <Details />
      <ScrollAids />
      <Agent />
    </main>
  );
}
