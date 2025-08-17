"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Upload,
  Download,
  FileText,
  ImageIcon,
  Video,
  Music,
  Trash2,
  Eye,
  Shield,
  Activity,
  HardDrive,
  Clock,
  Lock,
  Globe,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { useToast } from "@/hooks/use-toast"

interface FileItem {
  id: string
  name: string
  type: "document" | "image" | "video" | "audio"
  size: number
  uploadDate: string
  lastAccessed: string
  isEncrypted: boolean
}

const mockFiles: FileItem[] = [
  {
    id: "1",
    name: "Project_Proposal.pdf",
    type: "document",
    size: 2048000,
    uploadDate: "2024-01-15",
    lastAccessed: "2024-01-20",
    isEncrypted: true,
  },
  {
    id: "2",
    name: "Profile_Picture.jpg",
    type: "image",
    size: 1024000,
    uploadDate: "2024-01-14",
    lastAccessed: "2024-01-19",
    isEncrypted: true,
  },
  {
    id: "3",
    name: "Demo_Video.mp4",
    type: "video",
    size: 15728640,
    uploadDate: "2024-01-13",
    lastAccessed: "2024-01-18",
    isEncrypted: true,
  },
]

export default function DashboardPage() {
  const [files, setFiles] = useState<FileItem[]>(mockFiles)
  const [storageUsed, setStorageUsed] = useState(75)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getFileIcon = (type: string) => {
    switch (type) {
      case "document":
        return FileText
      case "image":
        return ImageIcon
      case "video":
        return Video
      case "audio":
        return Music
      default:
        return FileText
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setLoading(true)

    // Simulate upload process
    setTimeout(() => {
      const newFile: FileItem = {
        id: Date.now().toString(),
        name: file.name,
        type: file.type.startsWith("image/")
          ? "image"
          : file.type.startsWith("video/")
            ? "video"
            : file.type.startsWith("audio/")
              ? "audio"
              : "document",
        size: file.size,
        uploadDate: new Date().toISOString().split("T")[0],
        lastAccessed: new Date().toISOString().split("T")[0],
        isEncrypted: true,
      }

      setFiles((prev) => [newFile, ...prev])
      setStorageUsed((prev) => Math.min(prev + 5, 100))
      setLoading(false)

      toast({
        title: "File Uploaded",
        description: `${file.name} has been securely uploaded to IPFS`,
      })
    }, 2000)
  }

  const handleFileDelete = (fileId: string) => {
    const file = files.find((f) => f.id === fileId)
    setFiles((prev) => prev.filter((f) => f.id !== fileId))
    setStorageUsed((prev) => Math.max(prev - 5, 0))

    toast({
      title: "File Deleted",
      description: `${file?.name} has been removed from your vault`,
    })
  }

  const stats = [
    { label: "Total Files", value: files.length.toString(), icon: FileText, color: "text-blue-400" },
    { label: "Storage Used", value: `${storageUsed}%`, icon: HardDrive, color: "text-green-400" },
    { label: "Last Access", value: "2 hours ago", icon: Clock, color: "text-purple-400" },
    { label: "Security Level", value: "Maximum", icon: Shield, color: "text-red-400" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar />

      <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-4xl font-bold text-white mb-2">Welcome to Your Vault</h1>
                <p className="text-xl text-gray-300">Manage your secure decentralized storage</p>
              </div>
              <div className="mt-4 md:mt-0">
                <Badge className="bg-green-600 text-white">
                  <Activity className="h-4 w-4 mr-1" />
                  System Online
                </Badge>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-sm">{stat.label}</p>
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                      </div>
                      <stat.icon className={`h-8 w-8 ${stat.color}`} />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Storage Usage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-8"
          >
            <Card className="bg-white/5 backdrop-blur-sm border-white/10">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <HardDrive className="h-5 w-5" />
                  Storage Usage
                </CardTitle>
                <CardDescription className="text-gray-300">
                  {storageUsed}% of your allocated storage is being used
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Progress value={storageUsed} className="h-3" />
                <div className="flex justify-between text-sm text-gray-400 mt-2">
                  <span>Used: {storageUsed}%</span>
                  <span>Available: {100 - storageUsed}%</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Tabs defaultValue="files" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white/5 border-white/10">
                <TabsTrigger value="files" className="data-[state=active]:bg-purple-600">
                  My Files
                </TabsTrigger>
                <TabsTrigger value="upload" className="data-[state=active]:bg-purple-600">
                  Upload
                </TabsTrigger>
                <TabsTrigger value="activity" className="data-[state=active]:bg-purple-600">
                  Activity
                </TabsTrigger>
              </TabsList>

              <TabsContent value="files" className="space-y-4">
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Your Files</CardTitle>
                    <CardDescription className="text-gray-300">
                      All your files are encrypted and stored on IPFS
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {files.length === 0 ? (
                      <div className="text-center py-12">
                        <FileText className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                        <p className="text-gray-400 text-lg">No files uploaded yet</p>
                        <p className="text-gray-500">Upload your first file to get started</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {files.map((file) => {
                          const FileIcon = getFileIcon(file.type)
                          return (
                            <div
                              key={file.id}
                              className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                            >
                              <div className="flex items-center gap-4">
                                <FileIcon className="h-8 w-8 text-purple-400" />
                                <div>
                                  <h3 className="text-white font-medium">{file.name}</h3>
                                  <div className="flex items-center gap-4 text-sm text-gray-400">
                                    <span>{formatFileSize(file.size)}</span>
                                    <span>•</span>
                                    <span>Uploaded {file.uploadDate}</span>
                                    {file.isEncrypted && (
                                      <>
                                        <span>•</span>
                                        <div className="flex items-center gap-1">
                                          <Lock className="h-3 w-3" />
                                          <span>Encrypted</span>
                                        </div>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                                >
                                  <Download className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => handleFileDelete(file.id)}
                                  className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="upload" className="space-y-4">
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Upload Files</CardTitle>
                    <CardDescription className="text-gray-300">
                      Securely upload files to your decentralized vault
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="border-2 border-dashed border-white/20 rounded-lg p-12 text-center hover:border-purple-400 transition-colors">
                      <Upload className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-white text-lg font-medium mb-2">Drop files here or click to browse</h3>
                      <p className="text-gray-400 mb-6">Files will be encrypted and stored on IPFS</p>
                      <input
                        type="file"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="file-upload"
                        disabled={loading}
                      />
                      <label htmlFor="file-upload">
                        <Button
                          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                          disabled={loading}
                        >
                          {loading ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              Uploading...
                            </div>
                          ) : (
                            <>
                              <Upload className="h-4 w-4 mr-2" />
                              Choose File
                            </>
                          )}
                        </Button>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                      <div className="flex items-center gap-3 p-4 bg-green-500/10 rounded-lg border border-green-500/20">
                        <Shield className="h-6 w-6 text-green-400" />
                        <div>
                          <p className="text-white font-medium">Encrypted</p>
                          <p className="text-sm text-gray-400">End-to-end encryption</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-blue-500/10 rounded-lg border border-blue-500/20">
                        <Globe className="h-6 w-6 text-blue-400" />
                        <div>
                          <p className="text-white font-medium">Decentralized</p>
                          <p className="text-sm text-gray-400">Stored on IPFS</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-4 bg-purple-500/10 rounded-lg border border-purple-500/20">
                        <Lock className="h-6 w-6 text-purple-400" />
                        <div>
                          <p className="text-white font-medium">Secure</p>
                          <p className="text-sm text-gray-400">Blockchain verified</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activity" className="space-y-4">
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Recent Activity</CardTitle>
                    <CardDescription className="text-gray-300">
                      Your recent file operations and security events
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { action: "File uploaded", file: "Project_Proposal.pdf", time: "2 hours ago", type: "upload" },
                        { action: "Face verified", file: "Login attempt", time: "3 hours ago", type: "security" },
                        { action: "File downloaded", file: "Profile_Picture.jpg", time: "1 day ago", type: "download" },
                        { action: "File deleted", file: "Old_Document.pdf", time: "2 days ago", type: "delete" },
                      ].map((activity, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-4 p-4 bg-white/5 rounded-lg border border-white/10"
                        >
                          <div
                            className={`p-2 rounded-full ${
                              activity.type === "upload"
                                ? "bg-green-500/20 text-green-400"
                                : activity.type === "security"
                                  ? "bg-blue-500/20 text-blue-400"
                                  : activity.type === "download"
                                    ? "bg-purple-500/20 text-purple-400"
                                    : "bg-red-500/20 text-red-400"
                            }`}
                          >
                            {activity.type === "upload" && <Upload className="h-4 w-4" />}
                            {activity.type === "security" && <Shield className="h-4 w-4" />}
                            {activity.type === "download" && <Download className="h-4 w-4" />}
                            {activity.type === "delete" && <Trash2 className="h-4 w-4" />}
                          </div>
                          <div className="flex-1">
                            <p className="text-white font-medium">{activity.action}</p>
                            <p className="text-sm text-gray-400">{activity.file}</p>
                          </div>
                          <div className="text-sm text-gray-400">{activity.time}</div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
