import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authAPI } from "@/lib/api";

type User = {
  id?: string;         // optional
  name?: string;
  email: string;
  mobile: string;
  isGuest?: boolean;
};

const Auth = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<"choose" | "create" | "login" | "guest">("choose");
  const [user, setUser] = useState<User>({ email: "", mobile: "", name: "" });

  useEffect(() => {
    const paramMode = searchParams.get("mode");
    if (paramMode === "create" || paramMode === "login" || paramMode === "guest") {
      setMode(paramMode);
      return;
    }
    setMode("choose");
  }, [searchParams]);

  const saveUser = async () => {
    if (!user.email || !user.mobile || !user.name) {
      alert("Please fill all fields.");
      return;
    }

    try {
      const response = await authAPI.register({
        name: user.name,
        email: user.email,
        mobile: user.mobile,
      });

      localStorage.setItem("greendoodle_token", response.data.token);
      localStorage.setItem("greendoodle_user", JSON.stringify(response.data.user));
      alert("Account created successfully!");
      navigate("/home");
    } catch (error: any) {
      alert(error.response?.data?.message || "Error creating account");
    }
  };

  const loginUser = async () => {
    if (!user.email || !user.mobile) {
      alert("Please provide email and mobile number to login.");
      return;
    }

    try {
      const response = await authAPI.login({ email: user.email, mobile: user.mobile });
      localStorage.setItem("greendoodle_token", response.data.token);
      localStorage.setItem("greendoodle_user", JSON.stringify(response.data.user));
      alert("Login successful!");
      navigate("/home");
    } catch (error: any) {
      alert(error.response?.data?.message || "Invalid login credentials");
    }
  };

  const guestContinue = async () => {
    try {
      const response = await authAPI.guest();
      localStorage.setItem("greendoodle_token", response.data.token);
      localStorage.setItem("greendoodle_user", JSON.stringify(response.data.user));
      navigate("/home");
    } catch (error: any) {
      alert(error.response?.data?.message || "Error creating guest session");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        {mode === "choose" && (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Welcome to GreenDoodle</h1>
            <p className="text-muted-foreground">Choose how you want to continue.</p>
            <Button className="w-full" onClick={() => setMode("create")}>Create Account</Button>
            <Button className="w-full" variant="outline" onClick={() => setMode("login")}>Login</Button>
            <Button className="w-full" variant="outline" onClick={() => setMode("guest")}>Enter as Guest</Button>
            <Button className="w-full" variant="ghost" onClick={() => navigate("/")}>Go Back</Button>
          </div>
        )}

        {mode === "create" && (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Create Account</h1>
            <Input
              placeholder="Name"
              value={user.name ?? ""}
              onChange={(e) => setUser((u) => ({ ...u, name: e.target.value }))}
            />
            <Input
              placeholder="Email"
              value={user.email}
              onChange={(e) => setUser((u) => ({ ...u, email: e.target.value }))}
            />
            <Input
              placeholder="Mobile Number"
              value={user.mobile}
              onChange={(e) => setUser((u) => ({ ...u, mobile: e.target.value }))}
            />
            <Button className="w-full" onClick={saveUser}>Save Account</Button>
            <Button className="w-full" variant="ghost" onClick={() => setMode("choose")}>Back</Button>
          </div>
        )}

        {mode === "login" && (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Login</h1>
            <Input
              placeholder="Email"
              value={user.email}
              onChange={(e) => setUser((u) => ({ ...u, email: e.target.value }))}
            />
            <Input
              placeholder="Mobile Number"
              value={user.mobile}
              onChange={(e) => setUser((u) => ({ ...u, mobile: e.target.value }))}
            />
            <Button className="w-full" onClick={loginUser}>Login</Button>
            <Button className="w-full" variant="ghost" onClick={() => setMode("choose")}>Back</Button>
          </div>
        )}

        {mode === "guest" && (
          <div className="space-y-4">
            <h1 className="text-2xl font-bold">Continue as Guest</h1>
            <p className="text-muted-foreground">You can still browse products and add to cart.</p>
            <Button className="w-full" onClick={guestContinue}>Continue as Guest</Button>
            <Button className="w-full" variant="ghost" onClick={() => setMode("choose")}>Back</Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
