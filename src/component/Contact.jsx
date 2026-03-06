import { useState } from "react";

export default function Contact() {
    const [active, setActive] = useState("form");

    return (
        <section className="bg-gray-100 py-20 px-4" id="contact">
            <div className="max-w-4xl mx-auto text-center">

                {/* Heading */}
                <h2 className="text-3xl font-bold text-black mb-6">
                    Interested? Let's talk
                </h2>

                {/* Tabs */}
                <div className="flex justify-center mb-10">
                    <div className="bg-gray-200 p-2 rounded-full flex gap-2">

                        <button
                            onClick={() => setActive("form")}
                            className={`px-6 py-2 rounded-full font-medium transition ${active === "form"
                                ? "bg-black text-white shadow"
                                : "bg-gray-400 text-white"
                                }`}
                        >
                            Contact Form
                        </button>

                        <button
                            onClick={() => setActive("map")}
                            className={`px-6 py-2 rounded-full font-medium transition ${active === "map"
                                ? "bg-black text-white shadow"
                                : "bg-gray-400 text-white"
                                }`}
                        >
                            Google Maps
                        </button>

                    </div>
                </div>

                {/* Form Card */}
                {active === "form" && (
                    <div className="bg-white rounded-xl shadow-md p-8 text-left">

                        <form className="space-y-5">

                            {/* Name + Email */}
                            <div className="grid md:grid-cols-2 gap-4">

                                <input
                                    type="text"
                                    placeholder="Full name"
                                    className="border border-black text-black rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-black"
                                />

                                <input
                                    type="email"
                                    placeholder="Email address"
                                    className="border border-black text-black rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-black"
                                />

                            </div>

                            {/* Company */}
                            <input
                                type="text"
                                placeholder="Company"
                                className="border border-black text-black rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-black"
                            />

                            {/* Message */}
                            <textarea
                                rows="4"
                                placeholder="Message"
                                className="border border-black text-black rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-black"
                            ></textarea>

                            {/* Button */}
                            <div className="flex justify-center pt-4">
                                <button
                                    type="submit"
                                    className="bg-black text-white px-10 py-3 rounded-full font-medium hover:bg-gray-800 transition"
                                >
                                    Send message
                                </button>
                            </div>

                        </form>
                    </div>
                )}

                {/* Google Map */}
                {active === "map" && (
                    <div className="bg-white rounded-xl shadow-md p-6">

                        <iframe
                            title="google-map"
                            className="w-full h-[400px] rounded-lg border border-black"
                            src="https://maps.google.com/maps?q=new%20york&t=&z=13&ie=UTF8&iwloc=&output=embed"
                        ></iframe>

                    </div>
                )}

            </div>
        </section>
    );
}