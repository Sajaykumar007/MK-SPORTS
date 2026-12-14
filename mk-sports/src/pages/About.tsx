import { Target, Eye, Heart, Award, Users, TrendingUp } from 'lucide-react';

export default function About() {
  const values = [
    { icon: <Heart className="w-6 h-6" />, title: "Passion", desc: "We live and breathe sports." },
    { icon: <Award className="w-6 h-6" />, title: "Excellence", desc: "Striving for the highest standards." },
    { icon: <Users className="w-6 h-6" />, title: "Teamwork", desc: "Growing together as a community." },
    { icon: <Target className="w-6 h-6" />, title: "Discipline", desc: "Building character through training." },
  ];

  return (
    <div className="pt-20">
      {/* Hero Banner */}
      <section 
        className="relative h-[50vh] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/70 to-brand-black"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-5xl md:text-7xl text-white mb-4">
            ABOUT <span className="text-gradient">US</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto">
            Building Champions. Inspiring Futures.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl text-white mb-6">
                OUR <span className="text-gradient">STORY</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                MK Sports and Organisations was founded with a single vision — to create a world-class 
                sports ecosystem in Coimbatore where young athletes can discover their potential, train 
                under expert coaches, and compete at the highest levels.
              </p>
              <p className="text-gray-400 leading-relaxed mb-4">
                From grassroots training to elite tournament preparation, we provide a complete pathway 
                for athletes of all ages and skill levels. Our commitment to excellence, discipline, and 
                sportsmanship has made us a trusted name in Tamil Nadu's sports community.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Today, we continue to grow, empowering hundreds of young athletes and organising 
                prestigious tournaments that bring the community together.
              </p>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1526232761682-d26e03ac148e?q=80&w=800&auto=format&fit=crop" 
                alt="Our Story" 
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-brand-orange p-6 rounded-lg">
                <p className="font-display text-4xl text-white">MK</p>
                <p className="text-xs text-white/80 uppercase tracking-wider">Since Day One</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-brand-dark border border-white/5 p-10 rounded-lg">
              <Eye className="w-12 h-12 text-brand-orange mb-6" />
              <h3 className="font-display text-3xl text-white mb-4">OUR VISION</h3>
              <p className="text-gray-400 leading-relaxed">
                To become the leading sports organisation in South India, recognised for developing 
                world-class athletes and promoting a healthy, active lifestyle across all communities.
              </p>
            </div>
            <div className="bg-brand-dark border border-white/5 p-10 rounded-lg">
              <Target className="w-12 h-12 text-brand-gold mb-6" />
              <h3 className="font-display text-3xl text-white mb-4">OUR MISSION</h3>
              <p className="text-gray-400 leading-relaxed">
                To provide professional coaching, state-of-the-art facilities, and competitive 
                opportunities that nurture talent, build character, and create future champions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
              CORE <span className="text-gradient">VALUES</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The principles that guide everything we do.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="card-hover bg-brand-black border border-white/5 p-8 rounded-lg text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-brand-orange/10 rounded-full mb-4 text-brand-orange">
                  {value.icon}
                </div>
                <h3 className="font-display text-xl text-white mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Goals */}
      <section className="py-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
              OUR <span className="text-gradient">GOALS</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: <TrendingUp className="w-8 h-8" />, title: "Develop Talent", desc: "Identify and nurture young athletes from grassroots level." },
              { icon: <Award className="w-8 h-8" />, title: "Win Championships", desc: "Prepare athletes to compete and win at state and national levels." },
              { icon: <Users className="w-8 h-8" />, title: "Build Community", desc: "Create a strong sports culture in Coimbatore and beyond." },
            ].map((goal, index) => (
              <div key={index} className="card-hover bg-brand-dark border border-white/5 p-8 rounded-lg">
                <div className="text-brand-orange mb-4">{goal.icon}</div>
                <h3 className="font-display text-2xl text-white mb-3">{goal.title}</h3>
                <p className="text-gray-400">{goal.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}