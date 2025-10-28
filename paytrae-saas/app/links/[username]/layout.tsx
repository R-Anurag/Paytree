import type React from "react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "paytrae - Share Your Links",
  description: "Check out my links on paytrae",
}

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
