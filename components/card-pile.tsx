"use client"

import type React from "react"

import type { Card } from "@/lib/types"
import GameCard from "./game-card"

interface CardPileProps {
  pile: Card[]
  pileId: string
  onDragStart: (card: Card, pileId: string) => void
  onDragEnd: () => void
  onDragOver: (e: React.DragEvent) => void
  onDrop: (pileId: string, e: React.DragEvent) => void
  draggedCard: Card | null
  dragFromPile: string | null
  canDrop: (card: Card, pileId: string) => boolean
}

export default function CardPile({
  pile,
  pileId,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  draggedCard,
  dragFromPile,
  canDrop,
}: CardPileProps) {
  const isInvalidDropTarget = draggedCard && dragFromPile !== pileId && !canDrop(draggedCard, pileId)

  return (
    <div
      className={`relative w-24 min-h-32 transition-opacity ${isInvalidDropTarget ? "opacity-40" : ""}`}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(pileId, e)}
    >
      {pile.length === 0 ? (
        <div
          className="absolute inset-0 w-24 h-32 bg-muted"
          style={{
            border: "4px dashed #00ff41",
            boxShadow: "inset 4px 4px 0 rgba(0, 0, 0, 0.2), 0 4px 0 rgba(0, 0, 0, 0.5)",
          }}
        ></div>
      ) : pile.length > 1 ? (
        <>
          {pile.map((card, idx) => (
            <div
              key={`${pileId}-${idx}`}
              draggable={card.faceUp}
              onDragStart={() => {
                if (card.faceUp) {
                  onDragStart(card, pileId)
                }
              }}
              onDragEnd={onDragEnd}
              className={`absolute w-24 bg-white transition ${
                card.faceUp ? "cursor-grab active:cursor-grabbing" : "cursor-not-allowed"
              } ${idx === pile.length - 1 ? "h-32 z-20" : "h-12 z-0"} ${draggedCard === card ? "opacity-50" : ""}`}
              style={{
                top: `${idx * 24}px`,
              }}
            >
              <GameCard card={card} />
            </div>
          ))}
        </>
      ) : (
        <div
          draggable={pile[0].faceUp}
          onDragStart={() => {
            if (pile[0].faceUp) {
              onDragStart(pile[0], pileId)
            }
          }}
          onDragEnd={onDragEnd}
          className={`absolute inset-0 transition ${
            pile[0].faceUp ? "cursor-grab active:cursor-grabbing" : "cursor-not-allowed"
          } ${draggedCard === pile[0] ? "opacity-50" : ""}`}
        >
          <GameCard card={pile[0]} />
        </div>
      )}
    </div>
  )
}
