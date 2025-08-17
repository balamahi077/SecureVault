"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  HelpCircle,
  Book,
  MessageCircle,
  Video,
  FileText,
  Search,
  Send,
  ExternalLink,
  CheckCircle,
  AlertCircle,
  Info,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { useToast } from "@/hooks/use-toast"

const faqs = [
  {
    question: "How does face recognition authentication work?",
    answer:
      "Our system uses advanced computer vision algorithms running on a Raspberry Pi to capture and analyze facial features. Your face data is encrypted and stored on IPFS, with only the hash stored on the blockchain for verification.",
  },
  {
    question: "Is my data secure on IPFS?",
    answer:
      "Yes, all files are encrypted before being uploaded to IPFS. Only you have the decryption keys, which are derived from your biometric data and wallet signature.",
  },
  {
    question: "What happens if my Raspberry Pi goes offline?",
    answer:
      "You can still access your files through the web interface, but new face enrollments and verifications will be temporarily unavailable until the Pi comes back online.",
  },
  {
    question: "Can I access my files from multiple devices?",
    answer:
      "Yes, as long as you have your MetaMask wallet and can complete face verification through any connected Raspberry Pi camera system.",
  },
  {
    question: "How much does storage cost?",
    answer:
      "Storage costs depend on IPFS pinning services and blockchain gas fees. We recommend using Pinata for reliable file pinning, which costs approximately $0.15 per GB per month.",
  },
  {
    question: "What file types are supported?",
    answer:
      "All file types are supported. The system treats files as binary data and encrypts them regardless of format.",
  },
]

