"use client"

import { useState } from "react"
import SolitaireGame from "@/components/solitaire-game"
import WelcomeScreen from "@/components/welcome-screen"

export default function Home() {
  const [username, setUsername] = useState<string | null>(null)

  if (!username) {
    return (
      <main className="min-h-screen bg-background">
        <WelcomeScreen onStart={(name) => setUsername(name)} />
      </main>
    )
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-background p-4">
      <SolitaireGame username={username} />
    </main>
  )
}
