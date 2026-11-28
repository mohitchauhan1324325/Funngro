import { useState } from "react";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";

const Teen = () => {

    const [selectedCategory, setSelectedCategory] = useState("");

    return (
        <main className="bg-[#F7FFF8] overflow-hidden">
            <Helmet>
                <title>Funngro Teens - Discover Exciting Projects</title>
                <meta
                    name="description"
                    content="Explore exciting projects, develop skills and earn through Funngro."
                />
            </Helmet>

            <section className="max-w-7xl mx-auto px-6 py-20 lg:py-28">
                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* Left Content */}
                    <div>
                        <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            🚀 India's Student Freelancing Platform
                        </span>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                            Turn Your
                            <span className="text-green-700"> Skills </span>
                            Into
                            <span className="text-orange-700"> Earnings!</span>
                        </h1>

                        <p className="text-gray-600 text-lg mt-6 leading-relaxed max-w-xl">
                            Discover exciting projects, work with real companies,
                            develop new skills and earn while you learn.
                            Your journey starts here!
                        </p>

                        <div className="flex flex-wrap gap-4 mt-9">
                            <button
                                onClick={() =>
                                    document.getElementById("projects")?.scrollIntoView({
                                        behavior: "smooth",
                                    })
                                }
                                className="bg-green-700 hover:bg-green-800 text-white px-7 py-4 rounded-full font-semibold flex items-center gap-2 transition"
                            >
                                Explore Projects
                                <ArrowRight size={20} />
                            </button>

                            <button
                                onClick={() =>
                                    document.getElementById("how-it-works")?.scrollIntoView({
                                        behavior: "smooth",
                                    })
                                }
                                className="border border-gray-300 hover:border-green-600 text-gray-800 px-7 py-4 rounded-full font-semibold flex items-center gap-2 transition"
                            >
                                <PlayCircle size={20} />
                                How It Works
                            </button>
                        </div>

                        <p className="text-sm text-gray-500 mt-6">
                            Learn. Work. Earn. Grow.
                        </p>
                    </div>

                    {/* Right Illustration */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-green-200 rounded-full blur-3xl opacity-40"></div>

                        <img
                            src="/photos/Teen.webp"
                            alt="Young person working on a laptop"
                            className="w-full h-auto object-contain"
                        />
                    </div>

                </div>
            </section>


            {/* Why Choose Funngro Section */}
            <section id="about" className="max-w-7xl mx-auto px-6 py-20">

                <div className="text-center max-w-2xl mx-auto mb-14">
                    <span className="text-green-700 font-semibold uppercase tracking-wider text-sm">
                        Why Funngro?
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
                        More Than Just <span className="text-green-700">Earning</span>
                    </h2>

                    <p className="text-gray-600 mt-5 text-lg">
                        Turn your free time into an opportunity to learn, grow
                        and build real-world experience.
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    {[
                        {
                            icon: "💼",
                            title: "Real Projects",
                            description: "Work on exciting projects from real companies."
                        },
                        {
                            icon: "💰",
                            title: "Earn Money",
                            description: "Get rewarded for your skills and hard work."
                        },
                        {
                            icon: "🚀",
                            title: "Learn Skills",
                            description: "Develop practical skills through real experience."
                        },
                        {
                            icon: "🏆",
                            title: "Build Experience",
                            description: "Create a portfolio and showcase your achievements."
                        }
                    ].map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-xl hover:-translate-y-2 transition duration-300"
                        >
                            <div className="text-4xl mb-6">
                                {feature.icon}
                            </div>

                            <h3 className="text-xl font-bold text-gray-900 mb-3">
                                {feature.title}
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}

                </div>
            </section>


            {/* Project Categories Section */}
            <section id="projects" className="bg-white py-20">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-14">
                        <span className="text-green-700 font-semibold uppercase tracking-wider text-sm">
                            Explore Opportunities
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
                            Find Projects That Match Your
                            <span className="text-green-700"> Skills</span>
                        </h2>

                        <p className="text-gray-600 mt-5 text-lg">
                            Discover different opportunities and turn your passion into experience.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {[
                            {
                                icon: "🎨",
                                title: "Graphic Design",
                                desc: "Create logos, posters and creative designs.",
                                color: "bg-purple-100"
                            },
                            {
                                icon: "✍️",
                                title: "Content Writing",
                                desc: "Write blogs, articles and engaging content.",
                                color: "bg-orange-100"
                            },
                            {
                                icon: "📱",
                                title: "Social Media",
                                desc: "Help brands grow their social presence.",
                                color: "bg-pink-100"
                            },
                            {
                                icon: "🎬",
                                title: "Video Editing",
                                desc: "Edit videos and create engaging reels.",
                                color: "bg-blue-100"
                            },
                            {
                                icon: "💻",
                                title: "Web Development",
                                desc: "Build websites and digital experiences.",
                                color: "bg-green-100"
                            },
                            {
                                icon: "📊",
                                title: "Digital Marketing",
                                desc: "Explore marketing and brand campaigns.",
                                color: "bg-yellow-100"
                            }
                        ].map((category, index) => (
                            <button
                                key={index}
                                type="button"
                                onClick={() => setSelectedCategory(category.title)}
                                aria-pressed={selectedCategory === category.title}
                                className={`w-full text-left border rounded-2xl p-7 hover:shadow-xl hover:-translate-y-2 transition duration-300 ${selectedCategory === category.title
                                    ? "border-green-600 bg-green-50"
                                    : "border-gray-100 bg-white"
                                    }`}
                            >
                                <div className={`w-14 h-14 ${category.color} rounded-xl flex items-center justify-center text-3xl mb-6`}>
                                    {category.icon}
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {category.title}
                                </h3>

                                <p className="text-gray-600 leading-relaxed">
                                    {category.desc}
                                </p>

                                <div className="mt-6 text-green-700 font-semibold flex items-center gap-2">
                                    Explore Category <span>→</span>
                                </div>

                            </button>
                        ))}

                    </div>

                    {/* Selected Category Message */}
                    {selectedCategory && (
                        <div className="mt-8 text-center">
                            <p className="text-green-700 font-semibold">
                                Selected Category: {selectedCategory}
                            </p>

                            <p className="text-gray-500 text-sm mt-2">
                                You can explore opportunities in this category.
                            </p>
                        </div>
                    )}

                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="bg-[#F7FFF8] py-20">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-16">
                        <span className="text-green-700 font-semibold uppercase tracking-wider text-sm">
                            Simple Process
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
                            How Does <span className="text-green-700">Funngro</span> Work?
                        </h2>

                        <p className="text-gray-600 mt-5 text-lg">
                            Three simple steps to start your journey.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">

                        {[
                            {
                                number: "01",
                                icon: "👤",
                                title: "Create Your Profile",
                                desc: "Sign up and showcase your interests, skills and talents."
                            },
                            {
                                number: "02",
                                icon: "🔍",
                                title: "Discover Projects",
                                desc: "Explore exciting projects that match your interests."
                            },
                            {
                                number: "03",
                                icon: "💰",
                                title: "Work & Earn",
                                desc: "Complete projects, gain experience and earn rewards."
                            }
                        ].map((step, index) => (
                            <div key={index} className="relative bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-xl transition duration-300">

                                <span className="absolute top-5 right-6 text-4xl font-extrabold text-green-700">
                                    {step.number}
                                </span>

                                <div className="w-20 h-20 mx-auto bg-green-100 rounded-2xl flex items-center justify-center text-4xl mb-7">
                                    {step.icon}
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    {step.title}
                                </h3>

                                <p className="text-gray-600 leading-relaxed">
                                    {step.desc}
                                </p>

                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* Final CTA Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">
                <div className="bg-green-700 rounded-[2rem] px-8 py-16 md:p-20 text-center relative overflow-hidden">

                    <div className="absolute w-64 h-64 bg-green-500 rounded-full blur-3xl -top-20 -left-20 opacity-50"></div>

                    <div className="absolute w-64 h-64 bg-green-400 rounded-full blur-3xl -bottom-20 -right-20 opacity-40"></div>

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
                            Ready to Turn Your Skills Into Opportunities?
                        </h2>

                        <p className="text-green-50 text-lg mt-6 max-w-2xl mx-auto">
                            Start exploring projects, gain real-world experience
                            and take your first step towards a brighter future.
                        </p>

                        <button
                            onClick={() => window.open("https://www.funngro.com/", "_blank")}
                            className="mt-9 bg-white text-green-700 hover:bg-green-50 px-9 py-4 rounded-full font-bold transition"
                        >
                            Get Started Today →
                        </button>
                    </div>

                </div>
            </section>

        </main>
    );
};

export default Teen;
