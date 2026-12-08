import { ReactNode } from "react"
import { Metadata } from "next"
import  { Instrument_Sans } from "next/font/google"
import "./globals.css"
import Menu from "@/components/layout/menu"
import Footer from "@/components/layout/footer"

export const metadata: Metadata = {
    title: "Sniff",
    description: "szopy"
}

const InstrumentSansFont = Instrument_Sans({
    subsets: ["latin", "latin-ext"],
    variable: "--font-intrument-sans",
    display: "swap"
})

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
      <html lang="en" className={ InstrumentSansFont.variable }>
        <body>
            <Menu />

            <main className="my-32">
                { children }
            </main>

            <Footer />
        </body>
      </html>
  )
}

export default RootLayout