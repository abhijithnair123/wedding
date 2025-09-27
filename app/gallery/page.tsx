import { Navigation } from "@/components/navigation"
import { Heart, Camera, ImageIcon } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90"></div>

        <div className="relative z-10 text-center space-y-12 max-w-4xl mx-auto">
          <div className="space-y-8">
            <div className="flex items-center justify-center space-x-4 text-accent">
              <div className="w-px h-12 bg-accent/30"></div>
              <Camera className="w-8 h-8 float-animation" />
              <div className="w-px h-12 bg-accent/30"></div>
            </div>

            <h1 className="text-6xl md:text-8xl font-serif text-foreground leading-tight">
              <span className="text-balance">Our</span>
              <br />
              <span className="text-accent">Gallery</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto text-balance">
              Capturing moments of our beautiful journey together
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground">Coming Soon</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Beautiful memories from our engagement and wedding celebrations will be shared here
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card
                key={i}
                className="aspect-square bg-gradient-to-br from-muted/20 to-muted/10 border-border/30 flex items-center justify-center"
              >
                <div className="text-center space-y-3">
                  <ImageIcon className="w-12 h-12 text-muted-foreground/50 mx-auto" />
                  <p className="text-sm text-muted-foreground">Photo {i}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <div className="flex items-center justify-center space-x-4 text-primary">
              <div className="w-16 h-px bg-primary/30"></div>
              <Heart className="w-6 h-6" />
              <div className="w-16 h-px bg-primary/30"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
