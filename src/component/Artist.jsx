import artist1 from "../assets/image/left.jpg";
import artist2 from "../assets/image/right1.jpg";
import artist3 from "../assets/image/right2.jpg";

export default function Artist() {
    return (
        <section className="bg-gray-200 py-16" id="artists">

            <h1 className="text-4xl font-bold text-center mb-12 text-black">
                Meet Artists
            </h1>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-6">

                {/* Left Large Image */}
                <div className="h-[520px]">
                    <img
                        src={artist1}
                        alt="artist"
                        className="w-full h-full object-cover rounded-2xl"
                    />
                </div>

                {/* Right Two Images */}
                <div className="flex flex-col gap-8">

                    <img
                        src={artist2}
                        alt="artist"
                        className="w-full h-[250px] object-cover rounded-2xl"
                    />

                    <img
                        src={artist3}
                        alt="artist"
                        className="w-full h-[250px] object-cover rounded-2xl"
                    />

                </div>

            </div>

        </section>
    );
}