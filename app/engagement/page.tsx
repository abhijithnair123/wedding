import { Navigation } from "@/components/navigation"
import { CountdownTimer } from "@/components/countdown-timer"
import { Heart, Calendar, MapPin, Users, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function EngagementPage() {
  const engagementDate = new Date("2025-12-15T18:00:00") // Assuming engagement before wedding

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90"></div>

        {/* Decorative elements */}
        <div className="absolute top-32 left-20 w-2 h-2 bg-accent/40 rounded-full sparkle-animation"></div>
        <div
          className="absolute top-48 right-32 w-1.5 h-1.5 bg-primary/50 rounded-full sparkle-animation"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-40 left-16 w-2.5 h-2.5 bg-accent/30 rounded-full sparkle-animation"
          style={{ animationDelay: "2s" }}
        ></div>

        <div className="relative z-10 text-center space-y-12 max-w-4xl mx-auto">
          <div className="space-y-8">
            <div className="flex items-center justify-center space-x-4 text-accent">
              <div className="w-px h-12 bg-accent/30"></div>
              <Users className="w-8 h-8 float-animation" />
              <div className="w-px h-12 bg-accent/30"></div>
            </div>

            <h1 className="text-6xl md:text-8xl font-serif text-foreground leading-tight">
              <span className="text-balance">Our</span>
              <br />
              <span className="text-accent">Engagement</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto text-balance">
              The beginning of our forever journey together
            </p>
          </div>

          <CountdownTimer targetDate={engagementDate} label="Until our engagement ceremony" />
        </div>
      </section>

      {/* Engagement Details */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground">Engagement Celebration</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join us as we take the first step towards our new beginning
            </p>
          </div>

          <Card className="p-8 bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-3xl font-serif text-foreground">Ring Ceremony</h3>
                  <div className="space-y-3 text-muted-foreground">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-5 h-5 text-accent" />
                      <span>December 15th, 2025</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-accent" />
                      <span>Family Residence, Kerala</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-accent" />
                      <span>Intimate Family Gathering</span>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  A beautiful intimate ceremony where our families come together to bless our union and exchange rings
                  as a symbol of our commitment.
                </p>
              </div>

              <div className="relative">
                <div className="w-64 h-64 mx-auto rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <div className="relative">
                    <Heart className="w-20 h-20 text-accent" />
                    <Sparkles className="w-6 h-6 absolute -top-2 -right-2 text-primary sparkle-animation" />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Love Story Preview */}
      <section className="py-24 px-4 bg-muted/20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl font-serif text-foreground">Our Love Story</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From the first conversation to this beautiful moment, our journey has been filled with laughter,
            understanding, and endless love. Two different worlds coming together to create something magical.
          </p>
          <div className="flex items-center justify-center space-x-4 text-accent">
            <div className="w-16 h-px bg-accent/30"></div>
            <Heart className="w-6 h-6" />
            <div className="w-16 h-px bg-accent/30"></div>
          </div>
        </div>
      </section>
    </div>
  )
}
