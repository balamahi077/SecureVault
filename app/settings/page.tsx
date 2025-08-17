"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Settings,
  Shield,
  Camera,
  Key,
  Trash2,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Eye,
  Lock,
  Globe,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { useToast } from "@/hooks/use-toast"

export default function SettingsPage() {
  const [loading, setLoading] = useState(false)
  const [settings, setSettings] = useState({
    notifications: true,
    autoBackup: true,
    twoFactor: false,
    biometricLogin: true,
    encryptionLevel: "high",
    storageLimit: "10GB",
    piUrl: "http://192.168.1.100:5000",
    contractAddress: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  })

  const { toast } = useToast()

  const handleSettingChange = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  const saveSettings = async () => {
    setLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setLoading(false)

    toast({
      title: "Settings Saved",
      description: "Your preferences have been updated successfully",
    })
  }

  const resetToDefaults = () => {
    setSettings({
      notifications: true,
      autoBackup: true,
      twoFactor: false,
      biometricLogin: true,
      encryptionLevel: "high",
      storageLimit: "10GB",
      piUrl: "http://192.168.1.100:5000",
      contractAddress: "0x5FbDB2315678afecb367f032d93F642f64180aa3",
    })

    toast({
      title: "Settings Reset",
      description: "All settings have been reset to default values",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />

      <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-4">
              <Settings className="h-8 w-8 text-purple-400" />
              <h1 className="text-4xl font-bold text-white">Settings</h1>
            </div>
            <p className="text-xl text-gray-300">Configure your SecureVault preferences and security options</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Tabs defaultValue="general" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-white/5 border-white/10">
                <TabsTrigger value="general" className="data-[state=active]:bg-purple-600">
                  General
                </TabsTrigger>
                <TabsTrigger value="security" className="data-[state=active]:bg-purple-600">
                  Security
                </TabsTrigger>
                <TabsTrigger value="system" className="data-[state=active]:bg-purple-600">
                  System
                </TabsTrigger>
                <TabsTrigger value="advanced" className="data-[state=active]:bg-purple-600">
                  Advanced
                </TabsTrigger>
              </TabsList>

              <TabsContent value="general" className="space-y-6">
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">General Preferences</CardTitle>
                    <CardDescription className="text-gray-300">
                      Configure your basic application settings
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <Label className="text-white">Push Notifications</Label>
                        <p className="text-sm text-gray-400">
                          Receive notifications for file operations and security events
                        </p>
                      </div>
                      <Switch
                        checked={settings.notifications}
                        onCheckedChange={(checked) => handleSettingChange("notifications", checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <Label className="text-white">Auto Backup</Label>
                        <p className="text-sm text-gray-400">Automatically backup files to multiple IPFS nodes</p>
                      </div>
                      <Switch
                        checked={settings.autoBackup}
                        onCheckedChange={(checked) => handleSettingChange("autoBackup", checked)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white">Storage Limit</Label>
                      <select
                        className="w-full p-2 bg-white/10 border border-white/20 rounded-md text-white"
                        value={settings.storageLimit}
                        onChange={(e) => handleSettingChange("storageLimit", e.target.value)}
                      >
                        <option value="5GB" className="bg-slate-800">
                          5 GB
                        </option>
                        <option value="10GB" className="bg-slate-800">
                          10 GB
                        </option>
                        <option value="25GB" className="bg-slate-800">
                          25 GB
                        </option>
                        <option value="50GB" className="bg-slate-800">
                          50 GB
                        </option>
                        <option value="100GB" className="bg-slate-800">
                          100 GB
                        </option>
                      </select>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="security" className="space-y-6">
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Security Settings
                    </CardTitle>
                    <CardDescription className="text-gray-300">
                      Manage your authentication and encryption preferences
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <Label className="text-white">Biometric Login</Label>
                        <p className="text-sm text-gray-400">Use face recognition for authentication</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className="bg-green-600">Active</Badge>
                        <Switch
                          checked={settings.biometricLogin}
                          onCheckedChange={(checked) => handleSettingChange("biometricLogin", checked)}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <Label className="text-white">Two-Factor Authentication</Label>
                        <p className="text-sm text-gray-400">Add an extra layer of security with 2FA</p>
                      </div>
                      <Switch
                        checked={settings.twoFactor}
                        onCheckedChange={(checked) => handleSettingChange("twoFactor", checked)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white">Encryption Level</Label>
                      <select
                        className="w-full p-2 bg-white/10 border border-white/20 rounded-md text-white"
                        value={settings.encryptionLevel}
                        onChange={(e) => handleSettingChange("encryptionLevel", e.target.value)}
                      >
                        <option value="standard" className="bg-slate-800">
                          Standard (AES-128)
                        </option>
                        <option value="high" className="bg-slate-800">
                          High (AES-256)
                        </option>
                        <option value="maximum" className="bg-slate-800">
                          Maximum (AES-256 + RSA)
                        </option>
                      </select>
                    </div>

                    <Alert className="border-yellow-500/50 bg-yellow-500/10">
                      <AlertTriangle className="h-4 w-4 text-yellow-400" />
                      <AlertDescription className="text-yellow-300">
                        Changing encryption level will require re-enrollment of biometric data
                      </AlertDescription>
                    </Alert>

                    <div className="flex gap-4">
                      <Button
                        variant="outline"
                        className="border-purple-300 text-purple-300 hover:bg-purple-300 hover:text-purple-900 bg-transparent"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Re-enroll Face
                      </Button>
                      <Button
                        variant="outline"
                        className="border-blue-300 text-blue-300 hover:bg-blue-300 hover:text-blue-900 bg-transparent"
                      >
                        <Key className="h-4 w-4 mr-2" />
                        Generate New Keys
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="system" className="space-y-6">
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white flex items-center gap-2">
                      <Camera className="h-5 w-5" />
                      System Configuration
                    </CardTitle>
                    <CardDescription className="text-gray-300">Configure hardware and network settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label className="text-white">Raspberry Pi URL</Label>
                      <Input
                        value={settings.piUrl}
                        onChange={(e) => handleSettingChange("piUrl", e.target.value)}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="http://192.168.1.100:5000"
                      />
                      <p className="text-sm text-gray-400">IP address and port of your Raspberry Pi camera system</p>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-white">Smart Contract Address</Label>
                      <Input
                        value={settings.contractAddress}
                        onChange={(e) => handleSettingChange("contractAddress", e.target.value)}
                        className="bg-white/10 border-white/20 text-white"
                        placeholder="0x..."
                      />
                      <p className="text-sm text-gray-400">Ethereum contract address for decentralized storage</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Button
                        variant="outline"
                        className="border-green-300 text-green-300 hover:bg-green-300 hover:text-green-900 bg-transparent"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Test Pi Connection
                      </Button>
                      <Button
                        variant="outline"
                        className="border-blue-300 text-blue-300 hover:bg-blue-300 hover:text-blue-900 bg-transparent"
                      >
                        <Globe className="h-4 w-4 mr-2" />
                        Test IPFS Node
                      </Button>
                      <Button
                        variant="outline"
                        className="border-purple-300 text-purple-300 hover:bg-purple-300 hover:text-purple-900 bg-transparent"
                      >
                        <Lock className="h-4 w-4 mr-2" />
                        Test Contract
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">System Status</CardTitle>
                    <CardDescription className="text-gray-300">Current status of system components</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { name: "Raspberry Pi Camera", status: "online", color: "bg-green-600" },
                        { name: "IPFS Node", status: "online", color: "bg-green-600" },
                        { name: "Blockchain Connection", status: "online", color: "bg-green-600" },
                        { name: "Face Recognition Model", status: "loaded", color: "bg-blue-600" },
                      ].map((component, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                          <span className="text-white">{component.name}</span>
                          <Badge className={component.color}>{component.status}</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="advanced" className="space-y-6">
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Advanced Options</CardTitle>
                    <CardDescription className="text-gray-300">
                      Advanced configuration and maintenance tools
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Button
                        variant="outline"
                        className="border-blue-300 text-blue-300 hover:bg-blue-300 hover:text-blue-900 bg-transparent"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export Data
                      </Button>
                      <Button
                        variant="outline"
                        className="border-green-300 text-green-300 hover:bg-green-300 hover:text-green-900 bg-transparent"
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Import Data
                      </Button>
                      <Button
                        variant="outline"
                        className="border-yellow-300 text-yellow-300 hover:bg-yellow-300 hover:text-yellow-900 bg-transparent"
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Sync Blockchain
                      </Button>
                      <Button
                        variant="outline"
                        className="border-purple-300 text-purple-300 hover:bg-purple-300 hover:text-purple-900 bg-transparent"
                      >
                        <Key className="h-4 w-4 mr-2" />
                        Backup Keys
                      </Button>
                    </div>

                    <Alert className="border-red-500/50 bg-red-500/10">
                      <AlertTriangle className="h-4 w-4 text-red-400" />
                      <AlertDescription className="text-red-300">
                        <strong>Danger Zone:</strong> These actions cannot be undone
                      </AlertDescription>
                    </Alert>

                    <div className="space-y-4 p-4 border border-red-500/50 rounded-lg bg-red-500/5">
                      <h3 className="text-white font-medium">Danger Zone</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Button variant="destructive" className="bg-red-600 hover:bg-red-700">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete All Files
                        </Button>
                        <Button variant="destructive" className="bg-red-600 hover:bg-red-700">
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Reset System
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Save Button */}
            <div className="flex justify-between items-center mt-8">
              <Button
                variant="outline"
                onClick={resetToDefaults}
                className="border-gray-300 text-gray-300 hover:bg-gray-300 hover:text-gray-900 bg-transparent"
              >
                Reset to Defaults
              </Button>
              <Button
                onClick={saveSettings}
                disabled={loading}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                {loading ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </div>
                ) : (
                  "Save Settings"
                )}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
