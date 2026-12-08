import { ReactNode } from "react"
import { Metadata } from "next"
import  { Instrument_Sans } from "next/font/google"
import "./globals.css"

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
          { children }
        </body>
      </html>
  )
}

export default RootLayout