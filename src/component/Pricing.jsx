export default function Pricing() {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center py-20" id="pricing">

      <div className="max-w-6xl w-full px-6">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-12 text-black">
          Plans, you' love
        </h1>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Early Bird Card */}
          <div className="relative border-2 border-dashed border-black rounded-2xl p-10 bg-white">

            {/* Discount Badge */}
            <div className="absolute top-6 right-6 bg-orange-500 text-white w-24 h-24 rounded-full flex flex-col items-center justify-center text-center font-bold">
              <span className="text-sm">Save up to</span>
              <span className="text-xl">50%</span>
            </div>

            <h3 className="text-lg font-semibold">
              Early Bird <span className="text-2xl ml-2">$120</span>
            </h3>

            <p className="text-gray-500 mt-2 mb-6">
              Including good things:
            </p>

            <div className="grid grid-cols-2 gap-4 text-gray-600 text-sm">
              <ul className="list-disc pl-4 space-y-2">
                <li>platform for potential customers</li>
                <li>digital experience</li>
              </ul>

              <ul className="list-disc pl-4 space-y-2">
                <li>high-quality sound</li>
                <li>standard content</li>
              </ul>
            </div>

            <button className="mt-8 text-yellow-500 font-semibold flex items-center gap-2">
              Buy Ticket →
            </button>
          </div>

          {/* Standard Card */}
          <div className="border-2 border-dashed border-black rounded-2xl p-10 bg-white">

            <h3 className="text-lg font-semibold">
              Standard <span className="text-2xl ml-2">$240</span>
            </h3>

            <p className="text-gray-500 mt-2 mb-6">
              What makes a premium festival?
            </p>

            <div className="grid grid-cols-2 gap-4 text-gray-600 text-sm">
              <ul className="list-disc pl-4 space-y-2">
                <li>platform for potential customers</li>
                <li>digital experience</li>
              </ul>

              <ul className="list-disc pl-4 space-y-2">
                <li>high-quality sound</li>
                <li>premium content</li>
                <li>live chat support</li>
              </ul>
            </div>

            <button className="mt-8 text-yellow-500 font-semibold flex items-center gap-2">
              Buy Ticket →
            </button>

          </div>

        </div>
      </div>

    </div>
  );
}