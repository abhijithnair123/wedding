"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Home, Calendar, ImageIcon, Users } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/", icon: Home },
  // { name: "Engagement", href: "/engagement", icon: Users },
  // { name: "Wedding", href: "/wedding", icon: Calendar },
  { name: "Gallery", href: "/gallery", icon: ImageIcon },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/30">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2 text-primary">
            <Heart className="w-6 h-6" />
            <span className="font-serif text-xl">A & A</span>
          </Link>

          <div className="flex items-center space-x-8">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  title={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200",
                    pathname === item.href
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {/* <span className="text-sm font-medium">{item.name}</span> */}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
