import './globals.css'

export const metadata = {
  title: 'LongevityOS - Master Your Healthspan',
  description: 'Bridging the gap between fragmented $500 diagnostic apps and $100,000 elite clinics.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
