import { MapPin, NavigationIcon, Clock, Sparkles, Heart } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface LocationCardProps {
  title: string
  date: string
  time: string
  venue: string
  address: string
  description: string
  mapUrl: string
  color: "primary" | "accent"
}

function LocationCard({ title, date, time, venue, address, description, mapUrl, color }: LocationCardProps) {
  const colorClasses = {
    primary: {
      gradient: "from-primary/30 via-primary/20 to-primary/10",
      border: "border-primary/30",
      iconBg: "from-primary/25 to-primary/10",
      iconColor: "text-primary",
      button: "bg-primary/10 hover:bg-primary/20 border-primary/30 text-primary hover:text-primary-foreground"
    },
    accent: {
      gradient: "from-accent/30 via-accent/20 to-accent/10",
      border: "border-accent/30", 
      iconBg: "from-accent/25 to-accent/10",
      iconColor: "text-accent",
      button: "bg-accent/10 hover:bg-accent/20 border-accent/30 text-accent hover:text-accent-foreground"
    }
  }

  const theme = colorClasses[color]

  return (
    <Card className={`group relative overflow-hidden p-8 bg-gradient-to-br ${theme.gradient} backdrop-blur-md border-2 ${theme.border} hover:scale-[1.02] hover:shadow-2xl transition-all duration-500`}>
      {/* Decorative Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-current"></div>
        <div className="absolute bottom-8 left-6 w-16 h-16 rounded-full bg-current"></div>
        <div className="absolute top-1/2 left-1/4 w-8 h-8 rounded-full bg-current"></div>
      </div>

      <div className="relative space-y-6">
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <h3 className="text-2xl font-serif text-foreground">{title}</h3>
            </div>
            <div className="flex items-center space-x-2 text-muted-foreground bg-background/20 px-3 py-1 rounded-full">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">
                {date} • {time}
              </span>
            </div>
          </div>
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${theme.iconBg} flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform duration-300`}>
            <MapPin className={`w-7 h-7 ${theme.iconColor}`} />
          </div>
        </div>

        <div className="space-y-5">
          <div className="bg-background/10 p-4 rounded-xl border border-background/20">
            <h4 className="text-xl font-semibold text-foreground mb-3 flex items-center space-x-2">
              <Heart className="w-5 h-5 text-rose-400" />
              <span>{venue}</span>
            </h4>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
          </div>

          <div className="flex items-start space-x-3 text-muted-foreground bg-background/10 p-3 rounded-lg">
            <NavigationIcon className="w-5 h-5 mt-0.5 text-blue-400" />
            <span className="text-sm font-medium">{address}</span>
          </div>
        </div>

        <Button asChild variant="outline" className={`w-full ${theme.button} transition-all duration-300 group-hover:scale-105`}>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center space-x-2">
            <MapPin className="w-4 h-4" />
            <span className="font-medium">View on Map</span>
          </a>
        </Button>
      </div>
    </Card>
  )
}

export function EnhancedLocation() {
  return (
    <section className="py-24 px-4 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto space-y-16 relative">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center space-x-2 bg-background/20 px-4 py-2 rounded-full border border-border/30">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-medium text-muted-foreground">Our Wedding Venues</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-serif text-foreground bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Wedding Venues
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Two sacred celebrations in the heart of Kerala, where tradition meets elegance in perfect harmony
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          <LocationCard
            title="Wedding Ceremony"
            date="April 8th, 2026"
            time="Morning Ceremony"
            venue="Sri Krishna Temple, Guruvayoor"
            address="Guruvayoor, Thrissur District, Kerala 680101"
            description="Join us for the sacred wedding ceremony at one of Kerala's most revered temples, where Lord Krishna blesses our union with divine grace."
            mapUrl="https://maps.google.com/?q=Guruvayoor+Temple,+Kerala"
            color="primary"
          />

          <LocationCard
            title="Wedding Reception"
            date="April 12th, 2026"
            time="Evening Celebration"
            venue="Trivandrum Club"
            address="Trivandrum Club, Thiruvananthapuram, Kerala 695001"
            description="Celebrate with us at the prestigious Trivandrum Club, where elegance meets tradition in a grand evening of joy and festivities."
            mapUrl="https://maps.google.com/?q=Trivandrum+Club,+Kerala"
            color="accent"
          />
        </div>
      </div>
    </section>
  )
}
