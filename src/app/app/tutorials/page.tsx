import TutorialAssistanceClient from "@/components/client/tutorial-assistance-client";

export const metadata = {
  title: "Tutorials & Help | NexusFactoryAI",
  description: "Get assistance and learn about NexusFactoryAI features.",
};

export default function TutorialsPage() {
  return (
    <div className="h-full">
      {/* <h1 className="text-3xl font-bold mb-6 text-foreground">In-App Tutorials & Chatbot</h1> */}
      <TutorialAssistanceClient />
    </div>
  );
}
