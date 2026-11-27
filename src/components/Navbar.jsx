import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "For Teens", path: "/" },
        { name: "For Companies", path: "/company" },
    ];

    return (
        <header className="sticky top-0 z-50 bg-white shadow-sm">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link to="/" className="text-3xl font-bold text-green-600">
                    Funngro<span className="text-orange-500">.</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `font-medium transition-colors ${isActive
                                    ? "text-green-600"
                                    : "text-gray-600 hover:text-green-600"
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </div>

                {/* Desktop CTA */}
                <button className="hidden md:block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-semibold transition">
                    Get Started
                </button>

                {/* Mobile Menu Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-gray-800"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                >
                    {isOpen ? <X size={27} /> : <Menu size={27} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {isOpen && (
                <div className="md:hidden border-t border-gray-100 px-6 py-5 bg-white">
                    <div className="flex flex-col gap-5">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `font-medium ${isActive ? "text-green-600" : "text-gray-600"
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}

                        <button className="bg-green-600 text-white py-3 rounded-full font-semibold">
                            Get Started
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
