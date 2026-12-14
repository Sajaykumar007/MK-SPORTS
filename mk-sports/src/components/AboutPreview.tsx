import { Target, Trophy, Users, Award } from 'lucide-react';

export default function AboutPreview() {
    const features = [
        {
            icon: <Trophy className="w-8 h-8 text-brand-orange" />,
            title: "Elite Coaching",
            desc: "Professional trainers with international exposure guiding young athletes."
        },
        {
            icon: <Target className="w-8 h-8 text-brand-orange" />,
            title: "Goal Oriented",
            desc: "Structured training programs designed to build champions from grassroots."
        },
        {
            icon: <Users className="w-8 h-8 text-brand-orange" />,
            title: "Community First",
            desc: "Building a strong sports culture and supportive environment in Coimbatore."
        },
        {
            icon: <Award className="w-8 h-8 text-brand-orange" />,
            title: "Proven Track Record",
            desc: "Consistent participation and victories in state and national level tournaments."
        }
    ];

    return (
        <section className="py-20 bg-brand-dark relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
                        WHY CHOOSE <span className="text-gradient">MK SPORTS?</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        We are not just a sports academy; we are a movement dedicated to nurturing talent,
                        building character, and creating future champions in Coimbatore and beyond.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="card-hover bg-brand-black border border-white/5 p-8 rounded-lg text-center group"
                        >
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-orange/10 rounded-full mb-6 group-hover:bg-brand-orange/20 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="font-display text-xl text-white mb-3 tracking-wide">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-16">
                    <a
                        href="/about"
                        className="inline-flex items-center gap-2 text-brand-gold hover:text-brand-orange font-semibold uppercase tracking-wider transition-colors border-b-2 border-brand-gold hover:border-brand-orange pb-1"
                    >
                        Read Our Full Story
                        <span className="text-lg">→</span>
                    </a>
                </div>
            </div>
        </section>
    );
}