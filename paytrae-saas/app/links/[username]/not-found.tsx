import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
        <p className="text-slate-400 mb-8">This paytrae page doesn't exist or has been removed.</p>
        <Link href="/">
          <Button className="bg-cyan-500 hover:bg-cyan-600 text-white">Back to Home</Button>
        </Link>
      </div>
    </div>
  )
}
