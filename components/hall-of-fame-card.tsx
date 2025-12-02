"use client"
import { useState } from "react"

interface Student {
  id: number
  name: string
  rollNumber: string
  image: string
  rank: number
}

interface HallOfFameCardProps {
  student: Student
  isHovered: boolean
}

export default function HallOfFameCard({ student, isHovered }: HallOfFameCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <div className="relative group h-full flex flex-col">
      {/* Outer glow effect */}
      <div
        className={`absolute -inset-2 bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-400 rounded-none opacity-0 group-hover:opacity-100 blur transition-all duration-300 z-0 ${isHovered ? "opacity-75" : ""}`}
        style={{
          filter: isHovered ? "blur(20px)" : "blur(8px)",
        }}
      ></div>

      {/* Main Card */}
      <div
        className={`relative z-10 bg-black/90 border-2 sm:border-4 border-yellow-400 group-hover:border-red-500 transition-all duration-300 overflow-hidden flex flex-col h-full ${isHovered ? "scale-105 border-red-500" : "border-yellow-400"}`}
        style={{
          boxShadow: isHovered
            ? "0 0 30px rgba(220, 50, 50, 0.8), inset 0 0 20px rgba(220, 50, 50, 0.2)"
            : "0 0 15px rgba(230, 190, 0, 0.4), inset 0 0 10px rgba(230, 190, 0, 0.1)",
          transform: isHovered ? "scale(1.05) rotateZ(-1deg)" : "scale(1) rotateZ(0deg)",
        }}
      >
        {/* Rank Badge - Top Corner */}
        <div className="absolute top-0 left-0 z-20">
          <div
            className="bg-red-600 text-white font-black text-sm sm:text-lg md:text-2xl w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center border-2 sm:border-4 border-yellow-400"
            style={{
              clipPath: "polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)",
              textShadow: "2px 2px 4px black",
              boxShadow: "0 0 15px rgba(220, 50, 50, 0.8)",
            }}
          >
            #{student.rank}
          </div>
        </div>

        {/* Image Container */}
        <div className="relative w-full aspect-square bg-gradient-to-b from-blue-900/40 to-black overflow-hidden h-32 sm:h-40 md:h-48">
          {/* Glitch lines */}
          <div
            className={`absolute inset-0 pointer-events-none z-5 ${isHovered ? "opacity-30" : "opacity-0"} transition-opacity duration-300`}
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255, 215, 0, 0.03) 2px, rgba(255, 215, 0, 0.03) 4px)",
            }}
          ></div>

          {/* Image */}
          <div className="relative flex items-center justify-center bg-gradient-to-b from-slate-800 to-black">
            {!imageError ? (
              <img
                src={student.image || "/placeholder.svg"}
                alt={student.name}
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                onError={() => setImageError(true)}
                style={{
                  filter: isHovered
                    ? "brightness(1.2) contrast(1.1) saturate(1.2)"
                    : "brightness(1) contrast(1) saturate(0.9)",
                }}
              />
            ) : (
              <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-slate-700 to-slate-900">
                <span className="text-3xl sm:text-4xl">👤</span>
              </div>
            )}
          </div>

          {/* Wanted Poster overlay on hover */}
          <div
            className={`absolute inset-0 bg-red-600/20 mix-blend-multiply pointer-events-none transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
          ></div>

          {/* Top border accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 via-red-500 to-yellow-400 opacity-70"></div>
        </div>

        {/* Info Section */}
        <div className="p-2 sm:p-3 md:p-4 relative z-10 flex-grow flex flex-col justify-between">
          {/* Student Name with glow */}
          <h2
            className={`text-base sm:text-lg md:text-xl font-black tracking-tight mb-2 line-clamp-2 transition-all duration-300 ${isHovered ? "animate-glow-pulse" : ""}`}
            style={{
              color: isHovered ? "#FFD700" : "#FFD700",
              textShadow: isHovered ? "0 0 15px rgba(230, 190, 0, 0.8)" : "0 0 8px rgba(230, 190, 0, 0.4)",
            }}
          >
            {student.name}
          </h2>

          {/* Roll Number */}
          <div className="space-y-1 sm:space-y-2">
            <p
              className="text-xs sm:text-sm font-bold text-blue-400"
              style={{
                textShadow: "1px 1px 3px rgba(0, 0, 0, 0.8)",
              }}
            >
              ROLL: <span className="text-yellow-300 font-mono text-xs sm:text-sm">{student.rollNumber}</span>
            </p>

            {/* Status Badge */}
            <div
              className="inline-block mt-1 sm:mt-2 px-2 sm:px-3 md:px-4 py-1 border border-2 border-green-400 text-green-400 text-xs font-bold uppercase tracking-wider"
              style={{
                textShadow: "1px 1px 2px rgba(0, 0, 0, 0.8)",
                boxShadow: "0 0 10px rgba(34, 197, 94, 0.4), inset 0 0 5px rgba(34, 197, 94, 0.1)",
              }}
            >
              ✓ LEGEND
            </div>
          </div>

          
        </div>

        {/* Bottom border accent */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 via-yellow-400 to-red-500 opacity-50"></div>
      </div>
    </div>
  )
}
