"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle, CheckCircle2, Clock, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface GameStatusProps {
  status: "active" | "check" | "checkmate" | "stalemate" | "draw"
  isWhiteTurn: boolean
  isThinking?: boolean
}

export default function GameStatus({ status, isWhiteTurn, isThinking = false }: GameStatusProps) {
  let title = ""
  let description = ""
  let icon = null
  let tone: "default" | "destructive" | "ok" | "brass" = "default"

  switch (status) {
    case "active":
      if (!isWhiteTurn && isThinking) {
        title = "Computer is thinking"
        description = "Evaluating lines…"
        icon = <Clock />
        tone = "brass"
      } else {
        title = isWhiteTurn ? "Your turn" : "Computer's turn"
        description = isWhiteTurn ? "Select a piece and make your move" : "Black is deciding"
        icon = isWhiteTurn ? <Sparkles /> : <Clock />
        tone = isWhiteTurn ? "ok" : "default"
      }
      break
    case "check":
      title = isWhiteTurn ? "You are in check" : "Computer is in check"
      description = "The king must escape capture"
      icon = <AlertCircle />
      tone = "destructive"
      break
    case "checkmate":
      title = "Checkmate"
      description = `${isWhiteTurn ? "Computer" : "You"} win the game`
      icon = <CheckCircle2 />
      tone = "destructive"
      break
    case "stalemate":
      title = "Stalemate"
      description = "Draw — no legal moves"
      icon = <AlertCircle />
      break
    case "draw":
      title = "Draw"
      description = "The game ends in a draw"
      icon = <AlertCircle />
      break
  }

  return (
    <Alert
      variant={tone === "destructive" ? "destructive" : "default"}
      className={cn(
        "observatory-panel border-border/80",
        tone === "ok" && "border-[hsl(var(--ok))]/40",
        tone === "brass" && "border-primary/50",
      )}
    >
      {icon}
      <AlertTitle className="font-display text-base tracking-tight">{title}</AlertTitle>
      <AlertDescription className="font-mono-ui text-xs tracking-wide text-muted-foreground">
        {description}
      </AlertDescription>
    </Alert>
  )
}
