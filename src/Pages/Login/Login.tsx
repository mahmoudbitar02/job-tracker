import { useAuthContext } from "@/context/AuthContext";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import { useNavigate } from "react-router-dom";
import type { AuthError } from "@supabase/supabase-js";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

function Login() {
  const { login } = useAuthContext();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<AuthError | null>(null);
  const navigate = useNavigate();

  async function handleSubmitLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    const { error } = await login(email, password);

    if (error) {
      setError(error);
    } else {
      navigate("/dashboard");
    }
    setIsSubmitting(false);
  }

  return (
    <div className=" flex mt-15 justify-center">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>Enter your email below to login to your account</CardDescription>
          <CardAction>{/* <Button variant="link">Sign Up</Button> */}</CardAction>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitLogin}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  {/* <a href="#" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                    Forgot your password?
                  </a> */}
                </div>
                <Input value={password} onChange={(e) => setPassword(e.target.value)} id="password" type="password" required />
              </div>
            </div>
            {error && <p>{error.message}</p>}

            <Button type="submit" disabled={isSubmitting} className="mt-4 w-full">
              Login
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

export default Login;
