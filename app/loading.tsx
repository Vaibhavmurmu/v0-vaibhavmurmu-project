// app/loading.tsx — global route loading UI (Next.js App Router Suspense boundary)
import { Syne } from "next/font/google"

const syne = Syne({ subsets: ["latin"], weight: "800" })

export default function Loading() {
  return (
    <>
      <style>{`
        .rl-root{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;background:#fff;color:#101214}
        .dark .rl-root{background:#0a0b0d;color:#f4f5f6}
        .rl-name{font-size:24px;letter-spacing:-.03em}
        .rl-track{width:160px;height:2px;overflow:hidden;position:relative}
        .rl-track::before{content:"";position:absolute;inset:0;background:currentColor;opacity:.12}
        .rl-fill{width:40%;height:100%;background:currentColor;animation:rl-move 1.1s ease-in-out infinite}
        @keyframes rl-move{from{transform:translateX(-100%)}to{transform:translateX(250%)}}
        @media(prefers-reduced-motion:reduce){.rl-fill{animation:none;width:100%}}
      `}</style>
      <div className="rl-root" role="status" aria-label="Loading">
        <span className={`rl-name ${syne.className}`} aria-hidden="true">Ram Murmu</span>
        <div className="rl-track" aria-hidden="true"><div className="rl-fill" /></div>
      </div>
    </>
  )
}
