import AiChatClient from "@/components/client/ai-chat-client";

export const metadata = {
  title: "AI Chat | NexusFactoryAI",
  description: "Chat with an AI assistant for manufacturing knowledge.",
};

export default function AiChatPage() {
  return (
    <div className="h-full">
      {/* The title is part of the AiChatClient component or can be added here if needed */}
      {/* <h1 className="text-3xl font-bold mb-6 text-foreground">AI Chat Assistant</h1> */}
      <AiChatClient />
    </div>
  );
}
