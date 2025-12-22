import './globals.css'

export const metadata = {
  title: 'Your First Move',
  description: 'One instruction at a time. No planning. No advice. Just action.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  )
}



