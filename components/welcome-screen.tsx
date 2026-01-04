"use client"

import { useState } from "react"
import BevelBox from "./ui/bevel-box"
import PixelButton from "./ui/pixel-button"
import ScrollingCards from "./ui/scrolling-cards"
import FloatingParticles from "./ui/floating-particles"

interface WelcomeScreenProps {
  onStart: (username: string) => void
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [username, setUsername] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (username.trim()) {
      onStart(username.trim())
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center py-8 px-4 overflow-hidden relative">
      <FloatingParticles />

      <ScrollingCards direction="left" position="top" />

      <div className="z-10 flex flex-col items-center justify-center space-y-12 max-w-2xl w-full">
        <div className="relative">
          <div className="absolute inset-0 blur-2xl opacity-50 bg-gradient-to-r from-primary via-secondary to-accent"></div>
          <BevelBox className="relative bg-primary p-10 shadow-2xl" borderWidth={8} shadowDepth={8}>
            <h1
              className="text-pixel-xl text-primary-foreground text-center tracking-wider"
              style={{
                fontSize: "4rem",
                textShadow: "6px 6px 0 #000, -2px -2px 0 rgba(255, 255, 255, 0.3), 0 0 30px #ffe478",
              }}
            >
              SOLITAIRE
            </h1>
          </BevelBox>
        </div>

        <div className="flex items-center justify-center gap-4">
          <span className="text-5xl text-accent animate-pulse">★</span>
          <span className="text-5xl text-secondary animate-pulse" style={{ animationDelay: "0.3s" }}>
            ★
          </span>
          <span className="text-5xl text-accent animate-pulse" style={{ animationDelay: "0.6s" }}>
            ★
          </span>
          <span className="text-5xl text-secondary animate-pulse" style={{ animationDelay: "0.9s" }}>
            ★
          </span>
          <span className="text-5xl text-accent animate-pulse" style={{ animationDelay: "1.2s" }}>
            ★
          </span>
        </div>

        <div className="w-full max-w-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <BevelBox className="bg-secondary p-8" borderWidth={6} shadowDepth={6}>
              <label htmlFor="username" className="block text-pixel text-secondary-foreground mb-6 text-center text-xl">
                ENTER YOUR NAME
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                maxLength={20}
                className="w-full px-6 py-5 bg-input text-card-foreground text-center font-pixel text-xl focus:outline-none uppercase"
                style={{
                  border: "4px solid #f4f4f4",
                  boxShadow:
                    "inset 4px 4px 0 rgba(0, 0, 0, 0.5), inset -4px -4px 0 rgba(255, 255, 255, 0.2), 0 0 20px rgba(255, 228, 120, 0.5)",
                }}
                placeholder="PLAYER"
                autoFocus
              />
            </BevelBox>
            <PixelButton type="submit" disabled={!username.trim()} className="w-full text-2xl" size="lg" withGlow>
              ▶ START GAME ◀
            </PixelButton>
          </form>
        </div>
      </div>

      <ScrollingCards direction="right" position="bottom" />
    </div>
  )
}
