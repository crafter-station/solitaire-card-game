"use client"

import type { Card } from "@/lib/types"

interface GameCardProps {
  card: Card
  small?: boolean
}

const SUIT_SYMBOLS = {
  spades: "♠",
  hearts: "♥",
  diamonds: "♦",
  clubs: "♣",
}

const RANK_DISPLAY = {
  A: "A",
  "2": "2",
  "3": "3",
  "4": "4",
  "5": "5",
  "6": "6",
  "7": "7",
  "8": "8",
  "9": "9",
  "10": "10",
  J: "J",
  Q: "Q",
  K: "K",
}

export default function GameCard({ card, small = false }: GameCardProps) {
  if (!card.faceUp) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-primary to-accent flex items-center justify-center"
        style={{
          border: "3px solid #00ff41",
          boxShadow:
            "inset -3px -3px 0 rgba(0, 0, 0, 0.5), inset 3px 3px 0 rgba(255, 255, 255, 0.3), 0 4px 0 rgba(0, 0, 0, 0.5)",
        }}
      >
        <div className="text-2xl text-primary-foreground">🌙</div>
      </div>
    )
  }

  const isRed = card.suit === "hearts" || card.suit === "diamonds"
  const suitColor = isRed ? "text-red-600" : "text-black"
  const sizes = small ? "text-sm" : "text-base"

  return (
    <div
      className={`w-full h-full bg-white flex flex-col justify-between p-1 ${small ? "text-xs" : "text-sm"}`}
      style={{
        border: "3px solid #00ff41",
        boxShadow:
          "inset -2px -2px 0 rgba(0, 0, 0, 0.2), inset 2px 2px 0 rgba(255, 255, 255, 0.4), 0 3px 0 rgba(0, 0, 0, 0.5)",
      }}
    >
      <div className={`flex flex-col items-center justify-center ${suitColor}`}>
        <div className={`font-bold ${sizes}`}>{RANK_DISPLAY[card.rank]}</div>
        <div className={`${sizes}`}>{SUIT_SYMBOLS[card.suit]}</div>
      </div>
      <div className={`flex flex-col items-center justify-center ${suitColor}`}>
        <div className={`${sizes}`}>{SUIT_SYMBOLS[card.suit]}</div>
        <div className={`font-bold ${sizes}`}>{RANK_DISPLAY[card.rank]}</div>
      </div>
    </div>
  )
}
