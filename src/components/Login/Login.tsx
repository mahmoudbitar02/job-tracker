import { useAuthContext } from "@/context/AuthContext";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

function Login() {
  const { login } = useAuthContext();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(true);

  function handleSubmitLogin() {
    setIsSubmitting(false);
    setLoading(true);

    login(email, password);
    console.log("test");
  }

  if (loading) {
    return <div className="bg-red-600 text-7xl ">loading...</div>;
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
          <form>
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
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button type="submit" onClick={handleSubmitLogin} disabled={!isSubmitting} className="w-full">
            Login
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Login;
