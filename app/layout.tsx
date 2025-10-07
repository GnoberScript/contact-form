import './globals.css'

export const metadata = {
  title: 'Contact Form',
  description: 'Simple contact form with Next.js and MySQL',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}