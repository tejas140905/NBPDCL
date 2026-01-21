"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Menu, X, Globe, Phone, Mail } from "lucide-react"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  return (
    <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white shadow-lg">
      {/* Top Bar */}
      <div className="bg-blue-950 py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>Emergency: 1912</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>support@nbpdcl.gov.in</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-white hover:text-blue-200">
                  <Globe className="h-4 w-4 mr-2" />
                  {t("nav.language")}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setLanguage("en")}>English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("hi")}>हिंदी</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center space-x-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/5/52/NBPDCL_logo.png"
              alt="NBPDCL Logo"
              className="h-16 w-16 bg-white rounded-full p-2"
              onError={(e) => {
                e.currentTarget.src = "/placeholder.svg?height=64&width=64"
              }}
            />
            <div>
              <h1 className="text-2xl font-bold">{language === "hi" ? "एनबीपीडीसीएल" : "NBPDCL"}</h1>
              <p className="text-blue-200 text-sm">
                {language === "hi"
                  ? "उत्तर बिहार पावर डिस्ट्रिब्यूशन कंपनी लिमिटेड"
                  : "North Bihar Power Distribution Company Limited"}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="hover:text-blue-200 transition-colors">
              {t("nav.home")}
            </Link>
            <Link href="/feedback" className="hover:text-blue-200 transition-colors">
              {t("nav.feedback")}
            </Link>
            <Link href="/dashboard" className="hover:text-blue-200 transition-colors">
              {t("nav.dashboard")}
            </Link>
            <Link href="/login">
              <Button variant="outline" className="text-blue-900 border-white hover:bg-white">
                {t("nav.login")}
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-blue-700 pt-4">
            <div className="flex flex-col space-y-3">
              <Link href="/" className="hover:text-blue-200 transition-colors">
                {t("nav.home")}
              </Link>
              <Link href="/feedback" className="hover:text-blue-200 transition-colors">
                {t("nav.feedback")}
              </Link>
              <Link href="/dashboard" className="hover:text-blue-200 transition-colors">
                {t("nav.dashboard")}
              </Link>
              <Link href="/login" className="hover:text-blue-200 transition-colors">
                {t("nav.login")}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
