export default function Navbar() {
    return (<>
        <nav className="w-full flex justify-between items-center px-10 py-6">
            <h1 className="text-2xl font-bold">Festava Live</h1>

            <ul className="hidden md:flex space-x-8 text-sm">
                <li className="text-orange-500 cursor-pointer"><a href="#home">Home</a></li>
                <li className="hover:text-orange-500 cursor-pointer"><a href="#about">About</a></li>
                <li className="hover:text-orange-500 cursor-pointer "><a href="#artists">Artists</a></li>
                <li className="hover:text-orange-500 cursor-pointer"><a href="#schedule">Schedule</a></li>
                <li className="hover:text-orange-500 cursor-pointer"><a href="#pricing">Pricing</a></li>
                <li className="hover:text-orange-500 cursor-pointer"><a href="#contact">Contact</a></li>
            </ul>

            <button className="bg-orange-500 hover:bg-orange-600 px-5 py-2 rounded-full text-sm font-semibold">
                Buy Ticket
            </button>
        </nav></>
    )
}