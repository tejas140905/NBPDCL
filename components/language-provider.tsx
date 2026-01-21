"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "en" | "hi"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Header
    "nav.home": "Home",
    "nav.feedback": "Submit Feedback",
    "nav.dashboard": "Dashboard",
    "nav.login": "Login",
    "nav.signup": "Sign Up",
    "nav.logout": "Logout",
    "nav.language": "Language",

    // Home Page
    "home.title": "North Bihar Power Distribution Company Limited",
    "home.subtitle": "Serving Bihar with Reliable Power Distribution",
    "home.description":
      "NBPDCL is committed to providing quality electricity services to the people of North Bihar. Submit your feedback, complaints, or suggestions to help us serve you better.",
    "home.submit_feedback": "Submit Feedback",
    "home.track_complaint": "Track Complaint",
    "home.emergency": "Emergency Contact",
    "home.services": "Our Services",
    "home.new_connection": "New Connection",
    "home.bill_payment": "Bill Payment",
    "home.outage_report": "Report Outage",
    "home.customer_care": "Customer Care",

    // Feedback Form
    "feedback.title": "Submit Your Feedback",
    "feedback.category": "Category",
    "feedback.subject": "Subject",
    "feedback.description": "Description",
    "feedback.priority": "Priority",
    "feedback.location": "Location",
    "feedback.contact": "Contact Number",
    "feedback.attachment": "Attachment",
    "feedback.submit": "Submit Feedback",
    "feedback.success": "Feedback submitted successfully!",

    // Auth
    "auth.login": "Login",
    "auth.signup": "Sign Up",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.full_name": "Full Name",
    "auth.phone": "Phone Number",
    "auth.address": "Address",

    // Dashboard
    "dashboard.title": "Admin Dashboard",
    "dashboard.total_feedback": "Total Feedback",
    "dashboard.resolved": "Resolved",
    "dashboard.pending": "Pending",
    "dashboard.high_priority": "High Priority",
    "dashboard.recent_feedback": "Recent Feedback",
    "dashboard.analytics": "Analytics",

    // Voice Assistant
    "voice.assistant": "Voice Assistant",
    "voice.listening": "Listening...",
    "voice.speak": "Speak your query",
    "voice.quick_actions": "Quick Actions",
    "voice.bill_inquiry": "Bill Inquiry",
    "voice.outage_report": "Report Outage",
    "voice.new_connection": "New Connection",
    "voice.complaint_status": "Complaint Status",
  },
  hi: {
    // Header
    "nav.home": "होम",
    "nav.feedback": "फीडबैक दें",
    "nav.dashboard": "डैशबोर्ड",
    "nav.login": "लॉगिन",
    "nav.signup": "साइन अप",
    "nav.logout": "लॉगआउट",
    "nav.language": "भाषा",

    // Home Page
    "home.title": "उत्तर बिहार पावर डिस्ट्रिब्यूशन कंपनी लिमिटेड",
    "home.subtitle": "विश्वसनीय पावर वितरण के साथ बिहार की सेवा",
    "home.description":
      "NBPDCL उत्तर बिहार के लोगों को गुणवत्तापूर्ण बिजली सेवाएं प्रदान करने के लिए प्रतिबद्ध है। आपकी बेहतर सेवा के लिए अपनी प्रतिक्रिया, शिकायतें या सुझाव दें।",
    "home.submit_feedback": "फीडबैक दें",
    "home.track_complaint": "शिकायत ट्रैक करें",
    "home.emergency": "आपातकालीन संपर्क",
    "home.services": "हमारी सेवाएं",
    "home.new_connection": "नया कनेक्शन",
    "home.bill_payment": "बिल भुगतान",
    "home.outage_report": "आउटेज रिपोर्ट",
    "home.customer_care": "ग्राहक सेवा",

    // Feedback Form
    "feedback.title": "अपनी प्रतिक्रिया दें",
    "feedback.category": "श्रेणी",
    "feedback.subject": "विषय",
    "feedback.description": "विवरण",
    "feedback.priority": "प्राथमिकता",
    "feedback.location": "स्थान",
    "feedback.contact": "संपर्क नंबर",
    "feedback.attachment": "अटैचमेंट",
    "feedback.submit": "फीडबैक जमा करें",
    "feedback.success": "फीडबैक सफलतापूर्वक जमा किया गया!",

    // Auth
    "auth.login": "लॉगिन",
    "auth.signup": "साइन अप",
    "auth.email": "ईमेल",
    "auth.password": "पासवर्ड",
    "auth.full_name": "पूरा नाम",
    "auth.phone": "फोन नंबर",
    "auth.address": "पता",

    // Dashboard
    "dashboard.title": "एडमिन डैशबोर्ड",
    "dashboard.total_feedback": "कुल फीडबैक",
    "dashboard.resolved": "हल किया गया",
    "dashboard.pending": "लंबित",
    "dashboard.high_priority": "उच्च प्राथमिकता",
    "dashboard.recent_feedback": "हाल की प्रतिक्रिया",
    "dashboard.analytics": "विश्लेषण",

    // Voice Assistant
    "voice.assistant": "वॉयस असिस्टेंट",
    "voice.listening": "सुन रहा है...",
    "voice.speak": "अपना प्रश्न बोलें",
    "voice.quick_actions": "त्वरित कार्य",
    "voice.bill_inquiry": "बिल पूछताछ",
    "voice.outage_report": "आउटेज रिपोर्ट",
    "voice.new_connection": "नया कनेक्शन",
    "voice.complaint_status": "शिकायत स्थिति",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "hi")) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["en"]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

// ChatBox Component
import { FormEvent, ChangeEvent } from 'react';

const ChatBox: React.FC = () => {
  const [query, setQuery] = useState<string>('');
  const [response, setResponse] = useState<string>('');
  const { t } = useLanguage();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/ask-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });

      const data = await res.json();
      setResponse(data.reply || 'No response from AI.');
    } catch (error) {
      console.error('Error communicating with AI:', error);
      setResponse('Error connecting to AI service.');
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  return (
    <div className="chat-box p-4 bg-white shadow rounded-xl max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">{t("voice.assistant")}</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder={t("voice.speak")}
          className="border border-gray-300 p-2 rounded-md"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Ask
        </button>
      </form>

      {response && (
        <div className="mt-4 p-2 bg-gray-100 rounded">
          <p>🤖 {response}</p>
        </div>
      )}

      <div className="mt-6">
        <h3 className="text-md font-semibold mb-2">{t("voice.quick_actions")}</h3>
        <ul className="list-disc ml-5 text-sm text-gray-700">
          <li>{t("voice.bill_inquiry")}</li>
          <li>{t("voice.outage_report")}</li>
          <li>{t("voice.new_connection")}</li>
          <li>{t("voice.complaint_status")}</li>
        </ul>
      </div>
    </div>
  );
};

export default ChatBox;

