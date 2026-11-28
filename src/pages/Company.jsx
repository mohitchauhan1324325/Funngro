import { useState } from "react";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";

const Company = () => {

    const [selectedService, setSelectedService] = useState("");

    return (
        <main className="bg-[#F5F9FF] overflow-hidden">

            <Helmet>
                <title>Funngro for Companies - Hire Young Talent</title>
                <meta
                    name="description"
                    content="Discover talented teenagers and connect with young talent through Funngro."
                />
            </Helmet>

            <section className="max-w-7xl mx-auto px-6 py-20 lg:py-28">

                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* Left Content */}
                    <div>

                        <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            💼 Smart Hiring Starts Here
                        </span>

                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                            Discover
                            <span className="text-blue-800"> Young Talent </span>
                            for Your Business!
                        </h1>

                        <p className="text-gray-600 text-lg mt-6 leading-relaxed max-w-xl">
                            Connect with talented young minds, bring fresh
                            perspectives to your projects and discover a new
                            generation of creative thinkers.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-9">

                            <button
                                onClick={() =>
                                    document.getElementById("services")?.scrollIntoView({
                                        behavior: "smooth",
                                    })
                                }
                                className="bg-blue-700 hover:bg-blue-800 text-white px-7 py-4 rounded-full font-semibold flex items-center gap-2 transition"
                            >
                                Hire Young Talent
                                <ArrowRight size={20} />
                            </button>

                            <button
                                onClick={() =>
                                    document.getElementById("company-how-it-works")?.scrollIntoView({
                                        behavior: "smooth",
                                    })
                                }
                                className="border border-gray-300 hover:border-blue-600 text-gray-800 px-7 py-4 rounded-full font-semibold flex items-center gap-2 transition"
                            >
                                <PlayCircle size={20} />
                                How It Works
                            </button>

                        </div>

                        <p className="text-sm text-gray-500 mt-6">
                            Discover. Collaborate. Grow.
                        </p>

                    </div>

                    {/* Right Illustration */}
                    <div className="relative">

                        <div className="absolute inset-0 bg-blue-200 rounded-full blur-3xl opacity-40"></div>

                        <img
                            src="/photos/Company.webp"
                            alt="Young professionals collaborating"
                            className="w-full h-auto object-contain"
                        />

                    </div>

                </div>

            </section>


            {/* Why Hire Young Talent Section */}
            <section className="max-w-7xl mx-auto px-6 py-20">

                <div className="text-center max-w-2xl mx-auto mb-14">

                    <span className="text-blue-800 font-semibold uppercase tracking-wider text-sm">
                        Why Choose Funngro?
                    </span>

                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
                        Fresh Talent. <span className="text-blue-800">Fresh Ideas.</span>
                    </h2>

                    <p className="text-gray-600 mt-5 text-lg">
                        Bring creativity, innovation and new perspectives
                        to your business with young talent.
                    </p>

                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    {[
                        {
                            icon: "💡",
                            title: "Fresh Perspectives",
                            description: "Discover creative ideas and innovative approaches."
                        },
                        {
                            icon: "⚡",
                            title: "Digital Skills",
                            description: "Connect with digitally skilled young individuals."
                        },
                        {
                            icon: "🎯",
                            title: "Flexible Projects",
                            description: "Find talent for different tasks and project needs."
                        },
                        {
                            icon: "🚀",
                            title: "Future Talent",
                            description: "Discover emerging talent and build connections."
                        }
                    ].map((feature, index) => (

                        <div
                            key={index}
                            className="bg-white border border-gray-100 rounded-2xl p-7 hover:shadow-xl hover:-translate-y-2 transition duration-300"
                        >

                            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-3xl mb-6">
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


            {/* Services Section */}
            <section id="services" className="bg-white py-20">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-14">
                        <span className="text-blue-800 font-semibold uppercase tracking-wider text-sm">
                            Explore Talent
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
                            Skills That Drive <span className="text-blue-800">Growth</span>
                        </h2>

                        <p className="text-gray-600 mt-5 text-lg">
                            Find creative young talent for your business needs.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

                        {[
                            {
                                icon: "💻",
                                title: "Web Development",
                                desc: "Build websites and digital experiences.",
                                color: "bg-blue-100"
                            },
                            {
                                icon: "🎨",
                                title: "Graphic Design",
                                desc: "Create logos, banners and visual content.",
                                color: "bg-purple-100"
                            },
                            {
                                icon: "✍️",
                                title: "Content Creation",
                                desc: "Create engaging blogs and marketing content.",
                                color: "bg-orange-100"
                            },
                            {
                                icon: "📱",
                                title: "Social Media",
                                desc: "Grow your brand's online presence.",
                                color: "bg-pink-100"
                            },
                            {
                                icon: "🎬",
                                title: "Video Editing",
                                desc: "Create videos and engaging short-form content.",
                                color: "bg-green-100"
                            },
                            {
                                icon: "📊",
                                title: "Digital Marketing",
                                desc: "Support campaigns and marketing activities.",
                                color: "bg-yellow-100"
                            }
                        ].map((service, index) => (

                            <button
                                key={index}
                                type="button"
                                onClick={() => setSelectedService(service.title)}
                                aria-pressed={selectedService === service.title}
                                className={`w-full text-left border rounded-2xl p-7 hover:shadow-xl hover:-translate-y-2 transition duration-300 ${selectedService === service.title
                                    ? "border-blue-600 bg-blue-50"
                                    : "border-gray-100 bg-white"
                                    }`}
                            >

                                <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center text-3xl mb-6`}>
                                    {service.icon}
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {service.title}
                                </h3>

                                <p className="text-gray-600 leading-relaxed">
                                    {service.desc}
                                </p>

                            </button>

                        ))}

                    </div>

                    {selectedService && (
                        <div className="mt-8 text-center">
                            <p className="text-blue-800 font-semibold">
                                Selected Service: {selectedService}
                            </p>

                            <p className="text-gray-500 text-sm mt-2">
                                You selected this service for your project requirements.
                            </p>
                        </div>
                    )}
                </div>
            </section>


            {/* How It Works Section */}
            <section id="company-how-it-works" className="bg-[#F5F9FF] py-20">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="text-center mb-16">
                        <span className="text-blue-800 font-semibold uppercase tracking-wider text-sm">
                            Simple Process
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
                            How It <span className="text-blue-800">Works</span>
                        </h2>

                        <p className="text-gray-600 mt-5 text-lg">
                            Find the right young talent in three simple steps.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-10">

                        {[
                            {
                                number: "01",
                                icon: "📋",
                                title: "Post a Project",
                                desc: "Share your project requirements and the skills you need."
                            },
                            {
                                number: "02",
                                icon: "🔍",
                                title: "Discover Talent",
                                desc: "Explore young talent that matches your project requirements."
                            },
                            {
                                number: "03",
                                icon: "🤝",
                                title: "Get Work Done",
                                desc: "Collaborate with talent and bring your ideas to life."
                            }
                        ].map((step, index) => (

                            <div
                                key={index}
                                className="relative bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-xl transition duration-300"
                            >

                                <span className="absolute top-5 right-6 text-4xl font-extrabold text-blue-700">
                                    {step.number}
                                </span>

                                <div className="w-20 h-20 mx-auto bg-blue-100 rounded-2xl flex items-center justify-center text-4xl mb-7">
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
                <div className="bg-blue-700 rounded-[2rem] px-8 py-16 md:p-20 text-center relative overflow-hidden">

                    <div className="absolute w-64 h-64 bg-blue-500 rounded-full blur-3xl -top-20 -left-20 opacity-50"></div>

                    <div className="absolute w-64 h-64 bg-indigo-400 rounded-full blur-3xl -bottom-20 -right-20 opacity-40"></div>

                    <div className="relative z-10">

                        <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight">
                            Ready to Discover Your Next Generation of Talent?
                        </h2>

                        <p className="text-blue-700 text-lg mt-6 max-w-2xl mx-auto">
                            Connect with creative young minds, find fresh perspectives
                            and bring your business ideas to life.
                        </p>

                        <button
                            onClick={() => window.open("https://www.funngro.com/", "_blank")}
                            className="mt-9 bg-white text-blue-800 hover:bg-blue-50 px-9 py-4 rounded-full font-bold transition"
                        >
                            Get Started Today →
                        </button>

                    </div>
                </div>
            </section>


        </main>
    );
};

export default Company;
