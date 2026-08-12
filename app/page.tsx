"use client";

import { useState } from "react";

import WelcomeExperience from "./components/WelcomeExperience";
import Hero from "./components/Hero";
import InvitationDetails from "./components/InvitationDetails";
import FinaleSection from "./components/FinaleSection";

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      {!entered ? (
        <WelcomeExperience onEnter={() => setEntered(true)} />
      ) : (
        <main className="overflow-x-hidden">
          <Hero />
          <InvitationDetails />
          <FinaleSection />
        </main>
      )}
    </>
  );
}