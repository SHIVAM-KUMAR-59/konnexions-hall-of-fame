"use client"

export default function Header() {
  return (
    <>
      <div
        className="relative z-20 h-3 bg-repeat-x"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #FFD700 0, #FFD700 10px, #000 10px, #000 20px)",
        }}
      ></div>

      <header className="relative z-20 bg-black/80 backdrop-blur-sm py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* GTA Logo Style */}
            <div
              className="text-2xl md:text-3xl font-black tracking-wider"
              style={{
                color: "#FFD700",
                textShadow: "2px 2px 0px #DC3232, 4px 4px 0px #1E3A5F",
                fontStyle: "italic",
                letterSpacing: "0.15em",
              }}
            >
              ★ FAME ★
            </div>

            {/* Wanted Poster Badge */}
            <div className="flex items-center gap-2 md:gap-4">
              <div
                className="text-xs md:text-sm font-bold text-red-500 px-3 md:px-4 py-2 border-4 border-red-500 animate-scale-bounce"
                style={{ textShadow: "1px 1px 0px black" }}
              >
                🔴 WANTED 🔴
              </div>
            </div>
          </div>
        </div>

        {/* Animated scanlines */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-30"></div>
      </header>
    </>
  )
}
