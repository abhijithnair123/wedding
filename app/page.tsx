import { CountdownTimer } from "@/components/countdown-timer"
import { Navigation } from "@/components/navigation"
import { CoupleIntro } from "@/components/couple-intro"
import { EnhancedLocation } from "@/components/enhanced-location"
import { Heart, Sparkles } from "lucide-react"

export default function WeddingCountdown() {
  const weddingDate = new Date("2026-04-08T10:00:00")
  const receptionDate = new Date("2026-04-12T18:00:00")

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90"></div>

        {/* Enhanced decorative elements */}
        <div className="absolute top-32 left-20 w-3 h-3 bg-primary/40 rounded-full sparkle-animation"></div>
        <div
          className="absolute top-48 right-32 w-2 h-2 bg-accent/50 rounded-full sparkle-animation"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-40 left-16 w-2.5 h-2.5 bg-primary/30 rounded-full sparkle-animation"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-32 right-20 w-3 h-3 bg-accent/40 rounded-full sparkle-animation"
          style={{ animationDelay: "0.5s" }}
        ></div>
        <div
          className="absolute top-1/3 left-1/4 w-1 h-1 bg-primary/20 rounded-full sparkle-animation"
          style={{ animationDelay: "1.5s" }}
        ></div>
        <div
          className="absolute top-2/3 right-1/3 w-1.5 h-1.5 bg-accent/30 rounded-full sparkle-animation"
          style={{ animationDelay: "2.5s" }}
        ></div>

        <div className="relative z-10 text-center space-y-12 max-w-5xl mx-auto">
          <div className="space-y-8">
            <div className="flex items-center justify-center space-x-6 text-primary">
              <div className="w-px h-16 bg-gradient-to-b from-transparent via-primary/40 to-transparent"></div>
              <div className="relative">
                <Heart className="w-10 h-10 float-animation" />
                <Sparkles className="w-4 h-4 absolute -top-1 -right-1 text-accent sparkle-animation" />
              </div>
              <div className="w-px h-16 bg-gradient-to-b from-transparent via-primary/40 to-transparent"></div>
            </div>

            <div className="space-y-4">
              <h1 className="text-7xl md:text-9xl font-serif text-foreground leading-tight">
                <span className="text-balance">Abhijith</span>
                <br />
                <span className="text-2xl md:text-3xl text-primary font-light">&</span>
                <br />
                <span className="text-primary">Aishwarya</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-3xl mx-auto text-balance">
                are getting married at the divine Guruvayoor Temple
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <CountdownTimer targetDate={weddingDate} label="Until our wedding ceremony" />
          </div>
        </div>
      </section>

      {/* Couple Introduction */}
      <CoupleIntro />

      {/* Enhanced Wedding Details Section */}
      <EnhancedLocation />

      {/* Reception Countdown Section */}
      <section className="py-24 px-4 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <CountdownTimer targetDate={receptionDate} label="Until our wedding reception" />
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 border-t border-border/30">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="flex items-center justify-center space-x-4 text-primary">
            <Heart className="w-6 h-6" />
            <span className="font-serif text-2xl">Abhijith & Aishwarya</span>
            <Heart className="w-6 h-6" />
          </div>
          <p className="text-muted-foreground text-lg">We can't wait to celebrate with you</p>
          <p className="text-sm text-muted-foreground/70">April 8th & 12th, 2026 • Kerala, India</p>
        </div>
      </footer>
    </div>
  )
}
