# Layouts

Single-page app. Root document shell only; no shared nav/sidebar/footer.

## `app/layout.tsx`
Root HTML shell using Geist fonts and globals.css. No chrome beyond `<body>{children}</body>`.

```tsx
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import './globals.css'

export const metadata: Metadata = {
  title: 'v0 App',
  description: 'Created with v0',
  generator: 'v0.dev',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>{children}</body>
    </html>
  )
}

```

## `app/page.tsx`
Home route mounts the full-screen chess game.

```tsx
import ChessGame from "@/components/chess-game"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <ChessGame />
    </main>
  )
}


```

## Note
There is no AppShell / NavBar / Footer. The play surface is entirely owned by `components/chess-game.tsx`.
