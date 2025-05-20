"use client";
import { useState, type FormEvent } from "react";
import { streamlineComplexTask, type StreamlineComplexTaskInput, type StreamlineComplexTaskOutput } from "@/ai/flows/streamline-complex-task";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function BusinessManagementClient() {
  const [taskDescription, setTaskDescription] = useState<string>("");
  const [currentProcess, setCurrentProcess] = useState<string>("");
  const [desiredOutcomes, setDesiredOutcomes] = useState<string>("");
  const [result, setResult] = useState<StreamlineComplexTaskOutput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const input: StreamlineComplexTaskInput = { 
        taskDescription,
        currentProcess,
        desiredOutcomes,
      };
      const output = await streamlineComplexTask(input);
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
            <CardTitle>Streamline Complex Business Task</CardTitle>
            <CardDescription>
              Describe a manufacturing-specific business task to streamline for cost reduction and efficiency.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="taskDescription">Task Description</Label>
              <Textarea id="taskDescription" value={taskDescription} onChange={(e) => setTaskDescription(e.target.value)} placeholder="e.g., 'Managing supply chain logistics for raw materials'" rows={3} required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="currentProcess">Current Process</Label>
              <Textarea id="currentProcess" value={currentProcess} onChange={(e) => setCurrentProcess(e.target.value)} placeholder="e.g., 'Manual tracking via spreadsheets, multiple vendor communications channels'" rows={3} required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="desiredOutcomes">Desired Outcomes</Label>
              <Textarea id="desiredOutcomes" value={desiredOutcomes} onChange={(e) => setDesiredOutcomes(e.target.value)} placeholder="e.g., 'Reduce procurement costs by 10%, improve delivery time accuracy by 15%'" rows={3} required className="mt-1" />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Streamlining Task...
                </>
              ) : (
                "Get Streamlined Process"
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
              Task Streamlining Proposal
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-primary">Streamlined Process</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.streamlinedProcess}</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold text-primary">Cost Reduction Estimate</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.costReductionEstimate}</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold text-primary">Efficiency Improvement Estimate</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.efficiencyImprovementEstimate}</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="text-lg font-semibold text-primary">Additional Notes</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.additionalNotes}</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
