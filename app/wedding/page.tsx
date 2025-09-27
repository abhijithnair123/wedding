import { Navigation } from "@/components/navigation"
import { CountdownTimer } from "@/components/countdown-timer"
import { EnhancedLocation } from "@/components/enhanced-location"
import { Heart, Gift, Music, Camera } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function WeddingPage() {
  const weddingDate = new Date("2026-04-08T10:00:00")

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90"></div>

        <div className="relative z-10 text-center space-y-12 max-w-4xl mx-auto">
          <div className="space-y-8">
            <div className="flex items-center justify-center space-x-4 text-primary">
              <div className="w-px h-12 bg-primary/30"></div>
              <Heart className="w-8 h-8 float-animation" />
              <div className="w-px h-12 bg-primary/30"></div>
            </div>

            <h1 className="text-6xl md:text-8xl font-serif text-foreground leading-tight">
              <span className="text-balance">Wedding</span>
              <br />
              <span className="text-primary">Invitation</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto text-balance">
              You are cordially invited to witness our sacred union
            </p>
          </div>

          <CountdownTimer targetDate={weddingDate} label="Until the big day" />
        </div>
      </section>

      {/* Wedding Details */}
      <EnhancedLocation />

      {/* Wedding Information */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground">Wedding Details</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about our special day
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center space-y-4 bg-card/30 backdrop-blur-sm border-border/30">
              <div className="w-12 h-12 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                <Gift className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-serif text-foreground">Dress Code</h3>
              <p className="text-sm text-muted-foreground">Traditional Indian attire preferred</p>
            </Card>

            <Card className="p-6 text-center space-y-4 bg-card/30 backdrop-blur-sm border-border/30">
              <div className="w-12 h-12 mx-auto rounded-full bg-accent/20 flex items-center justify-center">
                <Music className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-serif text-foreground">Ceremonies</h3>
              <p className="text-sm text-muted-foreground">Traditional Kerala wedding rituals</p>
            </Card>

            <Card className="p-6 text-center space-y-4 bg-card/30 backdrop-blur-sm border-border/30">
              <div className="w-12 h-12 mx-auto rounded-full bg-primary/20 flex items-center justify-center">
                <Camera className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-serif text-foreground">Photography</h3>
              <p className="text-sm text-muted-foreground">Professional photography & videography</p>
            </Card>

            <Card className="p-6 text-center space-y-4 bg-card/30 backdrop-blur-sm border-border/30">
              <div className="w-12 h-12 mx-auto rounded-full bg-accent/20 flex items-center justify-center">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-lg font-serif text-foreground">Blessings</h3>
              <p className="text-sm text-muted-foreground">Your presence is our greatest gift</p>
            </Card>
          </div>
        </div>
      </section>

      {/* RSVP Section */}
      <section className="py-24 px-4 bg-muted/20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-serif text-foreground">Please Join Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Your presence would make our special day even more meaningful. We look forward to celebrating this joyous
            occasion with our beloved family and friends.
          </p>
          <div className="flex items-center justify-center space-x-4 text-primary">
            <div className="w-16 h-px bg-primary/30"></div>
            <Heart className="w-6 h-6" />
            <div className="w-16 h-px bg-primary/30"></div>
          </div>
        </div>
      </section>
    </div>
  )
}
