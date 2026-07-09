import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  User,
  Lock,
  CheckCircle2,
  AlertCircle,
  LogOut,
  Key,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Stored token state
  const [storedToken, setStoredToken] = useState(null);
  const [storedUser, setStoredUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("access_token") || localStorage.getItem("token");
    const user = localStorage.getItem("username");
    if (token) {
      setStoredToken(token);
      setStoredUser(user || "User");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    document.cookie = "access_token=; path=/; max-age=0";
    document.cookie = "token=; path=/; max-age=0";
    setStoredToken(null);
    setStoredUser(null);
    setSuccessMsg(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccessMsg(null);

    const apiBase = import.meta.env.PROD ? "" : "http://localhost:8000";
    const endpoint = isRegistering
      ? `${apiBase}/api/register`
      : `${apiBase}/api/login`;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || data.message || "Invalid credentials or request failed.");
      }

      if (isRegistering) {
        setSuccessMsg("Account created successfully! You can now sign in.");
        setIsRegistering(false);
        setPassword("");
      } else {
        // Store token in localStorage and cookies
        if (data.access_token) {
          localStorage.setItem("access_token", data.access_token);
          localStorage.setItem("token", data.access_token);
          localStorage.setItem("username", username);
          document.cookie = `access_token=Bearer ${data.access_token}; path=/; max-age=86400; SameSite=Lax`;
          document.cookie = `token=${data.access_token}; path=/; max-age=86400; SameSite=Lax`;
          setStoredToken(data.access_token);
          setStoredUser(username);
          setSuccessMsg("Successfully logged in! Token stored securely in cookies & localStorage.");
        }
      }
    } catch (err) {
      setError(err.message || "Failed to connect to the server.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="w-full max-w-md">
        <Card className="p-8 shadow-xl border border-border/60 bg-card/80 backdrop-blur-sm rounded-2xl transition-all duration-300">
          {storedToken ? (
            <div className="space-y-6 text-center">
              <div className="mx-auto size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck className="size-8" />
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight">Welcome back, {storedUser}!</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  You are currently authenticated.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-muted/50 border border-border/50 text-left space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  <Key className="size-3.5" />
                  <span>Stored JWT Access Token</span>
                </div>
                <div className="font-mono text-xs break-all bg-background p-2.5 rounded-lg border border-border/40 text-foreground">
                  {storedToken}
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <Button
                  onClick={() => navigate("/")}
                  className="w-full flex items-center justify-center gap-2 font-medium"
                >
                  <span>Go to Dashboard</span>
                  <ArrowRight className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 text-destructive hover:text-destructive"
                >
                  <LogOut className="size-4" />
                  <span>Sign Out</span>
                </Button>
              </div>
            </div>
          ) : (
            <div>
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold tracking-tight">
                  {isRegistering ? "Create an Account" : "Welcome Back"}
                </h1>
                <p className="text-sm text-muted-foreground mt-1">
                  {isRegistering
                    ? "Sign up to start managing your products"
                    : "Enter your credentials to access your account"}
                </p>
              </div>

              {error && (
                <div className="mb-6 p-3.5 rounded-xl bg-destructive/10 border border-destructive/20 flex items-start gap-3 text-sm text-destructive">
                  <AlertCircle className="size-5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {successMsg && (
                <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-3 text-sm text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-5 shrink-0 mt-0.5" />
                  <span>{successMsg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="username" className="text-sm font-medium leading-none">
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      id="username"
                      placeholder="Enter your username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      disabled={isLoading}
                      required
                      className="pl-10 h-11"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-medium leading-none">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isLoading}
                      required
                      className="pl-10 h-11"
                    />
                  </div>
                </div>

                <Button type="submit" disabled={isLoading} className="w-full h-11 font-medium mt-2">
                  {isLoading
                    ? isRegistering
                      ? "Creating Account..."
                      : "Signing In..."
                    : isRegistering
                    ? "Sign Up"
                    : "Sign In"}
                </Button>
              </form>

              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsRegistering(!isRegistering);
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {isRegistering ? (
                    <>
                      Already have an account? <span className="font-semibold underline">Sign in</span>
                    </>
                  ) : (
                    <>
                      Don&apos;t have an account? <span className="font-semibold underline">Create one</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}