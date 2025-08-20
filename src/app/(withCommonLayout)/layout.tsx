import Navbar from "@/components/Navbar";
import React from "react";

//? 40-8 Grouped routes for the same level layout

export default function layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex flex-col h-screen">
      <Navbar />
      <h1>Inside Route Group Layout</h1>
      <main>
        {/* <main className="container mx-auto max-w-7xl pt-16 px-6 flex-grow"> */}
        {children}
      </main>
    </div>
  );
}
