import './globals.css'

export const metadata = {
  title: 'Baltic Salary Budget Calculator 2026',
  description: 'Plan salary raise budgets and total employer costs for Estonia, Latvia, and Lithuania',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
