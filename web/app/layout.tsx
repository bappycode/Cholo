import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ChatWidget } from "@/components/chat/chat-widget"
import { SiteHeader } from "@/components/site-header"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'})

const heading = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", geist.variable, heading.variable)}
    >
      <body>
        <ThemeProvider>
          <SiteHeader />
          <main>{children}</main>
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  )
}