const tutorials = [
  {
    title: "Getting Started Guide",
    description: "Complete setup walkthrough from hardware to first file upload",
    duration: "15 min",
    difficulty: "Beginner",
    type: "video",
  },
  {
    title: "Setting up Raspberry Pi",
    description: "Hardware setup and software installation guide",
    duration: "10 min",
    difficulty: "Intermediate",
    type: "article",
  },
  {
    title: "Smart Contract Deployment",
    description: "Deploy your own storage contract on Ethereum",
    duration: "20 min",
    difficulty: "Advanced",
    type: "article",
  },
  {
    title: "Face Recognition Troubleshooting",
    description: "Common issues and solutions for biometric authentication",
    duration: "8 min",
    difficulty: "Beginner",
    type: "video",
  },
]

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))

    setLoading(false)
    setContactForm({ name: "", email: "", subject: "", message: "" })

    toast({
      title: "Message Sent",
      description: "We'll get back to you within 24 hours",
    })
  }

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  )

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
            <div className="flex items-center justify-center gap-3 mb-4">
              <HelpCircle className="h-8 w-8 text-purple-400" />
              <h1 className="text-4xl font-bold text-white">Help Center</h1>
            </div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Find answers, tutorials, and get support for your SecureVault system
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search for help articles, FAQs, or tutorials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400 h-12"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Tabs defaultValue="faq" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-white/5 border-white/10">
                <TabsTrigger value="faq" className="data-[state=active]:bg-purple-600">
                  FAQ
                </TabsTrigger>
                <TabsTrigger value="tutorials" className="data-[state=active]:bg-purple-600">
                  Tutorials
                </TabsTrigger>
                <TabsTrigger value="docs" className="data-[state=active]:bg-purple-600">
                  Documentation
                </TabsTrigger>
                <TabsTrigger value="contact" className="data-[state=active]:bg-purple-600">
                  Contact
                </TabsTrigger>
              </TabsList>

              <TabsContent value="faq" className="space-y-6">
                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Frequently Asked Questions</CardTitle>
                    <CardDescription className="text-gray-300">
                      Common questions and answers about SecureVault
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {filteredFaqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                          <AccordionTrigger className="text-white hover:text-purple-300">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-300">{faq.answer}</AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>

                    {filteredFaqs.length === 0 && searchQuery && (
                      <div className="text-center py-8">
                        <AlertCircle className="h-12 w-12 text-gray-500 mx-auto mb-3" />
                        <p className="text-gray-400">No FAQs found matching your search</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="tutorials" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tutorials.map((tutorial, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-colors h-full">
                        <CardHeader>
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant={tutorial.type === "video" ? "default" : "secondary"}>
                              {tutorial.type === "video" ? (
                                <Video className="h-3 w-3 mr-1" />
                              ) : (
                                <FileText className="h-3 w-3 mr-1" />
                              )}
                              {tutorial.type}
                            </Badge>
                            <Badge variant="outline" className="border-white/20 text-gray-300">
                              {tutorial.duration}
                            </Badge>
                          </div>
                          <CardTitle className="text-white">{tutorial.title}</CardTitle>
                          <CardDescription className="text-gray-300">{tutorial.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center justify-between">
                            <Badge
                              variant={
                                tutorial.difficulty === "Beginner"
                                  ? "default"
                                  : tutorial.difficulty === "Intermediate"
                                    ? "secondary"
                                    : "destructive"
                              }
                            >
                              {tutorial.difficulty}
                            </Badge>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-purple-300 text-purple-300 hover:bg-purple-300 hover:text-purple-900 bg-transparent"
                            >
                              <ExternalLink className="h-4 w-4 mr-1" />
                              View
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="docs" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      title: "API Reference",
                      description: "Complete API documentation for developers",
                      icon: Book,
                      color: "text-blue-400",
                    },
                    {
                      title: "Smart Contracts",
                      description: "Solidity contract documentation and examples",
                      icon: FileText,
                      color: "text-green-400",
                    },
                    {
                      title: "Hardware Setup",
                      description: "Raspberry Pi configuration and troubleshooting",
                      icon: Info,
                      color: "text-purple-400",
                    },
                  ].map((doc, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                        <CardContent className="p-6 text-center">
                          <doc.icon className={`h-12 w-12 ${doc.color} mx-auto mb-4`} />
                          <h3 className="text-white font-semibold mb-2">{doc.title}</h3>
                          <p className="text-gray-400 text-sm mb-4">{doc.description}</p>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                          >
                            <ExternalLink className="h-4 w-4 mr-1" />
                            Read Docs
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                  <CardHeader>
                    <CardTitle className="text-white">Quick Links</CardTitle>
                    <CardDescription className="text-gray-300">Essential documentation and resources</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        "Installation Guide",
                        "Configuration Examples",
                        "Troubleshooting Guide",
                        "Security Best Practices",
                        "Performance Optimization",
                        "Backup and Recovery",
                      ].map((link, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <CheckCircle className="h-4 w-4 text-green-400" />
                          <span className="text-white">{link}</span>
                          <ExternalLink className="h-4 w-4 text-gray-400 ml-auto" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="contact" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                    <CardHeader>
                      <CardTitle className="text-white flex items-center gap-2">
                        <MessageCircle className="h-5 w-5" />
                        Contact Support
                      </CardTitle>
                      <CardDescription className="text-gray-300">
                        Send us a message and we'll get back to you within 24 hours
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleContactSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="text-white text-sm mb-1 block">Name</label>
                            <Input
                              value={contactForm.name}
                              onChange={(e) => setContactForm((prev) => ({ ...prev, name: e.target.value }))}
                              className="bg-white/10 border-white/20 text-white"
                              required
                            />
                          </div>
                          <div>
                            <label className="text-white text-sm mb-1 block">Email</label>
                            <Input
                              type="email"
                              value={contactForm.email}
                              onChange={(e) => setContactForm((prev) => ({ ...prev, email: e.target.value }))}
                              className="bg-white/10 border-white/20 text-white"
                              required
                            />
                          </div>
                        </div>
                        <div>
                          <label className="text-white text-sm mb-1 block">Subject</label>
                          <Input
                            value={contactForm.subject}
                            onChange={(e) => setContactForm((prev) => ({ ...prev, subject: e.target.value }))}
                            className="bg-white/10 border-white/20 text-white"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-white text-sm mb-1 block">Message</label>
                          <Textarea
                            value={contactForm.message}
                            onChange={(e) => setContactForm((prev) => ({ ...prev, message: e.target.value }))}
                            className="bg-white/10 border-white/20 text-white min-h-[120px]"
                            required
                          />
                        </div>
                        <Button
                          type="submit"
                          disabled={loading}
                          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                        >
                          {loading ? (
                            <div className="flex items-center gap-2">
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              Sending...
                            </div>
                          ) : (
                            <>
                              <Send className="h-4 w-4 mr-2" />
                              Send Message
                            </>
                          )}
                        </Button>
                      </form>
                    </CardContent>
                  </Card>

                  <div className="space-y-6">
                    <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                      <CardHeader>
                        <CardTitle className="text-white">Other Ways to Reach Us</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                          <MessageCircle className="h-5 w-5 text-blue-400" />
                          <div>
                            <p className="text-white font-medium">Live Chat</p>
                            <p className="text-sm text-gray-400">Available 24/7</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                          <Book className="h-5 w-5 text-green-400" />
                          <div>
                            <p className="text-white font-medium">Community Forum</p>
                            <p className="text-sm text-gray-400">Get help from other users</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
                          <Video className="h-5 w-5 text-purple-400" />
                          <div>
                            <p className="text-white font-medium">Video Tutorials</p>
                            <p className="text-sm text-gray-400">Step-by-step guides</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-white/5 backdrop-blur-sm border-white/10">
                      <CardHeader>
                        <CardTitle className="text-white">System Status</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {[
                            { service: "API Services", status: "Operational", color: "bg-green-600" },
                            { service: "IPFS Network", status: "Operational", color: "bg-green-600" },
                            { service: "Blockchain Sync", status: "Operational", color: "bg-green-600" },
                            { service: "Face Recognition", status: "Operational", color: "bg-green-600" },
                          ].map((item, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <span className="text-gray-300">{item.service}</span>
                              <Badge className={item.color}>{item.status}</Badge>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
