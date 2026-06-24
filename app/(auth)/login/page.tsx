// app/login/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, Key, Fingerprint, Globe, Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { authService } from "@/services/auth-services";
import { useRouter, useSearchParams } from "next/navigation";
import { toast, Toaster } from "sonner";
import { useAuth } from "@/hooks/use-auth";

// Floating SVG Components (same as register page)
const FloatingPlanet = ({ className, size, color, delay }: any) => (
  <motion.div
    className={`absolute ${className}`}
    animate={{
      y: [0, -20, 0],
      x: [0, 10, 0],
      rotate: [0, 5, 0],
    }}
    transition={{
      duration: 6 + Math.random() * 4,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay || 0,
    }}
  >
    <svg
      width={size || 40}
      height={size || 40}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="20" cy="20" r="18" fill={`rgba(59, 130, 246, ${color || 0.15})`} stroke={`rgba(59, 130, 246, ${color || 0.3})`} strokeWidth="1.5" />
      <circle cx="14" cy="14" r="4" fill={`rgba(59, 130, 246, ${(color || 0.15) + 0.1})`} />
      <circle cx="26" cy="24" r="3" fill={`rgba(59, 130, 246, ${(color || 0.15) + 0.05})`} />
      <circle cx="22" cy="12" r="2" fill={`rgba(59, 130, 246, ${(color || 0.15) + 0.08})`} />
      <path
        d="M6 20C6 12.268 12.268 6 20 6"
        stroke={`rgba(59, 130, 246, ${(color || 0.15) + 0.2})`}
        strokeWidth="1"
        strokeDasharray="2 2"
      />
    </svg>
  </motion.div>
);

const FloatingSpaceship = ({ className, delay }: any) => (
  <motion.div
    className={`absolute ${className}`}
    animate={{
      y: [0, -30, 0],
      x: [0, 15, 0],
      rotate: [0, -10, 0],
    }}
    transition={{
      duration: 8 + Math.random() * 3,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay || 0,
    }}
  >
    <svg
      width="50"
      height="50"
      viewBox="0 0 50 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M25 5L30 18L35 25L30 32L25 45L20 32L15 25L20 18L25 5Z"
        fill="rgba(59, 130, 246, 0.15)"
        stroke="rgba(59, 130, 246, 0.4)"
        strokeWidth="1.5"
      />
      <circle cx="25" cy="25" r="5" fill="rgba(59, 130, 246, 0.2)" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="1" />
      <path
        d="M20 25L30 25M25 20L25 30"
        stroke="rgba(59, 130, 246, 0.5)"
        strokeWidth="1"
      />
      <circle cx="25" cy="12" r="2" fill="rgba(59, 130, 246, 0.3)" />
      <circle cx="15" cy="30" r="1.5" fill="rgba(59, 130, 246, 0.2)" />
      <circle cx="35" cy="30" r="1.5" fill="rgba(59, 130, 246, 0.2)" />
    </svg>
  </motion.div>
);

const FloatingStar = ({ className, delay }: any) => (
  <motion.div
    className={`absolute ${className}`}
    animate={{
      scale: [1, 1.5, 1],
      opacity: [0.3, 0.8, 0.3],
    }}
    transition={{
      duration: 3 + Math.random() * 2,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay || 0,
    }}
  >
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
      <path
        d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z"
        fill="rgba(59, 130, 246, 0.4)"
      />
    </svg>
  </motion.div>
);

