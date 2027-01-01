import './globals.css'

export const metadata = {
  title: 'HeyJames — Schuldhulp via AI',
  description: 'Cloud-first architectuur voor digitale schuldenoplossing',
}

export default function RootLayout({ children }) {
  return (
    <html lang="nl">
      <body style={{ margin: 0, padding: 0, fontFamily: "'Nunito', 'DM Sans', system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  )
}
