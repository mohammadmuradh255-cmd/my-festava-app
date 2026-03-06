export default function Footer() {
  return (
    <footer className="bg-black text-white">

      {/* Top Orange Bar */}
      <div className="bg-orange-600 py-6 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h2 className="text-2xl font-bold">Festava Live</h2>

          {/* Social Icons */}
          <div className="flex gap-4 text-white text-lg">
            <i className="fab fa-twitter"></i>
            <i className="fab fa-apple"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-youtube"></i>
            <i className="fab fa-pinterest"></i>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">

        {/* Links */}
        <div>
          <h3 className="text-yellow-400 font-semibold mb-4">Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>Home</li>
            <li>About</li>
            <li>Artists</li>
            <li>Schedule</li>
            <li>Pricing</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-yellow-400 font-semibold mb-4">Have a question?</h3>
          <p className="text-gray-300">090-080-0760</p>
          <p className="text-gray-300">hello@company.com</p>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-yellow-400 font-semibold mb-4">Location</h3>
          <p className="text-gray-300">
            Silang Junction South, Tagaytay,<br />
            Cavite, Philippines
          </p>

          <button className="mt-4 text-white border-b border-white hover:text-yellow-400">
            Our Maps →
          </button>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between text-gray-400 text-sm">

          <p>Copyright © 2036 Festava Live Company</p>

          <div className="flex gap-6 mt-3 md:mt-0">
            <span>Terms & Conditions</span>
            <span>Privacy Policy</span>
            <span>Your Feedback</span>
          </div>

        </div>

        <p className="text-gray-500 text-sm mt-3 max-w-7xl mx-auto">
          Distributed by: <span className="text-yellow-400">ThemeWagon</span>
        </p>
      </div>

    </footer>
  );
}