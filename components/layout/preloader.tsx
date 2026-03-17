"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true)
  const [isHiding, setIsHiding] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsHiding(true)
      setTimeout(() => setIsLoading(false), 500)
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-secondary transition-opacity duration-500",
        isHiding ? "opacity-0" : "opacity-100"
      )}
    >
      {/* Road */}
      <div className="relative w-full max-w-md h-32 overflow-hidden">
        {/* Road surface */}
        <div className="absolute bottom-8 w-full h-4 bg-gray-700 rounded-full" />
        
        {/* Road dashes moving */}
        <div className="absolute bottom-9.5 w-full h-1 overflow-hidden">
          <div className="flex gap-4 animate-road-move">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="w-8 h-1 bg-primary/60 rounded-full shrink-0" />
            ))}
          </div>
        </div>

        {/* Taxi car moving */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-taxi-bounce">
          <svg viewBox="0 0 120 60" className="w-24 h-12">
            {/* Car body */}
            <rect x="10" y="25" width="100" height="25" rx="8" fill="#F5C518" />
            {/* Car roof */}
            <rect x="30" y="10" width="55" height="18" rx="5" fill="#F5C518" />
            {/* Taxi sign */}
            <rect x="48" y="2" width="24" height="10" rx="2" fill="#F5C518" stroke="#333" strokeWidth="1" />
            <text x="60" y="10" textAnchor="middle" fontSize="6" fill="#333" fontWeight="bold">TAKSİ</text>
            {/* Windows */}
            <rect x="35" y="14" width="20" height="12" rx="2" fill="#87CEEB" />
            <rect x="58" y="14" width="22" height="12" rx="2" fill="#87CEEB" />
            {/* Headlights */}
            <ellipse cx="105" cy="37" rx="4" ry="3" fill="#FFF" />
            <ellipse cx="15" cy="37" rx="4" ry="3" fill="#FF4444" />
            {/* Wheels */}
            <circle cx="30" cy="50" r="10" fill="#333" />
            <circle cx="30" cy="50" r="5" fill="#666" />
            <circle cx="90" cy="50" r="10" fill="#333" />
            <circle cx="90" cy="50" r="5" fill="#666" />
            {/* Wheel spokes animation */}
            <g className="animate-wheel-spin origin-center" style={{ transformOrigin: '30px 50px' }}>
              <line x1="30" y1="45" x2="30" y2="55" stroke="#999" strokeWidth="1" />
              <line x1="25" y1="50" x2="35" y2="50" stroke="#999" strokeWidth="1" />
            </g>
            <g className="animate-wheel-spin origin-center" style={{ transformOrigin: '90px 50px' }}>
              <line x1="90" y1="45" x2="90" y2="55" stroke="#999" strokeWidth="1" />
              <line x1="85" y1="50" x2="95" y2="50" stroke="#999" strokeWidth="1" />
            </g>
          </svg>
        </div>

        {/* Dust particles */}
        <div className="absolute bottom-12 left-[calc(50%-60px)] flex gap-1">
          <div className="w-2 h-2 rounded-full bg-gray-500/40 animate-dust-1" />
          <div className="w-1.5 h-1.5 rounded-full bg-gray-500/30 animate-dust-2" />
          <div className="w-1 h-1 rounded-full bg-gray-500/20 animate-dust-3" />
        </div>
      </div>

      {/* Loading text */}
      <div className="mt-8 text-center">
        <h2 className="text-2xl font-bold text-primary mb-2">Kars Taksi</h2>
        <p className="text-white animate-pulse">Yükleniyor...</p>
      </div>

      {/* Rain Media Sunar - Bottom */}
      <div className="absolute bottom-8 text-center">
        <p className="text-white text-sm font-medium">Rain Media Sunar</p>
      </div>

      <style jsx>{`
        @keyframes road-move {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-192px);
          }
        }
        
        @keyframes taxi-bounce {
          0%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(-3px);
          }
        }
        
        @keyframes wheel-spin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        @keyframes dust-1 {
          0%, 100% {
            opacity: 0;
            transform: translateX(0) translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateX(-10px) translateY(-5px);
          }
        }
        
        @keyframes dust-2 {
          0%, 100% {
            opacity: 0;
            transform: translateX(0) translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateX(-15px) translateY(-8px);
          }
        }
        
        @keyframes dust-3 {
          0%, 100% {
            opacity: 0;
            transform: translateX(0) translateY(0);
          }
          50% {
            opacity: 1;
            transform: translateX(-20px) translateY(-3px);
          }
        }
        
        .animate-road-move {
          animation: road-move 0.5s linear infinite;
        }
        
        .animate-taxi-bounce {
          animation: taxi-bounce 0.3s ease-in-out infinite;
        }
        
        .animate-wheel-spin {
          animation: wheel-spin 0.3s linear infinite;
        }
        
        .animate-dust-1 {
          animation: dust-1 0.6s ease-out infinite;
        }
        
        .animate-dust-2 {
          animation: dust-2 0.6s ease-out infinite 0.1s;
        }
        
        .animate-dust-3 {
          animation: dust-3 0.6s ease-out infinite 0.2s;
        }
      `}</style>
    </div>
  )
}
