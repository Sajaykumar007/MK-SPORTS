import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">

      {/* Background: Kids playing various sports/games on green grass */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          // High-quality Unsplash image of kids playing outdoor sports/games on green grass
          backgroundImage: "url('https://images.unsplash.com/photo-1526976668912-1a811878dd37?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        {/* Overlay: Middle section is more transparent so kids & green grass NALLA theriyum, 
            while top/bottom remain dark for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/60 via-brand-black/20 to-brand-black/85"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">

        {/* Slogan Badge */}
        <div className="inline-flex items-center gap-2 bg-brand-black/50 border border-brand-orange/40 rounded-full px-5 py-2 mb-6 animate-fade-up backdrop-blur-md shadow-lg">
          <Play className="w-4 h-4 text-brand-orange fill-brand-orange" />
          <span className="text-brand-gold text-xs sm:text-sm font-bold uppercase tracking-[0.2em]">
            Play with Passion. Perform with Pride.
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-none mb-6 animate-fade-up drop-shadow-2xl" style={{ animationDelay: '0.1s' }}>
          BUILDING <span className="text-gradient">CHAMPIONS.</span><br />
          INSPIRING FUTURES.
        </h1>

        {/* Subtitle */}
        <p className="text-white text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-10 font-medium animate-fade-up drop-shadow-lg" style={{ animationDelay: '0.2s' }}>
          Empowering Athletes Through Elite Sports Training, Coaching, and Global Opportunities in Coimbatore.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
          <a
            href="/academy"
            className="btn-shine w-full sm:w-auto bg-brand-orange hover:bg-brand-orange-dark text-white px-8 py-4 rounded-sm font-bold text-base uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-xl"
          >
            Explore Our Sports
            <ArrowRight className="w-5 h-5" />
          </a>

          <a
            href="/join"
            className="w-full sm:w-auto border-2 border-brand-gold text-brand-gold hover:bg-brand-gold hover:text-brand-black px-8 py-4 rounded-sm font-bold text-base uppercase tracking-wider transition-all duration-300 backdrop-blur-sm bg-brand-black/40 shadow-xl"
          >
            Join Our Academy
          </a>

          <a
            href="/events"
            className="w-full sm:w-auto border-2 border-white/40 text-white hover:bg-white/20 px-8 py-4 rounded-sm font-bold text-base uppercase tracking-wider transition-all duration-300 backdrop-blur-sm bg-brand-black/40 shadow-xl"
          >
            Organise an Event
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-brand-orange/70 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-brand-orange rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}