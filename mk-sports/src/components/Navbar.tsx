import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Trophy } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'About Us', href: '/about' },
        { name: 'Sports Academy', href: '/academy' },
        { name: 'Programs', href: '/programs' },
        { name: 'Events', href: '/events' },
        { name: 'Gallery', href: '/gallery' },
        { name: 'Achievements', href: '/achievements' },
        { name: 'Contact', href: '/contact' },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-black/95 backdrop-blur-md border-b border-white/10 w-full">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20 gap-4">

                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-3 shrink-0">
                        <Trophy className="w-8 h-8 text-brand-orange shrink-0" />
                        <div className="leading-tight">
                            <h1 className="font-display text-xl sm:text-2xl tracking-wider text-white whitespace-nowrap">
                                MK <span className="text-brand-orange">SPORTS</span>
                            </h1>
                            <p className="text-[9px] sm:text-[10px] text-brand-gold tracking-[0.15em] uppercase whitespace-nowrap">
                                And Organisations
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-5 xl:gap-7">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className="text-xs xl:text-sm font-medium text-gray-300 hover:text-brand-orange transition-colors duration-300 uppercase tracking-wide whitespace-nowrap"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/join"
                            className="btn-shine bg-brand-orange hover:bg-brand-orange-dark text-white px-5 py-2.5 rounded-sm font-bold text-xs xl:text-sm uppercase tracking-wider transition-all duration-300 whitespace-nowrap shrink-0"
                        >
                            Join Now
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-white hover:text-brand-orange transition-colors p-2"
                        >
                            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isOpen && (
                <div className="lg:hidden bg-brand-dark border-t border-white/10 animate-fade-up">
                    <div className="px-4 py-6 space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                onClick={() => setIsOpen(false)}
                                className="block text-base font-medium text-gray-300 hover:text-brand-orange transition-colors uppercase tracking-wide"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/join"
                            onClick={() => setIsOpen(false)}
                            className="block text-center bg-brand-orange text-white px-6 py-3 rounded-sm font-bold text-sm uppercase tracking-wider mt-4"
                        >
                            Join Now
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}