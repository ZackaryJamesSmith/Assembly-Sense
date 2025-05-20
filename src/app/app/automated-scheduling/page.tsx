import AutomatedSchedulingClient from "@/components/client/automated-scheduling-client";

export const metadata = {
  title: "Automated Scheduling | NexusFactoryAI",
  description: "Generate optimized production schedules using AI.",
};

export default function AutomatedSchedulingPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-foreground">Automated Scheduling</h1>
      <AutomatedSchedulingClient />
    </div>
  );
}
