"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"
import { Mic, MicOff, MessageCircle, X, Phone, FileText, Zap, HelpCircle } from "lucide-react"

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [response, setResponse] = useState("")
  const { t } = useLanguage()

  const handleVoiceToggle = () => {
    if (isListening) {
      setIsListening(false)
      // Simulate voice recognition stopping
      setTranscript("How can I check my electricity bill?")
      setResponse(
        "You can check your electricity bill by logging into your account or calling our customer service at 1912.",
      )
    } else {
      setIsListening(true)
      setTranscript("")
      setResponse("")
      // Simulate voice recognition starting
      setTimeout(() => {
        setIsListening(false)
        setTranscript("How can I check my electricity bill?")
        setResponse(
          "You can check your electricity bill by logging into your account or calling our customer service at 1912.",
        )
      }, 3000)
    }
  }

  const quickActions = [
    {
      icon: FileText,
      label: t("voice.bill_inquiry"),
      action: () => setResponse("To check your bill, please visit our website or call 1912."),
    },
    {
      icon: Zap,
      label: t("voice.outage_report"),
      action: () => setResponse("To report a power outage, please call 1912 or submit a complaint online."),
    },
    {
      icon: Phone,
      label: t("voice.new_connection"),
      action: () => setResponse("For new connection, please visit our office with required documents."),
    },
    {
      icon: HelpCircle,
      label: t("voice.complaint_status"),
      action: () => setResponse("You can track your complaint status using your ticket ID on our website."),
    },
  ]

  return (
    <>
      {/* Floating Assistant Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg"
          size="icon"
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </div>

      {/* Assistant Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="h-5 w-5" />
                <span>{t("voice.assistant")}</span>
              </CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Voice Control */}
              <div className="text-center">
                <Button
                  onClick={handleVoiceToggle}
                  className={`h-16 w-16 rounded-full ${
                    isListening ? "bg-red-500 hover:bg-red-600 animate-pulse" : "bg-blue-500 hover:bg-blue-600"
                  }`}
                  size="icon"
                >
                  {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                </Button>
                <p className="mt-2 text-sm text-gray-600">{isListening ? t("voice.listening") : t("voice.speak")}</p>
              </div>

              {/* Transcript */}
              {transcript && (
                <div className="bg-gray-100 p-3 rounded-lg">
                  <p className="text-sm font-medium">You said:</p>
                  <p className="text-sm">{transcript}</p>
                </div>
              )}

              {/* Response */}
              {response && (
                <div className="bg-blue-50 p-3 rounded-lg">
                  <p className="text-sm font-medium">Assistant:</p>
                  <p className="text-sm">{response}</p>
                </div>
              )}

              {/* Quick Actions */}
              <div>
                <p className="text-sm font-medium mb-2">{t("voice.quick_actions")}</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={action.action}
                      className="flex items-center space-x-2 h-auto p-3"
                    >
                      <action.icon className="h-4 w-4" />
                      <span className="text-xs">{action.label}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  )
}
