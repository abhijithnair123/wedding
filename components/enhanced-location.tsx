import { MapPin, NavigationIcon, Clock } from "lucide-react"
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
    primary: "from-primary/20 to-primary/5 border-primary/20",
    accent: "from-accent/20 to-accent/5 border-accent/20",
  }

  const iconColor = color === "primary" ? "text-primary" : "text-accent"

  return (
    <Card
      className={`p-8 bg-gradient-to-br ${colorClasses[color]} backdrop-blur-sm hover:scale-[1.02] transition-all duration-300`}
    >
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif text-foreground">{title}</h3>
            <div className="flex items-center space-x-2 text-muted-foreground">
              <Clock className="w-4 h-4" />
              <span>
                {date} • {time}
              </span>
            </div>
          </div>
          <div
            className={`w-12 h-12 rounded-full bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center`}
          >
            <MapPin className={`w-6 h-6 ${iconColor}`} />
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="text-lg font-medium text-foreground mb-2">{venue}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
          </div>

          <div className="flex items-start space-x-2 text-muted-foreground">
            <NavigationIcon className="w-4 h-4 mt-0.5" />
            <span className="text-sm">{address}</span>
          </div>
        </div>

        <Button asChild variant="outline" className="w-full bg-transparent">
          <a href={mapUrl} target="_blank" rel="noopener noreferrer">
            <MapPin className="w-4 h-4 mr-2" />
            View on Map
          </a>
        </Button>
      </div>
    </Card>
  )
}

export function EnhancedLocation() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">Wedding Venues</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Two sacred celebrations in the heart of Kerala
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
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
