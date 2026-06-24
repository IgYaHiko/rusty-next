// app/dashboard/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Activity,
  Zap,
  Shield,
  Rocket,
  Globe,
  Star,
  Users,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  Settings,
  Bell,
  Menu,
  X,
  Copy,
  Check,
  Award,
  Flame,
  BarChart3,
  PieChart,
  LineChart,
  Layers,
  Grid3x3,
  Sparkles,
  Moon,
  Sun,
  LogOut,
  User,
  Mail,
  Calendar,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { authService } from "@/services/auth-services";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// Floating SVG Components (keep all your existing floating components)
const FloatingOrbit = ({ className, size = 80, delay = 0 }: any) => (
  <motion.div
    className={`absolute ${className}`}
    animate={{
      rotate: 360,
    }}
    transition={{
      duration: 20 + Math.random() * 10,
      repeat: Infinity,
      ease: "linear",
      delay: delay,
    }}
  >
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="40" cy="40" r="35" stroke="rgba(59,130,246,0.1)" strokeWidth="1" strokeDasharray="4 4" />
      <circle cx="40" cy="5" r="4" fill="rgba(59,130,246,0.3)" />
      <circle cx="75" cy="40" r="3" fill="rgba(147,51,234,0.3)" />
      <circle cx="40" cy="75" r="4" fill="rgba(59,130,246,0.2)" />
      <circle cx="5" cy="40" r="3" fill="rgba(147,51,234,0.2)" />
    </svg>
  </motion.div>
);

const FloatingPulse = ({ className, delay = 0 }: any) => (
  <motion.div
    className={`absolute ${className}`}
    animate={{
      scale: [1, 1.3, 1],
      opacity: [0.3, 0.6, 0.3],
    }}
    transition={{
      duration: 3 + Math.random() * 2,
      repeat: Infinity,
      ease: "easeInOut",
      delay: delay,
    }}
  >
    <div className="w-24 h-24 rounded-full border border-blue-500/20" />
  </motion.div>
);

