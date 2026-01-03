import type { Card, Suit, Rank } from "./types"

const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"]
const SUITS: Suit[] = ["spades", "hearts", "diamonds", "clubs"]

export function initializeDeck(): Card[] {
  const deck: Card[] = []
  for (const suit of SUITS) {
    for (const rank of RANKS as Rank[]) {
      deck.push({ suit, rank, faceUp: false })
    }
  }
  // Shuffle
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

function getRankValue(rank: Rank): number {
  if (rank === "A") return 1
  if (rank === "K") return 13
  if (rank === "Q") return 12
  if (rank === "J") return 11
  return Number.parseInt(rank)
}

function isOppositeColor(suit1: Suit, suit2: Suit): boolean {
  const red = ["hearts", "diamonds"]
  const black = ["spades", "clubs"]
  return (red.includes(suit1) && black.includes(suit2)) || (black.includes(suit1) && red.includes(suit2))
}

export function canMoveToTableau(card: Card, tableau: Card[]): boolean {
  if (tableau.length === 0) {
    return card.rank === "K"
  }
  const topCard = tableau[tableau.length - 1]
  return isOppositeColor(card.suit, topCard.suit) && getRankValue(card.rank) === getRankValue(topCard.rank) - 1
}

export function canMoveToFoundation(card: Card, foundation: Card[]): boolean {
  if (foundation.length === 0) {
    return card.rank === "A"
  }
  const topCard = foundation[foundation.length - 1]
  return card.suit === topCard.suit && getRankValue(card.rank) === getRankValue(topCard.rank) + 1
}

export function isValidMove(card: Card, fromPile: string, toPile: string, gameState: any): boolean {
  if (fromPile === toPile) return false
  const [toType] = toPile.split("-")
  if (toType === "foundation") return canMoveToFoundation(card, [])
  return canMoveToTableau(card, [])
}
