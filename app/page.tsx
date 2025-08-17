"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Eye, Database, Zap, Lock, Globe, ArrowRight, Users, FileText, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

const features = [
  {
    icon: Eye,
    title: "Biometric Authentication",
    description: "Advanced face recognition technology powered by Raspberry Pi for ultimate security",
  },
  {
    icon: Database,
    title: "Decentralized Storage",
    description: "Your files stored on IPFS with blockchain-verified ownership and access control",
  },
  {
    icon: Shield,
    title: "Zero-Knowledge Security",
    description: "End-to-end encryption ensures only you can access your data",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Instant file access with distributed content delivery network",
  },
  {
    icon: Lock,
    title: "Immutable Records",
    description: "Blockchain-based audit trails provide complete transparency",
  },
  {
    icon: Globe,
    title: "Global Access",
    description: "Access your files from anywhere in the world with biometric verification",
  },
]

const stats = [
  { label: "Active Users", value: "10,000+", icon: Users },
  { label: "Files Secured", value: "2.5M+", icon: FileText },
  { label: "Uptime", value: "99.9%", icon: TrendingUp },
  { label: "Countries", value: "50+", icon: Globe },
]

export default function LandingPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-800/20 to-pink-800/20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <Badge variant="outline" className="mb-4 text-purple-300 border-purple-300">
                🚀 Next-Generation Security
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Secure
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  Vault
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                Revolutionary biometric-secured decentralized storage platform. Your face is your password, blockchain
                is your vault.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/auth">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3"
                  >
                    Get Started <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/demo">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-purple-300 text-purple-300 hover:bg-purple-300 hover:text-purple-900 px-8 py-3 bg-transparent"
                  >
                    Watch Demo
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-purple-500/20 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-pink-500/20 rounded-full blur-xl animate-pulse delay-1000" />
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <stat.icon className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose SecureVault?</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Experience the future of secure storage with cutting-edge biometric authentication
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300 h-full">
                  <CardContent className="p-6">
                    <feature.icon className="h-12 w-12 text-purple-400 mb-4" />
                    <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-300">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-24 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Built with Cutting-Edge Technology</h2>
            <p className="text-xl text-gray-300">Powered by the latest in blockchain, AI, and IoT technologies</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "Ethereum", logo: "⟠" },
              { name: "IPFS", logo: "🌐" },
              { name: "React", logo: "⚛️" },
              { name: "Raspberry Pi", logo: "🥧" },
              { name: "OpenCV", logo: "👁️" },
              { name: "Solidity", logo: "💎" },
              { name: "Next.js", logo: "▲" },
              { name: "TypeScript", logo: "📘" },
            ].map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 bg-white/5 rounded-lg backdrop-blur-sm border border-white/10"
              >
                <div className="text-4xl mb-2">{tech.logo}</div>
                <div className="text-white font-medium">{tech.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-4xl font-bold text-white mb-6">Ready to Secure Your Digital Life?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of users who trust SecureVault with their most important files
            </p>
            <Link href="/auth">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-4 text-lg"
              >
                Start Your Journey <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
