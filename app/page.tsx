import Chatbot from "@/components/chatbot";

export default function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 h-screen">
      {/* Dashboard (left side) */}
      <section className="p-6 border-r md:col-span-2 border-border bg-background overflow-auto">
        {/* Replace this with your actual dashboard content */}
        <div className="h-full flex items-center justify-center text-muted-foreground">
          Dashboard Area
        </div>
      </section>

      {/* Chat (right side) */}
      <section className="p-0 bg-background md:col-span-1">
        <Chatbot />
      </section>
    </div>
  );
}
