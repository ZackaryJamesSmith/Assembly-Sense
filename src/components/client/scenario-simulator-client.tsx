"use client";
import { useState, type FormEvent } from "react";
import { simulateScenarios, type SimulateScenariosInput, type SimulateScenariosOutput } from "@/ai/flows/simulate-scenarios";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertTriangle, CheckCircle2, BarChartHorizontalBig } from "lucide-react";

export default function ScenarioSimulatorClient() {
  const [scenarioDescription, setScenarioDescription] = useState<string>("");
  const [companyData, setCompanyData] = useState<string>("");
  const [result, setResult] = useState<SimulateScenariosOutput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const input: SimulateScenariosInput = { 
        scenarioDescription,
        companyData,
      };
      const output = await simulateScenarios(input);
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
            <CardTitle>Scenario Simulator</CardTitle>
            <CardDescription>
              Simulate company upgrades and visualize potential benefits.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="scenarioDescription">Scenario Description</Label>
              <Textarea id="scenarioDescription" value={scenarioDescription} onChange={(e) => setScenarioDescription(e.target.value)} placeholder="e.g., 'Upgrading production line A with new robotic arms and AI-driven quality control.'" rows={4} required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="companyData">Current Company Data</Label>
              <Textarea id="companyData" value={companyData} onChange={(e) => setCompanyData(e.target.value)} placeholder="e.g., 'Financial performance: $XM revenue, Y% profit margin. Production metrics: Z units/day, A% downtime.'" rows={4} required className="mt-1" />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Simulating Scenario...
                </>
              ) : (
                "Simulate Scenario"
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
              Scenario Simulation Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-primary">Predicted Benefits</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.predictedBenefits}</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold text-primary">Risk Assessment</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.riskAssessment}</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold text-primary flex items-center gap-2">
                <BarChartHorizontalBig className="h-5 w-5" />
                Visualization Data (Raw JSON)
              </h3>
              <p className="text-xs text-muted-foreground mb-1">
                This data can be used for 3D animated representations or charts. (Actual 3D animation is a complex feature beyond this scope).
              </p>
              <pre className="p-4 bg-muted rounded-md text-sm text-muted-foreground overflow-x-auto whitespace-pre-wrap">
                {result.visualizationData}
              </pre>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
