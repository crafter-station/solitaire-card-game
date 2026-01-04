"use client"

import type React from "react"
import { useState, useEffect } from "react"
import GameCard from "./game-card"
import CardPile from "./card-pile"
import BevelBox from "./ui/bevel-box"
import PixelButton from "./ui/pixel-button"
import StatBox from "./ui/stat-box"
import VictoryModal from "./ui/victory-modal"
import type { Card } from "@/lib/types"
import { initializeDeck, canMoveToTableau, canMoveToFoundation } from "@/lib/game-logic"

type GameState = {
  stock: Card[]
  waste: Card[]
  foundations: [Card[], Card[], Card[], Card[]]
  tableau: [Card[], Card[], Card[], Card[], Card[], Card[], Card[]]
}

interface SolitaireGameProps {
  username: string
}

export default function SolitaireGame({ username }: SolitaireGameProps) {
  const [gameState, setGameState] = useState<GameState | null>(null)
  const [moves, setMoves] = useState(0)
  const [time, setTime] = useState(0)
  const [isWon, setIsWon] = useState(false)
  const [draggedCard, setDraggedCard] = useState<Card | null>(null)
  const [dragFromPile, setDragFromPile] = useState<string | null>(null)

  useEffect(() => {
    const deck = initializeDeck()
    const stock = deck.slice(0, 24)
    const foundations: [Card[], Card[], Card[], Card[]] = [[], [], [], []]
    const tableau: [Card[], Card[], Card[], Card[], Card[], Card[], Card[]] = [
      [deck[24]],
      [deck[25], deck[26]],
      [deck[27], deck[28], deck[29]],
      [deck[30], deck[31], deck[32], deck[33]],
      [deck[34], deck[35], deck[36], deck[37], deck[38]],
      [deck[39], deck[40], deck[41], deck[42], deck[43], deck[44]],
      [deck[45], deck[46], deck[47], deck[48], deck[49], deck[50], deck[51]],
    ]

    setGameState({
      stock: stock.map((card) => ({ ...card, faceUp: false })),
      waste: [],
      foundations,
      tableau: tableau.map((pile) =>
        pile.map((card, idx) => ({
          ...card,
          faceUp: idx === pile.length - 1,
        })),
      ) as [Card[], Card[], Card[], Card[], Card[], Card[], Card[]],
    })
  }, [])

  useEffect(() => {
    const timer = setInterval(() => setTime((t) => t + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!gameState) return
    const allComplete = gameState.foundations.every((pile) => pile.length === 13)
    if (allComplete && moves > 0) {
      setIsWon(true)
    }
  }, [gameState, moves])

  const canDropCard = (card: Card, toPile: string): boolean => {
    if (!gameState || !dragFromPile || dragFromPile === toPile) return false

    const [toType, toIdx] = toPile.split("-")
    const toIndex = Number.parseInt(toIdx)

    if (toType === "foundation") {
      return canMoveToFoundation(card, gameState.foundations[toIndex])
    } else if (toType === "tableau") {
      return canMoveToTableau(card, gameState.tableau[toIndex])
    }
    return false
  }

  const moveStock = () => {
    setGameState((state) => {
      if (!state) return null
      if (state.stock.length === 0) {
        return {
          ...state,
          stock: state.waste.map((card) => ({ ...card, faceUp: false })).reverse(),
          waste: [],
        }
      }
      const newCard = { ...state.stock[0], faceUp: true }
      return {
        ...state,
        stock: state.stock.slice(1),
        waste: [newCard, ...state.waste],
      }
    })
  }

  const moveCard = (card: Card, fromPile: string, toPile: string): boolean => {
    if (!gameState || fromPile === toPile) return false

    const [fromType, fromIdx] = fromPile.split("-")
    const [toType, toIdx] = toPile.split("-")

    const newState = JSON.parse(JSON.stringify(gameState)) as GameState

    let cardsToMove: Card[] = []
    let cardIndex = -1

    if (fromType === "waste") {
      cardIndex = 0
      cardsToMove = [newState.waste[0]]
      newState.waste.splice(0, 1)
    } else if (fromType === "tableau") {
      const tableauIdx = Number.parseInt(fromIdx)
      cardIndex = newState.tableau[tableauIdx].findIndex(
        (c) => c.suit === card.suit && c.rank === card.rank && c.faceUp === card.faceUp,
      )
      if (cardIndex === -1) return false

      cardsToMove = newState.tableau[tableauIdx].splice(cardIndex)
    } else {
      return false
    }

    if (toType === "foundation") {
      if (cardsToMove.length !== 1) return false

      const foundIdx = Number.parseInt(toIdx)
      if (!canMoveToFoundation(cardsToMove[0], newState.foundations[foundIdx])) {
        return false
      }
      newState.foundations[foundIdx].push(cardsToMove[0])
    } else if (toType === "tableau") {
      const tableauIdx = Number.parseInt(toIdx)
      if (!canMoveToTableau(cardsToMove[0], newState.tableau[tableauIdx])) {
        return false
      }
      newState.tableau[tableauIdx].push(...cardsToMove)
    } else {
      return false
    }

    if (fromType === "tableau") {
      const tableauIdx = Number.parseInt(fromIdx)
      if (newState.tableau[tableauIdx].length > 0) {
        newState.tableau[tableauIdx][newState.tableau[tableauIdx].length - 1].faceUp = true
      }
    }

    setGameState(newState)
    setMoves((m) => m + 1)
    return true
  }

  const handleDragStart = (card: Card, pileId: string) => {
    if (!card.faceUp && pileId !== "waste") return
    setDraggedCard(card)
    setDragFromPile(pileId)
  }

  const handleDragEnd = () => {
    setDraggedCard(null)
    setDragFromPile(null)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (toPileId: string, e: React.DragEvent) => {
    e.preventDefault()
    if (draggedCard && dragFromPile) {
      moveCard(draggedCard, dragFromPile, toPileId)
    }
    setDraggedCard(null)
    setDragFromPile(null)
  }

  const reset = () => {
    const deck = initializeDeck()
    const stock = deck.slice(0, 24)
    const foundations: [Card[], Card[], Card[], Card[]] = [[], [], [], []]
    const tableau: [Card[], Card[], Card[], Card[], Card[], Card[], Card[]] = [
      [deck[24]],
      [deck[25], deck[26]],
      [deck[27], deck[28], deck[29]],
      [deck[30], deck[31], deck[32], deck[33]],
      [deck[34], deck[35], deck[36], deck[37], deck[38]],
      [deck[39], deck[40], deck[41], deck[42], deck[43], deck[44]],
      [deck[45], deck[46], deck[47], deck[48], deck[49], deck[50], deck[51]],
    ]

    setGameState({
      stock: stock.map((card) => ({ ...card, faceUp: false })),
      waste: [],
      foundations,
      tableau: tableau.map((pile) =>
        pile.map((card, idx) => ({
          ...card,
          faceUp: idx === pile.length - 1,
        })),
      ) as [Card[], Card[], Card[], Card[], Card[], Card[], Card[]],
    })
    setMoves(0)
    setTime(0)
    setIsWon(false)
    setDraggedCard(null)
    setDragFromPile(null)
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60
    return `${hours}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  if (!gameState) {
    return (
      <div className="w-full max-w-6xl flex items-center justify-center h-96">
        <p className="text-pixel text-foreground">Loading...</p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-6xl">
      <BevelBox className="flex justify-between items-center mb-6 text-foreground bg-primary p-6" borderWidth={6} shadowDepth={6}>
        <div>
          <h1
            className="text-pixel-xl text-foreground"
            style={{
              textShadow: "4px 4px 0 #000, -2px -2px 0 rgba(255, 255, 255, 0.2)",
            }}
          >
            SOLITAIRE
          </h1>
          <p className="text-pixel text-primary-foreground text-xs mt-1">PLAYER: {username.toUpperCase()}</p>
        </div>
        <div className="flex gap-6 text-center">
          <StatBox label="TIME" value={formatTime(time)} variant="secondary" />
          <StatBox label="MOVES" value={moves} variant="accent" />
          <PixelButton onClick={reset} variant="primary" size="sm">
            NEW GAME
          </PixelButton>
        </div>
      </BevelBox>

      {isWon && <VictoryModal moves={moves} time={formatTime(time)} onPlayAgain={reset} />}

      <div className="space-y-6">
        <div className="flex gap-4 justify-between">
          <div className="flex gap-4">
            <BevelBox
              className="w-24 h-32 bg-primary hover:bg-secondary transition cursor-pointer flex items-center justify-center text-4xl"
              borderWidth={4}
              shadowDepth={4}
            >
              <button onClick={moveStock} className="w-full h-full flex items-center justify-center">
                🂠
              </button>
            </BevelBox>

            <BevelBox
              className="w-24 h-32 bg-muted relative transition"
              borderWidth={4}
              borderStyle="dashed"
              shadowDepth={4}
            >
              <div onDragOver={handleDragOver} onDrop={(e) => handleDrop("waste", e)} className="w-full h-full">
                {gameState.waste.length > 0 && (
                  <div
                    draggable
                    onDragStart={() => handleDragStart(gameState.waste[0], "waste")}
                    onDragEnd={handleDragEnd}
                    className={`absolute inset-0 cursor-grab active:cursor-grabbing transition ${
                      draggedCard === gameState.waste[0] ? "opacity-50" : ""
                    }`}
                  >
                    <GameCard card={gameState.waste[0]} />
                  </div>
                )}
              </div>
            </BevelBox>
          </div>

          <div className="flex gap-4">
            {gameState.foundations.map((pile, idx) => (
              <BevelBox
                key={`foundation-${idx}`}
                className={`w-24 h-32 bg-secondary transition ${
                  draggedCard && !canDropCard(draggedCard, `foundation-${idx}`) ? "opacity-40" : ""
                }`}
                borderWidth={4}
                borderStyle={pile.length > 0 ? "solid" : "dashed"}
                shadowDepth={pile.length > 0 ? 3 : 4}
              >
                <div
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(`foundation-${idx}`, e)}
                  className="w-full h-full"
                >
                  {pile.length > 0 ? (
                    <GameCard card={pile[pile.length - 1]} small />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <span className="text-foreground text-2xl font-bold opacity-50">A</span>
                    </div>
                  )}
                </div>
              </BevelBox>
            ))}
          </div>
        </div>

        <div className="flex gap-4 justify-between">
          {gameState.tableau.map((pile, idx) => (
            <CardPile
              key={`tableau-${idx}`}
              pile={pile}
              pileId={`tableau-${idx}`}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              draggedCard={draggedCard}
              dragFromPile={dragFromPile}
              canDrop={canDropCard}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
