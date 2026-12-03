import ChessGame from "@/components/chess-game"

export default function Home() {
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[hsl(var(--void))]">
      <ChessGame />
    </main>
  )
}
