import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ShieldCheck, User, ArrowRight } from "lucide-react"

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [username, setUsername] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("access_token") || localStorage.getItem("token")
    const storedUser = localStorage.getItem("username")

    if (token) {
      setIsLoggedIn(true)
      setUsername(storedUser || "User")
    } else {
      setIsLoggedIn(false)
      setUsername("")
    }
  }, [])

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-6 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="max-w-2xl w-full text-center space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
            {isLoggedIn ? (
              <>
                <ShieldCheck className="size-4" />
                <span>Authenticated Session</span>
              </>
            ) : (
              <>
                <User className="size-4" />
                <span>Guest Visitor</span>
              </>
            )}
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            {isLoggedIn ? `Welcome, ${username}` : "Welcome Annonymous"}
          </h1>

          <p className="text-muted-foreground text-base max-w-md mx-auto">
            {isLoggedIn
              ? "You are logged in and ready to explore your fullstack dashboard."
              : "Sign in or create an account to access authenticated features."}
          </p>
        </div>

        <Card className="p-8 border border-border/60 bg-card/80 backdrop-blur-sm shadow-xl rounded-2xl">
          {isLoggedIn ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Your authentication token is securely stored. Navigate to your account or manage products.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link to="/about">
                  <Button variant="outline" className="h-10 px-6 font-medium">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="text-sm text-muted-foreground">
                Get started by signing in to your existing account or registering as a new user.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link to="/login">
                  <Button className="h-10 px-6 font-medium inline-flex items-center gap-2">
                    <span>Sign In</span>
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="outline" className="h-10 px-6 font-medium">
                    Create Account
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

