"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize,
  Eye,
  Shield,
  Upload,
  Download,
  CheckCircle,
  ArrowRight,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import Link from "next/link"

export default function DemoPage() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)

  const demoSteps = [
    {
      title: "Connect MetaMask Wallet",
      description: "User connects their Ethereum wallet to the application",
      duration: 15,
      icon: Shield,
    },
    {
      title: "Face Enrollment",
      description: "Raspberry Pi camera captures and processes facial features",
      duration: 20,
      icon: Eye,
    },
    {
      title: "Blockchain Storage",
      description: "Encrypted face data is stored on IPFS and referenced on blockchain",
      duration: 25,
      icon: Upload,
    },
    {
      title: "File Upload",
      description: "User uploads files which are encrypted and stored on IPFS",
      duration: 30,
      icon: Upload,
    },
    {
      title: "Face Verification",
      description: "User verifies identity to access their secure files",
      duration: 20,
      icon: Eye,
    },
    {
      title: "File Access",
      description: "Authenticated user can download and manage their files",
      duration: 15,
      icon: Download,
    },
  ]

  const features = [
    {
      title: "Biometric Security",
      description: "Advanced face recognition using Raspberry Pi and OpenCV",
      highlight: "99.2% accuracy rate",
    },
    {
      title: "Decentralized Storage",
      description: "Files stored on IPFS with blockchain metadata",
      highlight: "Zero single point of failure",
    },
    {
      title: "End-to-End Encryption",
      description: "AES-256 encryption with biometric key derivation",
      highlight: "Military-grade security",
    },
    {
      title: "Smart Contracts",
      description: "Ethereum-based access control and audit trails",
      highlight: "Immutable ownership records",
    },
  ]

  const togglePlayback = () => {
    setIsPlaying(!isPlaying)
    if (!isPlaying) {
      // Simulate video progress
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            setIsPlaying(false)
            return 100
          }
          return prev + 1
        })
      }, 100)
    }
  }

  const resetDemo = () => {
    setProgress(0)
    setCurrentStep(0)
    setIsPlaying(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />

      <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-white mb-4">Interactive Demo</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Experience the complete SecureVault workflow from enrollment to file access
            </p>
          </motion.div>

          {/* Video Player */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <Card className="bg-white/5 backdrop-blur-sm border-white/10 overflow-hidden">
              <CardContent className="p-0">
                <div className="relative aspect-video bg-gradient-to-br from-purple-900/50 to-slate-900/50 flex items-center justify-center">
                  {/* Simulated Video Content */}
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="relative z-10 text-center">
                    <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-4 mx-auto backdrop-blur-sm">
                      {isPlaying ? (
                        <Pause className="h-12 w-12 text-white" />
                      ) : (
                        <Play className="h-12 w-12 text-white ml-1" />
                      )}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">SecureVault Demo Video</h3>
                    <p className="text-gray-300">Watch the complete system in action</p>
                  </div>

                  {/* Play Button Overlay */}
                  <button
                    onClick={togglePlayback}
                    className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/0 hover:bg-black/10 transition-colors"
                  >
                    <span className="sr-only">{isPlaying ? "Pause" : "Play"} video</span>
                  </button>
                </div>

                {/* Video Controls */}
                <div className="p-4 bg-black/20">
                  <div className="flex items-center gap-4 mb-3">
                    <Button variant="ghost" size="sm" onClick={togglePlayback} className="text-white hover:bg-white/10">
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    </Button>
                    <Button variant="ghost" size="sm" onClick={resetDemo} className="text-white hover:bg-white/10">
                      <RotateCcw className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsMuted(!isMuted)}
                      className="text-white hover:bg-white/10"
                    >
                      {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    </Button>
                    <div className="flex-1" />
                    <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                      <Maximize className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-400 min-w-[40px]">
                      {Math.floor((progress * 1.25) / 60)}:
                      {(Math.floor(progress * 1.25) % 60).toString().padStart(2, "0")}
                    </span>
                    <Progress value={progress} className="flex-1 h-1" />
                    <span className="text-sm text-gray-400 min-w-[40px]">2:05</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Demo Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Demo Walkthrough</CardTitle>
                <CardDescription className="text-gray-300">
                  Step-by-step breakdown of the SecureVault system
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {demoSteps.map((step, index) => (
                    <div
                      key={index}
                      className={`flex items-center gap-4 p-4 rounded-lg border transition-colors ${
                        index <= currentStep ? "bg-purple-500/10 border-purple-500/30" : "bg-white/5 border-white/10"
                      }`}
                    >
                      <div
                        className={`p-2 rounded-full ${
                          index <= currentStep ? "bg-purple-600 text-white" : "bg-white/10 text-gray-400"
                        }`}
                      >
                        {index < currentStep ? <CheckCircle className="h-5 w-5" /> : <step.icon className="h-5 w-5" />}
                      </div>
                      <div className="flex-1">
                        <h3 className={`font-medium ${index <= currentStep ? "text-white" : "text-gray-400"}`}>
                          {step.title}
                        </h3>
                        <p className="text-sm text-gray-400">{step.description}</p>
                      </div>
                      <Badge variant={index <= currentStep ? "default" : "secondary"}>{step.duration}s</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Key Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-white text-center mb-8">Key Features Demonstrated</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardContent className="p-6">
                    <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-300 mb-3">{feature.description}</p>
                    <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">{feature.highlight}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center"
          >
            <Card className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm border-purple-500/30">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Try SecureVault?</h2>
                <p className="text-xl text-gray-300 mb-6 max-w-2xl mx-auto">
                  Experience the future of secure, decentralized storage with biometric authentication
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/auth">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-3"
                    >
                      Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link href="/help">
                    <Button
                      variant="outline"
                      size="lg"
                      className="border-purple-300 text-purple-300 hover:bg-purple-300 hover:text-purple-900 px-8 py-3 bg-transparent"
                    >
                      View Documentation
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
