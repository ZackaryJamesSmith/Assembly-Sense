import SpecializedAutomationClient from "@/components/client/specialized-automation-client";

export const metadata = {
  title: "Specialized Automation | NexusFactoryAI",
  description: "Automate common manufacturing tasks with specialized AI.",
};

export default function SpecializedAutomationPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 text-foreground">Specialized Automation</h1>
      <SpecializedAutomationClient />
    </div>
  );
}
