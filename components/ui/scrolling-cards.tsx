import type { Card } from "@/lib/types"

interface ScrollingCardsProps {
  direction: "left" | "right"
  position: "top" | "bottom"
}

const SUIT_SYMBOLS = {
  spades: "♠",
  hearts: "♥",
  diamonds: "♦",
  clubs: "♣",
}

export default function ScrollingCards({ direction, position }: ScrollingCardsProps) {
  const createScrollingCards = () => {
    const suits: Array<"spades" | "hearts" | "diamonds" | "clubs"> = ["spades", "hearts", "diamonds", "clubs"]
    const ranks: Array<Card["rank"]> = ["A", "K", "Q", "J"]
    const cards: Card[] = []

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
  const rotation = direction === "left" ? "rotate-12" : "-rotate-12"
  const animationClass = direction === "left" ? "animate-scroll-left" : "animate-scroll-right"
  const positionClass = position === "top" ? "top-8" : "bottom-8"

  return (
    <div className={`absolute ${positionClass} w-full overflow-hidden h-20`}>
      <div className={`flex gap-3 ${animationClass}`}>
        {scrollingCards.map((card, idx) => {
          const isRed = card.suit === "hearts" || card.suit === "diamonds"
          return (
            <div
              key={`card-${position}-${idx}`}
              className={`min-w-[3.5rem] h-20 bg-white flex flex-col justify-between p-2 transform ${rotation}`}
              style={{
                border: "3px solid #f4f4f4",
                boxShadow:
                  "inset -2px -2px 0 rgba(0, 0, 0, 0.3), inset 2px 2px 0 rgba(255, 255, 255, 0.5), 0 4px 0 rgba(0, 0, 0, 0.5)",
              }}
            >
              <div className={`text-xs font-bold ${isRed ? "text-red-600" : "text-black"}`}>{card.rank}</div>
              <div className={`text-base text-center ${isRed ? "text-red-600" : "text-black"}`}>
                {SUIT_SYMBOLS[card.suit]}
              </div>
              <div className={`text-xs font-bold text-right ${isRed ? "text-red-600" : "text-black"}`}>{card.rank}</div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
