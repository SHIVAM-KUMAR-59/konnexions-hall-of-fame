"use client"

export default function FloatingElements() {
  return (
    <>
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {/* Main gradient - GTA poster sunset aesthetic */}
        <div
  className="absolute inset-0"
  style={{
    background: `
      linear-gradient(to bottom,
        #FDB44B 0%,
        #FFA040 10%,
        #FF8C42 18%,
        #FF7043 26%,
        #FF5722 35%,
        #E53935 45%,
        #C62828 55%,
        #8E24AA 65%,
        #5E35B1 75%,
        #283593 85%,
        #1A237E 92%,
        #0D1117 100%
      )
    `,
  }}
/>
        

        {/* Cityscape silhouette layer */}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 pointer-events-none">
          {/* Building silhouettes */}
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1000 300">
            {/* Left buildings */}
            <polygon
              points="0,300 0,180 80,180 80,120 120,120 120,90 140,90 140,150 180,150 180,200 220,200 220,160 250,160 250,300"
              fill="#0F0F23"
              opacity="0.9"
            />
            {/* Center tall building */}
            <polygon
              points="220,300 220,100 260,100 260,80 300,80 300,100 340,100 340,300"
              fill="#1A1A3E"
              opacity="0.95"
            />
            {/* Center buildings cluster */}
            <polygon points="280,300 280,150 320,150 320,120 360,120 360,300" fill="#0F0F23" opacity="0.9" />
            <polygon points="340,300 340,180 400,180 400,140 440,140 440,300" fill="#1A1A3E" opacity="0.95" />
            {/* Right tall building */}
            <polygon points="420,300 420,70 480,70 480,50 520,50 520,70 560,70 560,300" fill="#0F0F23" opacity="0.9" />
            {/* Right cluster */}
            <polygon points="540,300 540,160 580,160 580,140 620,140 620,300" fill="#1A1A3E" opacity="0.95" />
            <polygon points="600,300 600,190 660,190 660,160 700,160 700,300" fill="#0F0F23" opacity="0.9" />
            {/* Far right buildings */}
            <polygon points="680,300 680,130 740,130 740,100 780,100 780,300" fill="#1A1A3E" opacity="0.95" />
            <polygon points="760,300 760,170 820,170 820,150 860,150 860,300" fill="#0F0F23" opacity="0.9" />
            <polygon points="840,300 840,200 900,200 900,180 1000,180 1000,300" fill="#1A1A3E" opacity="0.95" />
          </svg>

          {/* Glow effect over cityscape */}
          <div
            className="absolute inset-0 top-0 opacity-30 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, rgba(255, 165, 0, 0.3) 0%, rgba(230, 126, 34, 0.2) 30%, transparent 70%)",
            }}
          />
        </div>

        {/* Atmospheric light rays */}
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-yellow-300/30 via-yellow-300/10 to-transparent opacity-60"
            style={{
              animation: "slideDownSlow 12s linear infinite",
            }}
          />
          <div
            className="absolute top-0 left-1/3 w-1 h-full bg-gradient-to-b from-orange-300/25 via-orange-300/5 to-transparent opacity-50"
            style={{
              animation: "slideDownSlow 14s linear infinite",
              animationDelay: "2s",
            }}
          />
          <div
            className="absolute top-0 right-1/3 w-1 h-full bg-gradient-to-b from-red-300/20 via-red-300/0 to-transparent opacity-40"
            style={{
              animation: "slideDownSlow 16s linear infinite",
              animationDelay: "4s",
            }}
          />
          <div
            className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-purple-300/15 via-purple-300/0 to-transparent opacity-30"
            style={{
              animation: "slideDownSlow 18s linear infinite",
              animationDelay: "6s",
            }}
          />
        </div>

        {/* Sparkling stars/particles in sky */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 60}%`,
                opacity: Math.random() * 0.6 + 0.2,
                animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        {/* Animated geometric crime tape elements */}
        <div className="absolute top-1/4 right-10 w-32 h-32 border-4 border-yellow-400/40 rotate-45 opacity-30">
          <div
            className="absolute inset-0 border-2 border-yellow-400/50"
            style={{
              animation: "rotateSlow 20s linear infinite",
            }}
          ></div>
        </div>

        <div className="absolute bottom-1/3 left-10 w-40 h-40 border-4 border-red-500/30 rotate-12 opacity-25">
          <div
            className="absolute inset-0 border-2 border-red-500/40"
            style={{
              animation: "rotateSlowReverse 25s linear infinite",
            }}
          ></div>
        </div>

        {/* Enhanced grid overlay for tech feel */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(255, 215, 0, 0.1) 25%, rgba(255, 215, 0, 0.1) 26%, transparent 27%, transparent 74%, rgba(255, 215, 0, 0.1) 75%, rgba(255, 215, 0, 0.1) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(255, 215, 0, 0.1) 25%, rgba(255, 215, 0, 0.1) 26%, transparent 27%, transparent 74%, rgba(255, 215, 0, 0.1) 75%, rgba(255, 215, 0, 0.1) 76%, transparent 77%, transparent)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Crime tape bottom banner decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none">
          <div
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, #FFD700 0px, #FFD700 12px, rgba(0,0,0,0.5) 12px, rgba(0,0,0,0.5) 24px)",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes slideDownSlow {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }

        @keyframes rotateSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes rotateSlowReverse {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }

        @keyframes twinkle {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
      `}</style>
    </>
  )
}
