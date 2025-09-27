import type React from "react"
import { Card } from "@/components/ui/card"
import { MapPin, Calendar, Clock } from "lucide-react"

interface EventDetailsProps {
  title: string
  date: string
  time: string
  venue: string
  address: string
  icon: React.ReactNode
}

function EventCard({ title, date, time, venue, address, icon }: EventDetailsProps) {
  return (
    <Card className="p-8 bg-card/30 backdrop-blur-sm border-border/30 hover:bg-card/50 transition-all duration-300">
      <div className="flex items-start space-x-4">
        <div className="text-primary mt-1">{icon}</div>
        <div className="flex-1 space-y-3">
          <h3 className="text-2xl font-serif text-foreground">{title}</h3>
          <div className="space-y-2 text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>{date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4" />
              <span>{time}</span>
            </div>
            <div className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 mt-0.5" />
              <div>
                <div className="font-medium text-foreground">{venue}</div>
                <div className="text-sm">{address}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

export function WeddingDetails() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-serif text-foreground">Wedding Events</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Join us for our special celebrations across two beautiful venues
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <EventCard
          title="Wedding Ceremony"
          date="April 8th, 2026"
          time="Morning Ceremony"
          venue="Guruvayoor Temple"
          address="Guruvayoor, Thrissur District, Kerala"
          icon={
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-primary"></div>
            </div>
          }
        />

        <EventCard
          title="Wedding Reception"
          date="April 12th, 2026"
          time="Evening Celebration"
          venue="Trivandrum Club"
          address="Trivandrum, Kerala"
          icon={
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-accent"></div>
            </div>
          }
        />
      </div>
    </div>
  )
}
