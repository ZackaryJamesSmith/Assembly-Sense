import PredictiveMaintenanceClient from "@/components/client/predictive-maintenance-client";

export const metadata = {
  title: "Predictive Maintenance | NexusFactoryAI",
  description: "AI-powered predictive maintenance for your factory equipment.",
};

export default function PredictiveMaintenancePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-foreground">Predictive Maintenance</h1>
      <PredictiveMaintenanceClient />
    </div>
  );
}