const DashboardCard = ({ icon: Icon, title, value, change, changeType, subtitle, loading }: any) => (
  <motion.div
    whileHover={{ scale: 1.02, y: -4 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <Card className="bg-[#0d1528]/90 border-blue-500/20 hover:border-blue-400/40 transition-all duration-300 backdrop-blur-xl">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <Icon className="h-5 w-5 text-blue-400" />
          </div>
          {change && (
            <div className={`flex items-center gap-1 text-sm font-medium ${changeType === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
              {changeType === 'up' ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              {change}
            </div>
          )}
        </div>
        <div className="space-y-1">
          <p className="text-sm text-blue-300/60">{title}</p>
          {loading ? (
            <div className="h-7 w-24 bg-blue-500/10 rounded animate-pulse" />
          ) : (
            <p className="text-2xl font-bold text-white">{value}</p>
          )}
          {subtitle && <p className="text-xs text-blue-300/40">{subtitle}</p>}
        </div>
      </CardContent>
    </Card>
  </motion.div>
);

const TransactionItem = ({ type, amount, asset, time, status }: any) => (
  <motion.div
    whileHover={{ x: 4 }}
    className="flex items-center justify-between py-3 px-4 hover:bg-blue-500/5 rounded-lg transition-colors"
  >
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-full ${type === 'received' ? 'bg-emerald-500/20' : 'bg-red-500/20'}`}>
        {type === 'received' ? (
          <TrendingUp className="h-4 w-4 text-emerald-400" />
        ) : (
          <TrendingDown className="h-4 w-4 text-red-400" />
        )}
      </div>
      <div>
        <p className="text-white text-sm font-medium">{type === 'received' ? 'Received' : 'Sent'}</p>
        <p className="text-blue-300/40 text-xs">{time}</p>
      </div>
    </div>
    <div className="text-right">
      <p className={`text-sm font-medium ${type === 'received' ? 'text-emerald-400' : 'text-red-400'}`}>
        {type === 'received' ? '+' : '-'}{amount} {asset}
      </p>
      <Badge variant="outline" className="text-[10px] border-blue-500/20 text-blue-300/60">
        {status}
      </Badge>
    </div>
  </motion.div>
);

const ActivityItem = ({ icon: Icon, title, description, time }: any) => (
  <motion.div
    whileHover={{ x: 4 }}
    className="flex items-start gap-3 py-3 px-4 hover:bg-blue-500/5 rounded-lg transition-colors"
  >
    <div className="p-2 rounded-full bg-blue-500/10 border border-blue-500/20 flex-shrink-0">
      <Icon className="h-4 w-4 text-blue-400" />
    </div>
    <div className="flex-1 min-w-0">
      <p className="text-white text-sm font-medium">{title}</p>
      <p className="text-blue-300/40 text-xs truncate">{description}</p>
    </div>
    <p className="text-blue-300/30 text-xs whitespace-nowrap">{time}</p>
  </motion.div>
);

export default function DashboardPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState("");
  const [userData, setUserData] = useState<any>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const route = useRouter();
  const walletAddress = "0x7F4e...B8c3";
  const balance = "24,847.32";
  const portfolioValue = "$3,847,291.48";

  // Fetch user data using authService
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await authService.getCurrentUser();
        if (user) {
          setUserData(user);
        }
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    fetchUser();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logout();
      toast.success("Logged out successfully");
      route.push("/login");
    } catch (error: any) {
      console.error("Logout failed:", error);
      toast.error("Logout failed");
    }
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const toggleAppearance = () => {
    setIsDarkMode(!isDarkMode);
    toast.success(isDarkMode ? "Light mode activated" : "Dark mode activated");
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit',
        hour12: true 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const copyAddress = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Stats data
  const stats = [
    { icon: Wallet, title: "Total Balance", value: `$${balance}`, change: "+2.4%", changeType: "up", subtitle: "24h change" },
    { icon: BarChart3, title: "Portfolio Value", value: portfolioValue, change: "+5.7%", changeType: "up", subtitle: "All-time high" },
    { icon: Activity, title: "Daily Volume", value: "$829.4K", change: "-1.2%", changeType: "down", subtitle: "24h volume" },
    { icon: Users, title: "Staking Rewards", value: "1,247 APY", change: "+12.3%", changeType: "up", subtitle: "Annual yield" },
  ];

  const recentTransactions = [
    { type: "received", amount: "2.5", asset: "ETH", time: "2 min ago", status: "Confirmed" },
    { type: "sent", amount: "150.0", asset: "USDC", time: "18 min ago", status: "Pending" },
    { type: "received", amount: "0.8", asset: "BTC", time: "1 hour ago", status: "Confirmed" },
    { type: "sent", amount: "500.0", asset: "DAI", time: "3 hours ago", status: "Confirmed" },
  ];

  const recentActivity = [
    { icon: Rocket, title: "Liquidity Pool Added", description: "ETH/USDC pool - 50 ETH + 150,000 USDC", time: "5m ago" },
    { icon: Shield, title: "Smart Contract Interaction", description: "Uniswap V3 Router - Swap executed", time: "12m ago" },
    { icon: Star, title: "Staking Rewards Claimed", description: "Claimed 12.5 UNI from staking", time: "28m ago" },
    { icon: Globe, title: "Bridge Transaction", description: "Arbitrum → Ethereum - 0.5 ETH", time: "45m ago" },
  ];

  const displayName = userData?.name || "Explorer";
  const displayEmail = userData?.email || "";
  const displayRole = userData?.role || "User";
  const displayVerified = userData?.verified || false;
  const displayCreatedAt = userData?.createdAt || "";

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-white overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(59,130,246,0.05),transparent_50%),radial-gradient(ellipse_at_80%_50%,rgba(147,51,234,0.05),transparent_50%)]" />
      <div className="fixed inset-0" style={{
        backgroundImage: `linear-gradient(rgba(59,130,246,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.02) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }} />

      {/* Floating Orbits */}
      <FloatingOrbit className="fixed top-20 right-20 opacity-50" size={120} delay={0} />
      <FloatingOrbit className="fixed bottom-20 left-20 opacity-40" size={100} delay={5} />
      <FloatingOrbit className="fixed top-1/2 left-1/2 opacity-30" size={200} delay={10} />
      <FloatingPulse className="fixed top-1/3 right-1/4" delay={0} />
      <FloatingPulse className="fixed bottom-1/3 left-1/4" delay={2} />

      {/* Particle Dots */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-0.5 h-0.5 bg-blue-400/15 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
              opacity: [0, 0.3, 0],
            }}
            transition={{
              duration: 30 + Math.random() * 20,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      {/* Top Navigation */}
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#0d1528]/80 backdrop-blur-xl border-b border-blue-500/10"
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-blue-300 hover:text-white"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500/30 blur-xl" />
                <Rocket className="h-6 w-6 text-blue-400 relative" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Nebula
              </span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </div>
              <span className="text-sm text-blue-300/60">Connected</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-blue-300/40">
              <Clock className="h-4 w-4" />
              <span>{currentTime}</span>
            </div>
            <Button variant="ghost" size="icon" className="text-blue-300 hover:text-white relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </Button>

            {/* Custom Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={toggleDropdown}
                className="flex items-center gap-2 bg-[#0a1120] border border-blue-500/20 rounded-lg px-3 py-1.5 hover:border-blue-400 transition-all duration-300"
              >
                <Avatar className="h-8 w-8 border border-blue-500/30">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${displayName}`} />
                  <AvatarFallback className="bg-blue-600 text-white text-xs">
                    {displayName.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="text-white text-sm font-medium hidden sm:block">
                  {displayName}
                </span>
                <ChevronDown 
                  className={`h-4 w-4 text-blue-300/60 transition-transform duration-200 ${
                    isDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-80 bg-[#0d1528] border border-blue-500/20 rounded-xl shadow-2xl shadow-blue-500/10 overflow-hidden z-50"
                  >
                    {/* User Header */}
                    <div className="px-4 py-4 border-b border-blue-500/10">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-14 w-14 border-2 border-blue-500/30">
                          <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${displayName}`} />
                          <AvatarFallback className="bg-blue-600 text-white text-lg font-semibold">
                            {displayName.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-semibold text-base truncate">
                            {displayName}
                          </p>
                          <p className="text-blue-300/60 text-sm truncate">
                            {displayEmail}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className="text-[10px] bg-blue-500/20 text-blue-300 border-blue-500/20">
                              {displayRole}
                            </Badge>
                            {displayVerified && (
                              <Badge className="text-[10px] bg-emerald-500/20 text-emerald-400 border-emerald-500/20">
                                Verified ✓
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* User Details */}
                    <div className="px-4 py-3 border-b border-blue-500/10 space-y-2.5">
                      <div className="flex items-center gap-3 text-sm">
                        <Mail className="h-4 w-4 text-blue-400 flex-shrink-0" />
                        <span className="text-blue-200/70">Email</span>
                        <span className="text-white ml-auto truncate text-xs font-mono">{displayEmail}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <User className="h-4 w-4 text-blue-400 flex-shrink-0" />
                        <span className="text-blue-200/70">Role</span>
                        <span className="text-white ml-auto capitalize">{displayRole}</span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="h-4 w-4 text-blue-400 flex-shrink-0" />
                        <span className="text-blue-200/70">Joined</span>
                        <span className="text-white ml-auto text-xs">
                          {displayCreatedAt 
                            ? new Date(displayCreatedAt).toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'short', 
                                day: 'numeric' 
                              })
                            : 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <div className="h-4 w-4 flex items-center justify-center flex-shrink-0">
                          <span className="text-blue-400">✓</span>
                        </div>
                        <span className="text-blue-200/70">Status</span>
                        <span className="text-white ml-auto">
                          {displayVerified ? 'Verified ✅' : 'Not Verified'}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="p-2 space-y-1">
                      <button
                        onClick={toggleAppearance}
                        className="w-full flex items-center gap-3 px-3 py-2 text-blue-200/70 hover:bg-blue-500/10 rounded-lg transition-colors duration-200"
                      >
                        {isDarkMode ? (
                          <>
                            <Sun className="h-4 w-4 text-yellow-400" />
                            <span className="text-sm font-medium">Light Mode</span>
                          </>
                        ) : (
                          <>
                            <Moon className="h-4 w-4 text-blue-400" />
                            <span className="text-sm font-medium">Dark Mode</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors duration-200"
                      >
                        <LogOut className="h-4 w-4" />
                        <span className="text-sm font-medium">Logout</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div className="pt-20 pb-12 px-6 max-w-7xl mx-auto relative z-10">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                Welcome Back, {displayName}
                <Sparkles className="h-5 w-5 text-blue-400" />
              </h1>
              {displayEmail && (
                <p className="text-blue-300/60 text-sm mt-1">{displayEmail}</p>
              )}
              <div className="flex items-center gap-3 mt-2">
                <p className="text-blue-300/60 text-sm">Wallet:</p>
                <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20">
                  <span className="text-blue-300/80 text-sm font-mono">{walletAddress}</span>
                  <button onClick={copyAddress} className="text-blue-300/50 hover:text-blue-200 transition-colors">
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="border-blue-500/30 text-blue-300/70 flex items-center gap-2 px-4 py-2">
                <Award className="h-4 w-4 text-blue-400" />
                Tier 3 Staker
              </Badge>
              <Badge variant="outline" className="border-emerald-500/30 text-emerald-400/70 flex items-center gap-2 px-4 py-2">
                <Flame className="h-4 w-4" />
                48 Days Streak
              </Badge>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => (
            <DashboardCard
              key={index}
              icon={stat.icon}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              changeType={stat.changeType}
              subtitle={stat.subtitle}
            />
          ))}
        </motion.div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Portfolio Performance */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <Card className="bg-[#0d1528]/90 border-blue-500/20 backdrop-blur-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <LineChart className="h-5 w-5 text-blue-400" />
                  Portfolio Performance
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="border-blue-500/20 text-blue-300/60 hover:bg-blue-500/10">
                    1W
                  </Button>
                  <Button variant="outline" size="sm" className="border-blue-500/20 text-blue-300/60 hover:bg-blue-500/10">
                    1M
                  </Button>
                  <Button variant="outline" size="sm" className="border-blue-500/20 text-blue-300/60 hover:bg-blue-500/10 bg-blue-500/10">
                    3M
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-64 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-full bg-gradient-to-b from-blue-500/5 to-transparent" />
                    <svg className="w-full h-full" viewBox="0 0 600 200" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 160 Q50 140 100 130 Q150 120 200 80 Q250 40 300 90 Q350 140 400 100 Q450 60 500 40 Q550 20 600 50 L600 200 L0 200 Z"
                        fill="url(#gradient)"
                      />
                      <path
                        d="M0 160 Q50 140 100 130 Q150 120 200 80 Q250 40 300 90 Q350 140 400 100 Q450 60 500 40 Q550 20 600 50"
                        stroke="#3b82f6"
                        strokeWidth="2.5"
                        fill="none"
                      />
                    </svg>
                  </div>
                </div>
                <div className="flex justify-between text-xs text-blue-300/40 mt-2">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                  <span>Jul</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-[#0d1528]/90 border-blue-500/20 backdrop-blur-xl h-full">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Zap className="h-5 w-5 text-blue-400" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11">
                  <Rocket className="h-4 w-4 mr-2" />
                  Send Assets
                </Button>
                <Button variant="outline" className="w-full border-blue-500/20 text-blue-300 hover:bg-blue-500/10 h-11">
                  <Shield className="h-4 w-4 mr-2" />
                  Stake Tokens
                </Button>
                <Button variant="outline" className="w-full border-blue-500/20 text-blue-300 hover:bg-blue-500/10 h-11">
                  <Globe className="h-4 w-4 mr-2" />
                  Bridge Assets
                </Button>
                <Button variant="outline" className="w-full border-blue-500/20 text-blue-300 hover:bg-blue-500/10 h-11">
                  <PieChart className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Transactions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-[#0d1528]/90 border-blue-500/20 backdrop-blur-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <Activity className="h-5 w-5 text-blue-400" />
                  Recent Transactions
                </CardTitle>
                <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                {recentTransactions.map((tx, index) => (
                  <TransactionItem key={index} {...tx} />
                ))}
              </CardContent>
            </Card>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="bg-[#0d1528]/90 border-blue-500/20 backdrop-blur-xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white flex items-center gap-2">
                  <Layers className="h-5 w-5 text-blue-400" />
                  Recent Activity
                </CardTitle>
                <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
                  View All
                </Button>
              </CardHeader>
              <CardContent>
                {recentActivity.map((activity, index) => (
                  <ActivityItem key={index} {...activity} />
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Footer Status */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 pt-4 border-t border-blue-500/10 flex flex-wrap items-center justify-between gap-4 text-xs text-blue-300/30"
        >
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              System Status: Operational
            </span>
            <span className="w-px h-4 bg-blue-500/20" />
            <span>Block: #19,247,382</span>
            <span className="w-px h-4 bg-blue-500/20" />
            <span>Gas: 12 Gwei</span>
          </div>
          <div className="flex items-center gap-3">
            <span>© 2026 Nebula Protocol</span>
            <span className="w-px h-4 bg-blue-500/20" />
            <span>v3.2.1</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}