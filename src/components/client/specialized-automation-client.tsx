"use client";
import { useState, type FormEvent } from "react";
import { completeCommonTask, type CompleteCommonTaskInput, type CompleteCommonTaskOutput } from "@/ai/flows/complete-common-task";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function SpecializedAutomationClient() {
  const [taskDescription, setTaskDescription] = useState<string>("");
  const [additionalContext, setAdditionalContext] = useState<string>("");
  const [result, setResult] = useState<CompleteCommonTaskOutput | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const input: CompleteCommonTaskInput = { 
        taskDescription,
        additionalContext: additionalContext || undefined,
      };
      const output = await completeCommonTask(input);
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
            <CardTitle>Specialized Task Automation</CardTitle>
            <CardDescription>
              Describe a common manufacturing task to automate.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="taskDescription">Task Description</Label>
              <Textarea id="taskDescription" value={taskDescription} onChange={(e) => setTaskDescription(e.target.value)} placeholder="e.g., 'Automate quality control checks for product line X'" rows={4} required className="mt-1" />
            </div>
            <div>
              <Label htmlFor="additionalContext">Additional Context (Optional)</Label>
              <Textarea id="additionalContext" value={additionalContext} onChange={(e) => setAdditionalContext(e.target.value)} placeholder="e.g., 'Current defect rate is 5%, target is <1%. Use existing sensor data stream Y.'" rows={3} className="mt-1" />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing Task...
                </>
              ) : (
                "Complete Task"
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
              Task Automation Report
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-primary">Completion Report</h3>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.completionReport}</p>
            </div>
            {result.efficiencyImprovements && (
              <div className="border-t pt-4">
                <h3 className="text-lg font-semibold text-primary">Efficiency Improvements</h3>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{result.efficiencyImprovements}</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
