"use client";
import { useState, type FormEvent, useRef, useEffect } from "react";
import { provideTutorialAssistance, type ProvideTutorialAssistanceInput, type ProvideTutorialAssistanceOutput } from "@/ai/flows/provide-tutorial-assistance";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Loader2, Send, User, Bot, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface TutorialMessage {
  id: string;
  type: "user" | "bot";
  text: string;
}

export default function TutorialAssistanceClient() {
  const [question, setQuestion] = useState<string>("");
  const [messages, setMessages] = useState<TutorialMessage[]>([
    {
      id: "initial",
      type: "bot",
      text: "Welcome to NexusFactoryAI! How can I help you understand the app features today? For example, you can ask 'How do I use predictive maintenance?' or 'Explain automated scheduling.'",
    },
  ]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
     if (scrollAreaRef.current) {
      const scrollViewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
      if (scrollViewport) {
        scrollViewport.scrollTop = scrollViewport.scrollHeight;
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!question.trim()) return;

    const userMessage: TutorialMessage = { id: Date.now().toString(), type: "user", text: question };
    setMessages(prev => [...prev, userMessage]);
    const currentQuestion = question;
    setQuestion("");
    setIsLoading(true);
    
    try {
      const input: ProvideTutorialAssistanceInput = { question: currentQuestion };
      const output = await provideTutorialAssistance(input);
      const botMessage: TutorialMessage = { id: (Date.now() + 1).toString(), type: "bot", text: output.answer };
      setMessages(prev => [...prev, botMessage]);
    } catch (e) {
      const errorMessage: TutorialMessage = { id: (Date.now() + 1).toString(), type: "bot", text: e instanceof Error ? e.message : "An unknown error occurred answering your tutorial question." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-lg w-full h-[calc(100vh-12rem)] flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HelpCircle className="h-6 w-6 text-primary" />
          In-App Tutorial Assistant
        </CardTitle>
        <CardDescription>
          Ask questions about app features and how to use them.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 overflow-hidden p-0">
        <ScrollArea className="h-full p-4" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex items-end gap-2",
                  msg.type === "user" ? "justify-end" : "justify-start"
                )}
              >
                {msg.type === "bot" && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "max-w-[70%] rounded-lg px-4 py-2 text-sm shadow",
                    msg.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {msg.text}
                </div>
                {msg.type === "user" && (
                  <Avatar className="h-8 w-8">
                     <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
             {isLoading && (
               <div className="flex items-end gap-2 justify-start">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
                  </Avatar>
                  <div className="max-w-[70%] rounded-lg px-4 py-2 text-sm shadow bg-muted text-muted-foreground">
                    <Loader2 className="h-5 w-5 animate-spin" />
                  </div>
               </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter className="border-t p-4">
        <form onSubmit={handleSubmit} className="flex w-full items-center gap-2">
          <Input
            id="tutorial_question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask about a feature, e.g., 'How does scheduling work?'"
            autoComplete="off"
            disabled={isLoading}
          />
          <Button type="submit" disabled={isLoading || !question.trim()} size="icon">
            <Send className="h-4 w-4" />
            <span className="sr-only">Ask</span>
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
