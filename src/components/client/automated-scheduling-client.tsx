"use client";
import { useState, type FormEvent } from "react";
import { generateOptimizedSchedule, type GenerateOptimizedScheduleInput, type GenerateOptimizedScheduleOutput } from "@/ai/flows/generate-optimized-schedule";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function AutomatedSchedulingClient() {
  const [realTimeData, setRealTimeData] = useState<string>("");
  const [demandForecasts, setDemandForecasts] = useState<string>("");
  const [resourceAvailability, setResourceAvailability] = useState<string>("");
  const [constraints, setConstraints] = useState<string>("");
  const [result, setResult] = useState<GenerateOptimizedScheduleOutput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const input: GenerateOptimizedScheduleInput = { 
        realTimeData, 
        demandForecasts, 
        resourceAvailability,
        constraints: constraints || undefined,
      };
      const output = await generateOptimizedSchedule(input);
      setResult(output);
    } catch (e) {
      setError(e instanceof Error ? e.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Card className="shadow-lg">
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>Automated Production Scheduling</CardTitle>
            <CardDescription>
              Provide production data to generate an optimized schedule.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="realTimeData">Real-time Production Data</Label>
              <Textarea id="realTimeData" value={realTimeData} onChange={(e) => setRealTimeData(e.target.value)} placeholder="Machine status, current output, error rates..." rows={3} required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="demandForecasts">Demand Forecasts</Label>
              <Textarea id="demandForecasts" value={demandForecasts} onChange={(e) => setDemandForecasts(e.target.value)} placeholder="Product types and quantities for next week..." rows={3} required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="resourceAvailability">Resource Availability</Label>
              <Textarea id="resourceAvailability" value={resourceAvailability} onChange={(e) => setResourceAvailability(e.target.value)} placeholder="Labor, materials, machine capacity..." rows={3} required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="constraints">Constraints (Optional)</Label>
              <Input id="constraints" value={constraints} onChange={(e) => setConstraints(e.target.value)} placeholder="Machine maintenance, labor shortages..." className="mt-1" />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Schedule...
                </>
              ) : (
                "Generate Schedule"
              )}
            </Button>
          </CardFooter>
        </form>
      </Card>

      {error && (
        <Alert variant="destructive" className="shadow-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {result && (
        <Card className="shadow-lg">
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-6 w-6 text-green-500" />
              Optimized Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-primary">Generated Schedule</h3>
              <pre className="p-4 bg-muted rounded-md text-sm text-muted-foreground overflow-x-auto whitespace-pre-wrap">{result.schedule}</pre>
            </div>
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold text-primary">Summary</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.summary}</p>
            </div>
            {result.potentialIssues && (
              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-destructive">Potential Issues</h3>
                <p className="text-sm text-destructive-foreground bg-destructive/10 p-3 rounded-md whitespace-pre-wrap">{result.potentialIssues}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