export default function LoginPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const searchParams = useSearchParams();
  const { login, isLoading, error, isAuthenticated } = useAuth();
  const route = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
 useEffect(() => {
    const registered = searchParams.get("registered");
    if (registered) {
      setSuccessMessage("Registration successful! Please login.");
    }
  }, [searchParams]);


   useEffect(() => {
    if (isAuthenticated) {
      route.push("/dashboard");
    }
  }, [isAuthenticated, route]);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage("");
    
    const success = await login({
      email: form.email,
      password: form.password,
    });

    if (success) {
      route.push("/dashboard")
      toast.success("Login successful")
      console.log("Login successful");
    }
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-[#0a0e1a] overflow-hidden p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(59,130,246,0.05)_0%,_transparent_70%)]" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      {/* Floating SVGs */}
      <FloatingPlanet className="top-[10%] right-[8%]" size={55} color={0.2} delay={0.3} />
      <FloatingPlanet className="bottom-[15%] left-[5%]" size={40} color={0.15} delay={1.8} />
      <FloatingPlanet className="top-[25%] left-[6%]" size={30} color={0.18} delay={1.2} />
      
      <FloatingSpaceship className="top-[15%] left-[20%]" delay={0.8} />
      <FloatingSpaceship className="bottom-[20%] right-[15%]" delay={2.1} />
      
      <FloatingStar className="top-[5%] right-[25%]" delay={0.5} />
      <FloatingStar className="top-[35%] right-[5%]" delay={1.0} />
      <FloatingStar className="bottom-[10%] right-[30%]" delay={1.7} />
      <FloatingStar className="bottom-[30%] left-[10%]" delay={0.2} />
      <FloatingStar className="top-[50%] left-[5%]" delay={2.2} />

      {/* Particle Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-blue-400/20 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: [
                Math.random() * window.innerWidth,
                Math.random() * window.innerWidth,
              ],
              y: [
                Math.random() * window.innerHeight,
                Math.random() * window.innerHeight,
              ],
              opacity: [0, 0.4, 0],
            }}
            transition={{
              duration: 20 + Math.random() * 15,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        <Card className="border border-blue-500/20 bg-[#0d1528]/90 backdrop-blur-xl shadow-2xl shadow-blue-500/5">
          <CardHeader className="space-y-2 text-center pb-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="flex justify-center mb-3"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full" />
                <div className="relative bg-blue-600 p-3.5 rounded-full border border-blue-400/30">
                  <Lock className="h-7 w-7 text-white" />
                </div>
              </div>
            </motion.div>
            <CardTitle className="text-3xl font-bold text-white tracking-tight">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-blue-300/70 text-base">
              Access your decentralized wallet
            </CardDescription>
          </CardHeader>

          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-4 px-6">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-blue-200/90 text-sm font-medium">
                  Email Address
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="bg-[#0a1120] border-blue-500/20 text-white placeholder:text-blue-300/30 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-300 h-11 pl-4"
                    required
                  />
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-blue-400"
                    initial={{ width: "0%" }}
                    animate={{ width: form.email ? "100%" : "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-blue-200/90 text-sm font-medium">
                    Password
                  </Label>
                  <Link
                    href="#"
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Forgot password?
                  </Link>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    className="bg-[#0a1120] border-blue-500/20 text-white placeholder:text-blue-300/30 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-300 h-11 pl-4 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-300/50 hover:text-blue-200 transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                  <motion.div
                    className="absolute bottom-0 left-0 h-0.5 bg-blue-400"
                    initial={{ width: "0%" }}
                    animate={{ width: form.password ? "100%" : "0%" }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember"
                    checked={rememberMe}
                    onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                    className="border-blue-500/30 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600 h-4 w-4"
                  />
                  <label
                    htmlFor="remember"
                    className="text-sm text-blue-300/60 leading-none"
                  >
                    Remember me
                  </label>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-blue-300/40">
                  <Fingerprint className="h-3 w-3" />
                  <span>Web3 Auth</span>
                </div>
              </div>

              <div className="relative pt-1">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-blue-500/10" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="bg-[#0d1528] px-3 text-blue-300/40">Or continue with</span>
                </div>
              </div>

              
            </CardContent>

            <CardFooter className="flex flex-col space-y-4 px-6 pb-6 pt-2 border-none">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-11 rounded-lg transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 group relative overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  {isLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      <Key className="h-4 w-4" />
                      Sign In
                    </>
                  )}
                </span>
                <motion.div
                  className="absolute inset-0 bg-blue-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"
                  initial={false}
                  animate={{ opacity: 0 }}
                  whileHover={{ opacity: 0.2 }}
                />
              </Button>

              <p className="text-center text-sm text-blue-300/50">
                New to Web3?{" "}
                <Link
                  href="/register"
                  className="text-blue-400 hover:text-blue-300 font-medium transition-colors hover:underline underline-offset-2"
                >
                  Create Account
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>

        {/* Network Status */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-5 flex items-center justify-center gap-2.5 text-xs text-blue-300/40"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
          </span>
          <span>Connected</span>
          <span className="w-px h-3 bg-blue-500/20" />
          <span>Ethereum Mainnet</span>
        </motion.div>
      </motion.div>
    </div>
  );
}