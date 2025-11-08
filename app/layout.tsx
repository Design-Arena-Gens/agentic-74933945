export const metadata = {
  title: 'WhatsApp Inventory Bot',
  description: 'WhatsApp chatbot connected to Google Sheets for order and inventory management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  )
}
