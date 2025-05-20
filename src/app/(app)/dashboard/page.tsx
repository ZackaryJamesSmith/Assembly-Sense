import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, BarChart3, Bot, BrainCircuit, Briefcase, CalendarClock, Cpu, HelpCircle, LayoutDashboard, Warehouse, Wrench } from "lucide-react";

const features = [
  { name: "Predictive Maintenance", icon: Wrench, href: "/app/predictive-maintenance", description: "Anticipate equipment failures." },
  { name: "Automated Scheduling", icon: CalendarClock, href: "/app/automated-scheduling", description: "Optimize production schedules." },
  { name: "3D Factory View", icon: Warehouse, href: "/app/factory-view", description: "Visualize your factory floor." },
  { name: "Performance Monitoring", icon: BarChart3, href: "/app/performance-monitoring", description: "Track key performance indicators." },
  { name: "Specialized Automation", icon: Cpu, href: "/app/specialized-automation", description: "Automate common tasks." },
  { name: "Business Management", icon: Briefcase, href: "/app/business-management", description: "Streamline complex operations." },
  { name: "AI Chat Assistant", icon: Bot, href: "/app/ai-chat", description: "Get answers from AI." },
  { name: "Scenario Simulator", icon: BrainCircuit, href: "/app/scenario-simulator", description: "Simulate upgrade benefits." },
  { name: "Tutorials & Help", icon: HelpCircle, href: "/app/tutorials", description: "Learn about app features." },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">Welcome to NexusFactoryAI</CardTitle>
          <CardDescription className="text-lg">
            Your AI-powered solution for optimizing manufacturing operations. Explore the features below to get started.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p>
            NexusFactoryAI leverages cutting-edge artificial intelligence to provide predictive insights, automate complex processes, and enhance overall operational efficiency. Navigate through the modules using the sidebar or the quick links below.
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Card key={feature.name} className="hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xl font-medium text-primary">
                {feature.name}
              </CardTitle>
              <feature.icon className="h-6 w-6 text-accent" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">{feature.description}</p>
              <Link href={feature.href} passHref>
                <Button variant="outline" className="w-full">
                  Go to {feature.name} <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
