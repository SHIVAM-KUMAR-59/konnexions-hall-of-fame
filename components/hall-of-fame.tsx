"use client"

import { useState, useEffect } from "react"
import HallOfFameCard from "./hall-of-fame-card"
import Header from "./header"
import FloatingElements from "./floating-elements"

interface Student {
  id: number
  name: string
  rollNumber: string
  image: string
  rank: number
}

const students: Student[] = [
  { id: 1, name: "Alex Johnson", rollNumber: "2024001", image: "/placeholder.png", rank: 1 },
  { id: 2, name: "Sarah Williams", rollNumber: "2024002", image: "/placeholder.png", rank: 2 },
  { id: 3, name: "Mike Chen", rollNumber: "2024003", image: "/placeholder.png", rank: 3 },
  { id: 4, name: "Emma Davis", rollNumber: "2024004", image: "/placeholder.png", rank: 4 },
  { id: 5, name: "James Brown", rollNumber: "2024005", image: "/placeholder.png", rank: 5 },
  { id: 6, name: "Lisa Anderson", rollNumber: "2024006", image: "/placeholder.png", rank: 6 },
]

function HallOfFameContent() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <main className="relative z-10 px-4 py-12 md:px-6 md:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Title Section with GTA styling */}
        <div className="text-center mb-12 md:mb-20">
          
          <div className="inline-block relative">
            <div
              className="relative z-20 h-1 bg-repeat-x opacity-30 ml-5 mb-5"
              style={{
                backgroundImage: "repeating-linear-gradient(45deg, #FFD700 0, #FFD700 10px, #000 10px, #000 20px)",
              }}
            ></div>
            <h1
              className="text-5xl md:text-7xl font-black tracking-tighter animate-neon-flicker"
              style={{
                textShadow:
                  "0 0 20px rgba(230, 190, 0, 0.8), 3px 3px 0px rgba(220, 50, 50, 0.6), -3px -3px 0px rgba(100, 200, 255, 0.4), 0 0 40px rgba(230, 190, 0, 0.4)",
                color: "#FFD700",
                fontStyle: "italic",
                letterSpacing: "0.05em",
              }}
            >
              HALL OF FAME
            </h1>
            {/* Crime tape pattern decoration */}
            
          </div>

          <p
            className="text-lg md:text-2xl mt-6 text-yellow-400 font-bold animate-slide-in"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.8)" }}
          >
            MOST WANTED LEGENDARY STUDENTS
          </p>
        </div>

        {/* Grid Layout - Responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {students.map((student, index) => (
            <div
              key={student.id}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
              className="animate-slide-in"
            >
              <HallOfFameCard student={student} />
            </div>
          ))}
        </div>

        {/* Footer Stats */}
        <div className="py-20">
          csdm;dm;sm
        </div>
      </div>
    </main>
  )
}

export default function HallOfFame() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <FloatingElements />
      <Header />
      <HallOfFameContent />
    </div>
  )
}
