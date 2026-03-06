import heroImage from "./assets/image/dj.webp";
import friendImage from "./assets/image/friend.jpg";
import Navbar from "./component/Navbar";
import Artist from "./component/Artist";
import Schedule from "./component/Schedule";
import Pricing from "./component/Pricing";
import Contact from "./component/Contact";
import Footer from "./component/footer";


function App() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden text-white relative"id="home">

      {/* HERO */}
      <div className="relative h-screen w-full">

        <div
          className="fixed inset-0 w-full h-screen bg-cover bg-center -z-10"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/60"></div>
        </div>

        {/* Navbar */}
        <Navbar></Navbar>

        <div className="flex flex-col items-center justify-center text-center h-[75vh] px-4">
          <p className="uppercase text-sm tracking-widest text-gray-300 mb-4">
            Festava Live Presents
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Night Live 2023
          </h1>

          <button className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-full font-semibold">
            Let's Begin
          </button>
        </div>

      </div>

      {/* ABOUT */}
      <section className="relative w-full py-24 bg-orange-900" id="about">

        <div className="w-full px-6 md:px-20 grid md:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-5xl font-bold mb-6">
              About Festava
            </h2>

            <p className="text-gray-200 mb-6">
              Festava Live is a music festival bringing amazing artists,
              unforgettable moments and the best music experience.
            </p>

            <h3 className="text-2xl font-bold mb-3">
              Once in Lifetime Experience
            </h3>

            <p className="text-gray-200 mb-6">
              Enjoy live performances and an unforgettable festival vibe.
            </p>

            <h3 className="text-2xl font-bold mb-3">
              Whole Night Party
            </h3>

            <p className="text-gray-200">
              Celebrate music with friends and amazing artists.
            </p>
          </div>

          <div className="relative h-[350px]">
            <img
              src={friendImage}
              alt="friends"
              className="w-full h-full object-cover rounded-3xl"
            />

            <div className="absolute bottom-8 left-8 right-8 bg-white/90 rounded-3xl p-6 flex items-center gap-6 shadow-xl">

              <div className="bg-yellow-400 w-16 h-16 flex items-center justify-center rounded-full text-2xl">
                👤
              </div>

              <div>
                <h4 className="text-2xl font-bold text-black">
                  A Happy Moment
                </h4>
                <p className="text-gray-600">
                  Amazing festival experience
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ARTISTS */}
      <Artist></Artist>

      {/* SCHEDULE */}
      <Schedule></Schedule>

      {/* Pricing */}
      <Pricing></Pricing>

      {/* Contact */}
      <Contact></Contact>

      {/* Footer */}
      <Footer></Footer>

    </div>
  );
}

export default App;