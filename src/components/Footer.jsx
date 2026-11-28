import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-gray-950 text-white">

            <div className="max-w-7xl mx-auto px-6 py-16">

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand */}
                    <div>
                        <Link to="/" className="text-3xl font-bold text-green-300">
                            Funngro.
                        </Link>

                        <p className="text-gray-300 mt-5 leading-relaxed">
                            Connecting young talent with real-world opportunities.
                            Learn, work, earn and grow with Funngro.
                        </p>
                        <div className="flex gap-5 mt-6 text-sm font-medium">
                            <a href="https://www.instagram.com/mohit9569204/?hl=en" className="text-gray-300 hover:text-green-300">
                                Instagram
                            </a>

                            <a href="https://www.linkedin.com/in/mohit-chauhan-1593a3321/" className="text-gray-300 hover:text-green-300">
                                LinkedIn
                            </a>
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="font-bold text-lg mb-5">Explore</h3>
                        <ul className="space-y-4 text-gray-300">
                            <li>
                                <Link to="/" className="hover:text-green-300">For Teens</Link>
                            </li>
                            <li>
                                <Link to="/company" className="hover:text-green-300">For Companies</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="font-bold text-lg mb-5">Resources</h3>
                        <ul className="space-y-4 text-gray-300">
                            <li><a href="/#about" className="hover:text-green-300">About Us</a></li>
                            <li><a href="/#how-it-works" className="hover:text-green-300">How It Works</a></li>
                            <li><a href="/#contact" className="hover:text-green-300">Contact Us</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div id="contact">
                        <h3 className="font-bold text-lg mb-5">Get in Touch</h3>

                        <p className="text-gray-300">
                            Connect with Funngro
                        </p>

                        <p className="text-gray-300 text-sm mt-5">
                            Discover opportunities and grow together.
                        </p>
                    </div>

                </div>

                <div className="border-t border-gray-800 mt-14 pt-8 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-300">

                    <p>© {new Date().getFullYear()} Funngro. All rights reserved.</p>

                    <p>Designed with ❤️ for the next generation.</p>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
