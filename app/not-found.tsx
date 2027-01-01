"use client"

import Link from "next/link"
import { Syne } from "next/font/google"

const syne = Syne({ subsets: ["latin"], weight: ["700", "800"] })

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20">
      <p className={`${syne.className} text-[clamp(96px,22vw,220px)] font-extrabold leading-none tracking-tighter`}>404</p>
      <div className="mt-8 border-t border-border pt-8">
        <h1 className={`${syne.className} mb-3 text-3xl font-bold tracking-tight md:text-4xl`}>Page not found</h1>
        <p className="mb-8 max-w-md text-lg text-muted-foreground">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/" className="rounded-md bg-foreground px-6 py-3 text-sm font-bold text-background">Back to home</Link>
          <Link href="/projects" className="rounded-md border border-border px-6 py-3 text-sm font-bold hover:border-foreground">Browse projects</Link>
          <button onClick={() => window.history.back()} className="px-3 py-3 text-sm hover:underline">← Go back</button>
        </div>
      </div>
    </main>
  )
}
