"use client";

import Chatbot from "@/components/chatbot";
import { Dashboard } from "@/components/dashboard";
import { KpiCardProps } from "@/components/kpi-card";
import { DashboardProvider, useDashboard } from "@/context/dashboard-context";

export default function Home() {
  return (
    <DashboardProvider>
      <HomeContent />
    </DashboardProvider>
  );
}

function HomeContent() {
  const { addKpiCard } = useDashboard();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 h-screen">
      {/* Chatbot Section */}
      <section className="p-0 bg-background md:col-span-1 border-r">
        <Chatbot
          api="api/agents/dashboard"
          debug={true}
          onToolOutput={(toolName, result) => {
            if (toolName === "generateKpiCard") {
              const { cards } = result as { cards: KpiCardProps[] };
              cards.forEach((card) => addKpiCard(card));
            }
          }}
        />
      </section>

      {/* Dashboard Section */}
      <section className="p-6 md:col-span-2 bg-background overflow-auto border w-full scrollbar-thin">
        <Dashboard />
      </section>
    </div>
  );
}
