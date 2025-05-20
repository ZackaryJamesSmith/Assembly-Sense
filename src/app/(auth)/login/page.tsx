
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { KeyRound, LogIn, Mail, Lock } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <Card className="w-full max-w-md shadow-2xl">
      <CardHeader className="space-y-1 text-center">
        <div className="flex justify-center mb-4">
            <KeyRound className="h-12 w-12 text-primary" />
        </div>
        <CardTitle className="text-3xl font-bold text-primary">Login to NexusFactoryAI</CardTitle>
        <CardDescription>
          Enter your credentials to access your account.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="email" type="email" placeholder="you@example.com" className="pl-10" required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input id="password" type="password" placeholder="••••••••" className="pl-10" required />
          </div>
        </div>
        <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <LogIn className="mr-2 h-5 w-5" />
          Login
        </Button>
      </CardContent>
      <CardFooter className="flex flex-col items-center space-y-4 pt-6">
         <div className="text-sm">
            <Link href="#" className="font-medium text-primary hover:underline">
              Forgot your password?
            </Link>
          </div>
        <div className="text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="#" className="font-medium text-primary hover:underline">
            Sign Up
          </Link>
        </div>
        <p className="text-xs text-muted-foreground pt-2">
          (Login functionality is currently a placeholder)
        </p>
        <Link href="/app/dashboard" className="text-sm text-primary hover:underline">
          Proceed to Dashboard (Bypass Login)
        </Link>
      </CardFooter>
    </Card>
  );
}
