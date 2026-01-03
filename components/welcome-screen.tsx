"use client"

import { useState, useEffect } from "react"
import type { Card } from "@/lib/types"

interface WelcomeScreenProps {
  onStart: (username: string) => void
}

const SUIT_SYMBOLS = {
  spades: "♠",
  hearts: "♥",
  diamonds: "♦",
  clubs: "♣",
}

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const [username, setUsername] = useState("")
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string; size: number }>>([])

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: ["#00ff41", "#00d4ff", "#ff006e", "#ffd700", "#ffff00"][Math.floor(Math.random() * 5)],
      size: Math.random() * 4 + 2,
    }))
    setParticles(newParticles)
  }, [])

  // Create a repeating pattern of cards for animation
  const createScrollingCards = () => {
    const suits: Array<"spades" | "hearts" | "diamonds" | "clubs"> = ["spades", "hearts", "diamonds", "clubs"]
    const ranks: Array<Card["rank"]> = ["A", "K", "Q", "J"]
    const cards: Card[] = []

    // Create multiple sets for seamless scrolling
    for (let deck = 0; deck < 8; deck++) {
      for (const suit of suits) {
        for (const rank of ranks) {
          cards.push({ suit, rank, faceUp: true })
        }
      }
    }

    return cards
  }

  const scrollingCards = createScrollingCards()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (username.trim()) {
      onStart(username.trim())
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center py-8 px-4 overflow-hidden relative">
      {/* Animated particles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full animate-float"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${Math.random() * 10 + 10}s`,
            }}
          />
        ))}
      </div>

      {/* Scrolling Cards Animation - Top */}
      <div className="absolute top-8 w-full overflow-hidden h-20">
        <div className="flex gap-3 animate-scroll-left">
          {scrollingCards.map((card, idx) => {
            const isRed = card.suit === "hearts" || card.suit === "diamonds"
            return (
              <div
                key={`card-top-${idx}`}
                className="min-w-[3.5rem] h-20 bg-white flex flex-col justify-between p-2 transform rotate-12"
                style={{
                  border: "3px solid #f4f4f4",
                  boxShadow:
                    "inset -2px -2px 0 rgba(0, 0, 0, 0.3), inset 2px 2px 0 rgba(255, 255, 255, 0.5), 0 4px 0 rgba(0, 0, 0, 0.5)",
                }}
              >
                <div className={`text-xs font-bold ${isRed ? "text-red-600" : "text-black"}`}>{card.rank}</div>
                <div className={`text-base text-center ${isRed ? "text-red-600" : "text-black"}`}>{SUIT_SYMBOLS[card.suit]}</div>
                <div className={`text-xs font-bold text-right ${isRed ? "text-red-600" : "text-black"}`}>{card.rank}</div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="z-10 flex flex-col items-center justify-center space-y-12 max-w-2xl w-full">

        {/* Title with 16-bit bevel effect */}
        <div className="relative">
          <div className="absolute inset-0 blur-2xl opacity-50 bg-gradient-to-r from-primary via-secondary to-accent"></div>
          <div
            className="relative bg-primary p-10 shadow-2xl"
            style={{
              border: "8px solid",
              borderColor: "#00ff41",
              boxShadow:
                "inset -8px -8px 0 rgba(0, 0, 0, 0.5), inset 8px 8px 0 rgba(255, 255, 255, 0.3), 0 12px 0 rgba(0, 0, 0, 0.5)",
            }}
          >
            <h1
              className="text-pixel-xl text-primary-foreground text-center tracking-wider"
              style={{
                fontSize: "4rem",
                textShadow: "6px 6px 0 #000, -2px -2px 0 rgba(255, 255, 255, 0.3), 0 0 30px #ffff00",
              }}
            >
              SOLITAIRE
            </h1>
          </div>
        </div>

        {/* Stars decoration */}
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

        {/* Username Input Form */}
        <div className="w-full max-w-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div
              className="bg-secondary p-8"
              style={{
                border: "6px solid #00ff41",
                boxShadow:
                  "inset -6px -6px 0 rgba(0, 0, 0, 0.4), inset 6px 6px 0 rgba(255, 255, 255, 0.2), 0 8px 0 rgba(0, 0, 0, 0.5)",
              }}
            >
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
                  border: "4px solid #00ff41",
                  boxShadow:
                    "inset 4px 4px 0 rgba(0, 0, 0, 0.5), inset -4px -4px 0 rgba(255, 255, 255, 0.2), 0 0 20px rgba(255, 215, 0, 0.5)",
                }}
                placeholder="PLAYER"
                autoFocus
              />
            </div>
            <button
              type="submit"
              disabled={!username.trim()}
              className="w-full px-8 py-6 bg-accent text-accent-foreground font-pixel text-2xl disabled:opacity-50 disabled:cursor-not-allowed transition-all relative overflow-hidden group"
              style={{
                border: "6px solid #00ff41",
                boxShadow: !username.trim()
                  ? "inset -6px -6px 0 rgba(0, 0, 0, 0.5), inset 6px 6px 0 rgba(255, 255, 255, 0.2), 0 6px 0 rgba(0, 0, 0, 0.5)"
                  : "inset -6px -6px 0 rgba(0, 0, 0, 0.5), inset 6px 6px 0 rgba(255, 255, 255, 0.3), 0 10px 0 rgba(0, 0, 0, 0.5), 0 0 40px rgba(255, 0, 110, 0.6)",
              }}
            >
              <span className="relative z-10 drop-shadow-lg">▶ START GAME ◀</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 transform -skew-x-12 group-hover:translate-x-full transition-all duration-1000"></div>
            </button>
          </form>
        </div>
      </div>

      {/* Scrolling Cards Animation - Bottom */}
      <div className="absolute bottom-8 w-full overflow-hidden h-20">
        <div className="flex gap-3 animate-scroll-right">
          {scrollingCards.map((card, idx) => {
            const isRed = card.suit === "hearts" || card.suit === "diamonds"
            return (
              <div
                key={`card-bottom-${idx}`}
                className="min-w-[3.5rem] h-20 bg-white flex flex-col justify-between p-2 transform -rotate-12"
                style={{
                  border: "3px solid #f4f4f4",
                  boxShadow:
                    "inset -2px -2px 0 rgba(0, 0, 0, 0.3), inset 2px 2px 0 rgba(255, 255, 255, 0.5), 0 4px 0 rgba(0, 0, 0, 0.5)",
                }}
              >
                <div className={`text-xs font-bold ${isRed ? "text-red-600" : "text-black"}`}>{card.rank}</div>
                <div className={`text-base text-center ${isRed ? "text-red-600" : "text-black"}`}>{SUIT_SYMBOLS[card.suit]}</div>
                <div className={`text-xs font-bold text-right ${isRed ? "text-red-600" : "text-black"}`}>{card.rank}</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
