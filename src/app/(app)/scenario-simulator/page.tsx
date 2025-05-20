import ScenarioSimulatorClient from "@/components/client/scenario-simulator-client";

export const metadata = {
  title: "Scenario Simulator | NexusFactoryAI",
  description: "Simulate company upgrades and visualize potential benefits with advanced prediction algorithms.",
};

export default function ScenarioSimulatorPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-foreground">Scenario Simulator</h1>
      <ScenarioSimulatorClient />
    </div>
  );
}
