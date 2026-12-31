"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import Link from "next/link"

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (!localStorage.getItem("cookie-consent")) {
      const timer = setTimeout(() => setShowBanner(true), 2000)
      return () => clearTimeout(timer)
    }
  }, [])

  const saveConsent = (consent: "all" | "necessary") => {
    localStorage.setItem("cookie-consent", consent)
    setShowBanner(false)
  }

  if (!mounted) return null

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.aside
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 32 }}
          transition={{ type: "spring", stiffness: 400, damping: 40 }}
          className="fixed inset-x-0 bottom-0 z-50 p-4 sm:p-6"
          aria-label="Cookie consent"
        >
          <div className="mx-auto max-w-4xl rounded-md border border-border bg-background p-4 text-foreground shadow-lg sm:p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h2 className="mb-2 text-base font-bold tracking-tight">Cookie Consent</h2>
                <p className="mb-5 text-[13px] leading-relaxed text-muted-foreground">
                  This website uses cookies to enhance your browsing experience, serve personalized content, and analyze
                  our traffic. By selecting “Accept All,” you consent to our use of cookies. You can also choose to allow
                  only necessary cookies.
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => saveConsent("necessary")}
                className="-mr-2 -mt-2 h-8 w-8 shrink-0 text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label="Close cookie consent"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button onClick={() => saveConsent("all")} className="rounded-md bg-foreground text-[13px] font-bold text-background hover:bg-foreground/85">
                Accept All
              </Button>
              <Button variant="outline" onClick={() => saveConsent("necessary")} className="rounded-md border-border bg-transparent text-[13px] text-foreground hover:bg-muted">
                Necessary Only
              </Button>
              <Button variant="link" asChild className="px-0 text-[13px] text-foreground underline">
                <Link href="/privacy-policy">Privacy Policy</Link>
              </Button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
