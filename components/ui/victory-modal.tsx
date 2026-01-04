import BevelBox from "./bevel-box"
import PixelButton from "./pixel-button"

interface VictoryModalProps {
  moves: number
  time: string
  onPlayAgain: () => void
}

export default function VictoryModal({ moves, time, onPlayAgain }: VictoryModalProps) {
  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
      <BevelBox
        className="bg-primary text-foreground p-12 text-center relative"
        borderWidth={8}
        shadowDepth={8}
      >
        <div style={{ boxShadow: "0 0 60px rgba(93, 93, 129, 0.8)" }}>
          <div className="flex justify-center gap-4 mb-6">
            <span className="text-5xl text-accent animate-pulse">★</span>
            <span className="text-5xl text-secondary animate-pulse" style={{ animationDelay: "0.2s" }}>
              ★
            </span>
            <span className="text-5xl text-accent animate-pulse" style={{ animationDelay: "0.4s" }}>
              ★
            </span>
          </div>

          <h2
            className="text-pixel-xl mb-6 text-primary-foreground"
            style={{
              fontSize: "3rem",
              textShadow: "6px 6px 0 #000, -2px -2px 0 rgba(255, 255, 255, 0.3), 0 0 30px #ffe478",
            }}
          >
            YOU WON!
          </h2>

          <BevelBox className="bg-secondary p-6 mb-8" borderWidth={4} shadowDepth={4}>
            <p className="font-pixel text-lg text-secondary-foreground mb-3">COMPLETED IN {moves} MOVES</p>
            <p className="font-pixel text-lg text-secondary-foreground">TIME: {time}</p>
          </BevelBox>

          <PixelButton onClick={onPlayAgain} variant="accent" size="lg" withGlow>
            ▶ PLAY AGAIN ◀
          </PixelButton>
        </div>
      </BevelBox>
    </div>
  )
}
