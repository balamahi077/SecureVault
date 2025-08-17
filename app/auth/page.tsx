"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { ethers } from "ethers"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Wallet, Camera, Shield, CheckCircle, Eye, Fingerprint, Lock, ArrowRight } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { Navbar } from "@/components/navbar"

const CONTRACT_ADDRESS = "0x5FbDB2315678afecb367f032d93F642f64180aa3"
const CONTRACT_ABI = [
  "function enrollFace(string memory _faceEmbeddingCID) external",
  "function getFaceEmbeddingCID() external view returns (string memory)",
  "function getUserInfo() external view returns (bool, uint256, uint256, string memory)",
]

const RASPBERRY_PI_URL = process.env.NEXT_PUBLIC_PI_URL || "http://192.168.1.100:5000"

export default function AuthPage() {
  const [walletAddress, setWalletAddress] = useState<string>("")
  const [provider, setProvider] = useState<ethers.providers.Web3Provider | null>(null)
  const [contract, setContract] = useState<ethers.Contract | null>(null)
  const [isEnrolled, setIsEnrolled] = useState(false)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [progress, setProgress] = useState(0)
  const [piStatus, setPiStatus] = useState<"online" | "offline" | "checking">("checking")

  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    checkPiStatus()
  }, [])

  useEffect(() => {
    const progressValue = (step / 4) * 100
    setProgress(progressValue)
  }, [step])

  const checkPiStatus = async () => {
    try {
      const response = await fetch(`${RASPBERRY_PI_URL}/health`)
      if (response.ok) {
        setPiStatus("online")
      } else {
        setPiStatus("offline")
      }
    } catch (error) {
      setPiStatus("offline")
    }
  }

  const connectWallet = async () => {
    try {
      if (typeof window.ethereum === "undefined") {
        toast({
          title: "MetaMask Required",
          description: "Please install MetaMask to continue",
          variant: "destructive",
        })
        return
      }

      setLoading(true)
      const web3Provider = new ethers.providers.Web3Provider(window.ethereum)
      await web3Provider.send("eth_requestAccounts", [])
      const signer = web3Provider.getSigner()
      const address = await signer.getAddress()

      setWalletAddress(address)
      setProvider(web3Provider)

      const contractInstance = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer)
      setContract(contractInstance)

      // Check if user is enrolled
      const userInfo = await contractInstance.getUserInfo()
      setIsEnrolled(userInfo[0])

      setStep(2)
      toast({
        title: "Wallet Connected",
        description: "Successfully connected to MetaMask",
      })
    } catch (error) {
      console.error("Wallet connection error:", error)
      toast({
        title: "Connection Failed",
        description: "Failed to connect wallet",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const enrollFace = async () => {
    if (!contract) return

    setLoading(true)
    try {
      setStep(3)
      toast({
        title: "Face Enrollment",
        description: "Please look at the Raspberry Pi camera...",
      })

      const response = await fetch(`${RASPBERRY_PI_URL}/enroll`, {
        method: "POST",
      })

      if (!response.ok) {
        throw new Error("Failed to communicate with Raspberry Pi")
      }

      const data = await response.json()

      if (data.status === "success") {
        // Simulate IPFS upload
        const encryptedEncoding = btoa(
          JSON.stringify({
            encoding: data.encoding,
            timestamp: Date.now(),
            address: walletAddress,
          }),
        )

        // Simulate blockchain transaction
        await new Promise((resolve) => setTimeout(resolve, 2000))

        setIsEnrolled(true)
        setStep(4)

        toast({
          title: "Enrollment Successful",
          description: "Your face has been enrolled successfully!",
        })

        // Redirect to dashboard after success
        setTimeout(() => {
          router.push("/dashboard")
        }, 2000)
      } else {
        throw new Error(data.message)
      }
    } catch (error) {
      console.error("Enrollment error:", error)
      toast({
        title: "Enrollment Failed",
        description: "Please try again",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const verifyAndLogin = async () => {
    if (!contract) return

    setLoading(true)
    try {
      toast({
        title: "Face Verification",
        description: "Please look at the camera for verification...",
      })

      // Simulate verification process
      await new Promise((resolve) => setTimeout(resolve, 3000))

      toast({
        title: "Verification Successful",
        description: "Welcome back! Redirecting to dashboard...",
      })

      setTimeout(() => {
        router.push("/dashboard")
      }, 1000)
    } catch (error) {
      console.error("Verification error:", error)
      toast({
        title: "Verification Failed",
        description: "Please try again",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />

      <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-4xl font-bold text-white mb-4">Secure Authentication</h1>
              <p className="text-xl text-gray-300">Connect your wallet and enroll your biometric data</p>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Step {step} of 4</span>
              <span>{progress.toFixed(0)}% Complete</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Status Cards */}
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Wallet className="h-5 w-5" />
                      Wallet Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!walletAddress ? (
                      <div className="space-y-4">
                        <Badge variant="secondary">Disconnected</Badge>
                        <p className="text-gray-400">Connect your MetaMask wallet to continue</p>
                        <Button
                          onClick={connectWallet}
                          disabled={loading}
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600"
                        >
                          {loading ? "Connecting..." : "Connect MetaMask"}
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Badge className="bg-green-600">Connected</Badge>
                        <p className="text-sm text-gray-300">
                          {walletAddress.substring(0, 6)}...{walletAddress.substring(38)}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Camera className="h-5 w-5" />
                      Raspberry Pi Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <Badge variant={piStatus === "online" ? "default" : "destructive"}>
                        {piStatus === "checking" ? "Checking..." : piStatus}
                      </Badge>
                      <Button variant="outline" size="sm" onClick={checkPiStatus}>
                        Refresh
                      </Button>
                    </div>
                    {piStatus === "offline" && (
                      <p className="text-sm text-red-400 mt-2">Camera system is offline. Please check connection.</p>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-white">
                      <Shield className="h-5 w-5" />
                      Enrollment Status
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge variant={isEnrolled ? "default" : "secondary"}>
                      {isEnrolled ? "Enrolled" : "Not Enrolled"}
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Main Action Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="bg-white/5 backdrop-blur-sm border-white/10 h-fit">
                <CardHeader>
                  <CardTitle className="text-white text-2xl">
                    {!isEnrolled ? "Biometric Enrollment" : "Face Verification"}
                  </CardTitle>
                  <CardDescription className="text-gray-300">
                    {!isEnrolled
                      ? "Secure your account with face recognition technology"
                      : "Verify your identity to access your files"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {!isEnrolled ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
                        <Eye className="h-8 w-8 text-purple-400" />
                        <div>
                          <h3 className="text-white font-medium">Face Recognition</h3>
                          <p className="text-sm text-gray-400">Advanced biometric security</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                        <Fingerprint className="h-8 w-8 text-blue-400" />
                        <div>
                          <h3 className="text-white font-medium">Unique Identity</h3>
                          <p className="text-sm text-gray-400">Your face is your password</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                        <Lock className="h-8 w-8 text-green-400" />
                        <div>
                          <h3 className="text-white font-medium">Encrypted Storage</h3>
                          <p className="text-sm text-gray-400">Blockchain-secured data</p>
                        </div>
                      </div>

                      <Button
                        onClick={enrollFace}
                        disabled={loading || !walletAddress || piStatus !== "online"}
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 py-3"
                        size="lg"
                      >
                        {loading ? (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Enrolling Face...
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Camera className="h-5 w-5" />
                            Enroll Your Face
                            <ArrowRight className="h-5 w-5" />
                          </div>
                        )}
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="text-center p-6 bg-green-500/10 rounded-lg border border-green-500/20">
                        <CheckCircle className="h-12 w-12 text-green-400 mx-auto mb-3" />
                        <h3 className="text-white font-medium mb-2">Face Enrolled Successfully</h3>
                        <p className="text-sm text-gray-400">You can now access your secure vault</p>
                      </div>

                      <Button
                        onClick={verifyAndLogin}
                        disabled={loading || piStatus !== "online"}
                        className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 py-3"
                        size="lg"
                      >
                        {loading ? (
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Verifying...
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Eye className="h-5 w-5" />
                            Verify & Access Vault
                            <ArrowRight className="h-5 w-5" />
                          </div>
                        )}
                      </Button>
                    </div>
                  )}

                  {step === 4 && (
                    <Alert className="border-green-500/50 bg-green-500/10">
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <AlertDescription className="text-green-300">
                        Setup complete! Redirecting to your dashboard...
                      </AlertDescription>
                    </Alert>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
