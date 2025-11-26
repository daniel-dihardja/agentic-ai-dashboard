"use client";

import Chatbot from "@/components/chatbot";
import { Dashboard } from "@/components/dashboard";

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 h-screen">
      <section className="p-0 bg-background md:col-span-1 border-r">
        <Chatbot
          onToolOutput={(toolName, result) => {
            console.log("Tool invoked:", toolName);
            console.log("Tool result:", result);
          }}
          debug={true}
        />
      </section>

      <section className="p-6 md:col-span-2 bg-background overflow-auto border w-full scrollbar-thin">
        <Dashboard />
      </section>
    </div>
  );
}
