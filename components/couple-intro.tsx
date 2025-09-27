import { Heart } from "lucide-react"

export function CoupleIntro() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center space-y-16">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground">Meet the Couple</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Two hearts, one beautiful journey ahead</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Groom */}
          <div className="space-y-6">
            <div className="relative">
              <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-primary/20 shadow-lg">
                <img src="/abhijith.jpg" alt="Abhijith - Groom" className="w-full h-full object-cover filter blur-[0.5px] transition-all duration-300 hover:blur-[0px] hover:scale-105" />
              </div>
              <div className="absolute -top-2 -right-2 w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-3xl font-serif text-foreground">Abhijith</h3>
              <p className="text-muted-foreground">
                A kind soul with a gentle heart, whose love and dedication light up every room he enters.
              </p>
            </div>
          </div>

          {/* Bride */}
          <div className="space-y-6">
            <div className="relative">
              <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-accent/20 shadow-lg">
                <img src="/aishu.jpg" alt="Aishwarya - Bride" className="w-full h-full object-cover filter blur-[0.5px] transition-all duration-300 hover:blur-[0px] hover:scale-105" />
              </div>
              <div className="absolute -top-2 -left-2 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-accent" />
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="text-3xl font-serif text-foreground">Aishwarya</h3>
              <p className="text-muted-foreground">
                A radiant spirit whose smile brings joy and whose loving nature touches everyone around her.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center space-x-4 text-primary">
          <div className="w-16 h-px bg-primary/30"></div>
          <Heart className="w-8 h-8 float-animation" />
          <div className="w-16 h-px bg-primary/30"></div>
        </div>
      </div>
    </section>
  )
}
