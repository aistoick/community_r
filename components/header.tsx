"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useRef, useEffect } from "react"
import Image from "next/image"

interface HeaderProps {
  isAuthenticated?: boolean
  currentUser?: string
}

export default function Header({ isAuthenticated = false, currentUser = "" }: HeaderProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border/50 shadow-sm">
      <div className="px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity">
            <Image
    src="/RAKUN_LOGO.svg"   // public folder ichidagi logo.png
    alt="Logo"
    width={32}
    height={32}
    className="object-cover"
  />
            <span className="hidden sm:inline text-foreground">RAKUN COMMUNITY</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link href="/about" className="text-foreground/70 hover:text-foreground transition-colors duration-200">
              About us
            </Link>
            <Link href="/blogs" className="text-foreground/70 hover:text-foreground transition-colors duration-200">
              Blogs
            </Link>
            {isAuthenticated && (
              <Link href="/courses" className="text-foreground/70 hover:text-foreground transition-colors duration-200">
                Challenge Square
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            {isAuthenticated ? (
              <>
                <Link href="/inbox" className="hidden sm:block">
                  <Button
                    variant="ghost"
                    className="text-foreground/70 hover:text-foreground hover:bg-muted transition-colors"
                  >
                    Inbox
                  </Button>
                </Link>

                <div ref={profileRef} className="relative">
                  <Button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all duration-200"
                  >
                    {currentUser}
                  </Button>

                  {isProfileOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                      <button className="w-full text-left px-4 py-3 text-foreground/70 hover:bg-muted hover:text-foreground transition-colors duration-150">
                        Profile
                      </button>
                      <button className="w-full text-left px-4 py-3 text-foreground/70 hover:bg-muted hover:text-foreground transition-colors duration-150">
                        Settings
                      </button>
                      <hr className="border-border" />
                      <button
                        onClick={() => {
                          setIsProfileOpen(false)
                        }}
                        className="w-full text-left px-4 py-3 text-destructive hover:bg-destructive/10 transition-colors duration-150 font-medium"
                      >
                        Log out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" className="text-foreground/70 hover:text-foreground hover:bg-muted">
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium">
                    Sign up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
