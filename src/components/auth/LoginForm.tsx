import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { CosmicCard } from "@/components/ui/cosmic-card"
import { LoaderIcon, Eye, EyeOff } from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { toast } from "sonner"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const { login, isLoading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email || !password) {
      toast.error("Please fill in all fields")
      return
    }

    const success = await login(email, password)
    if (!success) {
      toast.error("Invalid credentials. Use 'password' as password.")
    }
  }

  const demoAccounts = [
    { email: "admin@algeosys.com", role: "Service Provider", permissions: "Full Access" },
    { email: "fleet@company.com", role: "Fleet Manager", permissions: "Limited Admin" },
    { email: "driver@company.com", role: "Driver", permissions: "Basic Access" },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900/20 to-slate-900 p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800/5 to-blue-900/5 opacity-30" />
      
      <div className="flex flex-col lg:flex-row gap-8 w-full max-w-6xl">
        {/* Login Form */}
        <CosmicCard glowColor="blue" className="w-full lg:w-1/2 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              ALGEOSYS
            </h1>
            <p className="text-gray-400 text-sm font-medium">FLEET MANAGEMENT</p>
            <p className="text-gray-500 text-xs mt-2">Advanced Fleet Tracking & Control</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-300">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-800/50 border-slate-700 text-white placeholder:text-gray-500"
                disabled={isLoading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-slate-800/50 border-slate-700 text-white placeholder:text-gray-500 pr-10"
                  disabled={isLoading}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <LoaderIcon className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>
        </CosmicCard>

        {/* Demo Accounts */}
        <CosmicCard glowColor="orange" className="w-full lg:w-1/2 p-8">
          <div className="text-center mb-6">
            <h2 className="text-xl font-bold text-white mb-2">Demo Accounts</h2>
            <p className="text-gray-400 text-sm">Use these accounts to test different access levels</p>
            <p className="text-gray-500 text-xs mt-1">Password: <code className="bg-slate-800 px-1 rounded">password</code></p>
          </div>

          <div className="space-y-4">
            {demoAccounts.map((account, index) => (
              <div
                key={index}
                className="p-4 bg-slate-800/30 border border-slate-700/50 rounded-lg cursor-pointer hover:bg-slate-800/50 transition-colors"
                onClick={() => setEmail(account.email)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white font-medium text-sm">{account.email}</p>
                    <p className="text-gray-400 text-xs">{account.role}</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded ${
                    account.permissions === "Full Access" 
                      ? "bg-green-500/20 text-green-400"
                      : account.permissions === "Limited Admin"
                      ? "bg-orange-500/20 text-orange-400"
                      : "bg-blue-500/20 text-blue-400"
                  }`}>
                    {account.permissions}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CosmicCard>
      </div>
    </div>
  )
}