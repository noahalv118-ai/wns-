import './globals.css'
import Link from 'next/link'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <nav className="p-4 flex justify-between bg-black border-b border-gray-800">
          <Link href="/" className="font-bold text-neon">Who Needs Speed</Link>
          <div className="space-x-4">
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/results">Results</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}
