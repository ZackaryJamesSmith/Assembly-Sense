"use client";
import { useState, type FormEvent } from "react";
import { getPredictiveMaintenanceInsights, type PredictiveMaintenanceInput, type PredictiveMaintenanceOutput } from "@/ai/flows/predictive-maintenance-insights";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function PredictiveMaintenanceClient() {
  const [equipmentData, setEquipmentData] = useState<string>("");
  const [result, setResult] = useState<PredictiveMaintenanceOutput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const input: PredictiveMaintenanceInput = { equipmentData };
      const output = await getPredictiveMaintenanceInsights(input);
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
            <CardTitle>Predictive Maintenance Analysis</CardTitle>
            <CardDescription>
              Enter equipment data (sensor readings, maintenance history, operational parameters) to predict potential failures.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="equipmentData" className="text-base font-medium">Equipment Data</Label>
              <Textarea
                id="equipmentData"
                value={equipmentData}
                onChange={(e) => setEquipmentData(e.target.value)}
                placeholder="Paste or type equipment data here..."
                rows={10}
                required
                className="mt-1 text-sm"
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Get Insights"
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
              Maintenance Insights
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-primary">Potential Failures</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.potentialFailures}</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold text-primary">Causes</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.causes}</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold text-primary">Recommendations</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.recommendations}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
