import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ZoomIn, ZoomOut, RotateCcw, Maximize } from "lucide-react";

export const metadata = {
  title: "3D Factory View | NexusFactoryAI",
  description: "Interactive 3D visualization of your factory floor.",
};

export default function FactoryViewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-foreground">3D Factory View</h1>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Factory Floor Visualization</CardTitle>
          <CardDescription>
            Interact with a 3D model of your factory. (Placeholder visualization)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="aspect-video bg-muted rounded-md flex items-center justify-center relative overflow-hidden border border-border shadow-inner">
            <Image 
              src="https://placehold.co/800x450.png" 
              alt="Factory Layout Placeholder" 
              width={800} 
              height={450} 
              className="object-contain"
              data-ai-hint="factory layout blueprint"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <p className="text-background text-xl font-semibold">3D Visualization Placeholder</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            <Button variant="outline" size="icon" aria-label="Zoom In">
              <ZoomIn className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" aria-label="Zoom Out">
              <ZoomOut className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" aria-label="Reset View">
              <RotateCcw className="h-5 w-5" />
            </Button>
            <Button variant="outline" size="icon" aria-label="Fullscreen">
              <Maximize className="h-5 w-5" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Interactive controls are currently for demonstration purposes only.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
