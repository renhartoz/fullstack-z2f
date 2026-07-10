import { useState, useEffect } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"

export function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem("access_token") || localStorage.getItem("token")
    setIsLoggedIn(!!token)
  }, [location.pathname])

  const handleLogout = () => {
    localStorage.removeItem("access_token")
    localStorage.removeItem("token")
    localStorage.removeItem("username")
    document.cookie = "access_token=; path=/; max-age=0"
    document.cookie = "token=; path=/; max-age=0"
    setIsLoggedIn(false)
    navigate("/login")
  }

  const baseLinks = [
    { name: "Home", path: "/" },
    { name: "Product", path: "/product" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <span>Zero2FS</span>
        </Link>

        <nav className="flex items-center gap-6">
          {baseLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-foreground ${
                  isActive ? "text-foreground font-semibold" : "text-muted-foreground"
                }`}
              >
                {link.name}
              </Link>
            )
          })}

          {isLoggedIn ? (
            <button
              type="button"
              onClick={handleLogout}
              className="text-sm font-medium text-destructive transition-colors hover:text-destructive/80 cursor-pointer"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className={`text-sm font-medium transition-colors hover:text-foreground ${
                location.pathname === "/login"
                  ? "text-foreground font-semibold"
                  : "text-muted-foreground"
              }`}
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  )
}