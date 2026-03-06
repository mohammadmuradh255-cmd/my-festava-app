import pop from "../assets/image/left.jpg";
import rock from "../assets/image/right1.jpg";
import country from "../assets/image/right2.jpg";
import dj1 from "../assets/image/dj.webp";

export default function Schedule() {
  return (
    <div className="min-h-screen flex items-center justify-center py-16 bg-gray-900" id="schedule">

      {/* Background Container */}
      <div className="relative w-[1200px] rounded-3xl overflow-hidden">

        {/* Background Image */}
        <img
          src={dj1}
          alt="event"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative p-10">

          <h1 className="text-4xl font-bold text-white text-center mb-10">
            Event Schedule
          </h1>

          <div className="overflow-hidden rounded-lg">

            {/* Header */}
            <div className="grid grid-cols-4 text-center font-semibold text-white">
              <div className="bg-orange-500 p-4">Date</div>
              <div className="bg-orange-500 p-4">Wednesday</div>
              <div className="bg-orange-500 p-4">Thursday</div>
              <div className="bg-orange-500 p-4">Friday</div>
            </div>

            {/* Day 1 */}
            <div className="grid grid-cols-4">
              <div className="bg-gray-800 text-white flex items-center justify-center p-6">
                Day 1
              </div>

              {/* Pop Night */}
              <div
                className="relative h-40 bg-cover bg-center flex items-center justify-center text-white"
                style={{ backgroundImage: `url(${pop})` }}
              >
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative text-center">
                  <h2 className="text-xl font-bold">Pop Night</h2>
                  <p>5:00 - 7:00 PM</p>
                  <p className="text-sm">By Adele</p>
                </div>
              </div>

              <div className="bg-[#d6c2b8]"></div>

              {/* Rock */}
              <div
                className="relative h-40 bg-cover bg-center flex items-center justify-center text-white"
                style={{ backgroundImage: `url(${rock})` }}
              >
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative text-center">
                  <h2 className="text-xl font-bold">Rock & Roll</h2>
                  <p>7:00 - 11:00 PM</p>
                  <p className="text-sm">By Rihanna</p>
                </div>
              </div>
            </div>

            {/* Day 2 */}
            <div className="grid grid-cols-4">
              <div className="bg-gray-800 text-white flex items-center justify-center p-6">
                Day 2
              </div>

              <div className="bg-[#d7b7b5]"></div>

              <div className="bg-gray-800 text-white flex flex-col justify-center items-center h-40">
                <h2 className="text-xl font-bold">DJ Night</h2>
                <p>6:30 - 9:30 PM</p>
                <p className="text-sm">By Rihanna</p>
              </div>

              <div className="bg-[#c9cfcb]"></div>
            </div>

            {/* Day 3 */}
            <div className="grid grid-cols-4">
              <div className="bg-gray-800 text-white flex items-center justify-center p-6">
                Day 3
              </div>

              {/* Country */}
              <div
                className="relative h-40 bg-cover bg-center flex items-center justify-center text-white"
                style={{ backgroundImage: `url(${country})` }}
              >
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative text-center">
                  <h2 className="text-xl font-bold">Country Music</h2>
                  <p>4:30 - 7:30 PM</p>
                  <p className="text-sm">By Rihanna</p>
                </div>
              </div>

              <div className="bg-[#c8c3b6]"></div>

              <div className="bg-gray-800 text-white flex flex-col justify-center items-center h-40">
                <h2 className="text-xl font-bold">Free Styles</h2>
                <p>6:00 - 10:00 PM</p>
                <p className="text-sm">By Members</p>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}