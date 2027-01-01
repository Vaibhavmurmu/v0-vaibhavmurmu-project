import type React from "react"
import "@/app/globals.css"
import { DM_Sans } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/context/language-context"
import Header from "@/components/header"
import Footer from "@/components/footer"
import Chatbot from "@/components/chatbot"
import ThemeTransition from "@/components/theme-transition"
import PageTransition from "@/components/page-transition"
import ScrollProgress from "@/components/scroll-progress"
import FloatingActionButton from "@/components/floating-action-button"
import CookieConsent from "@/components/cookie-consent"
//mimport { Analytics } from "@vercel/analytics/next"
// Temporarily remove problematic components
// import KeyboardShortcuts from "@/components/keyboard-shortcuts"
// import UIInteractions from "@/components/ui-interactions"
import type { Metadata } from "next"

const dmSans = DM_Sans({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ram Murmu | Personal Portfolio",
  description:
    "Personal portfolio website of Ram Murmu, Founder & CEO of RunAsh AI.",
    generator: 'agents harness'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={dmSans.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {/* <LanguageProvider> */}
            <ThemeTransition />
            <ScrollProgress />
            {/*  <Header /> */}
            <PageTransition>{children}</PageTransition>
            {/*  <Footer /> */}
            {/* <Chatbot /> */}
            {/* <FloatingActionButton /> */}
            <CookieConsent />
            {/* Temporarily remove problematic components */}
            {/* <KeyboardShortcuts /> */}
            {/* <UIInteractions /> */}
            {/* </LanguageProvider> */}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
