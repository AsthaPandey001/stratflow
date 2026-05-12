import Image from "next/image";
export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-[#050816]/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center">
            <Image
            src="/logos/StratFlowlogo2.png"
            alt="StratFlowlogo2"
            width={160}
            height={50}
            className="object-contain"
            />
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300">
          <li className="hover:text-cyan-400 cursor-pointer transition">
            Home
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Services
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            About
          </li>

          <li className="hover:text-cyan-400 cursor-pointer transition">
            Contact
          </li>
        </ul>

        {/* Button */}
        <button className="bg-cyan-500 hover:bg-cyan-400 transition px-5 py-2 rounded-full text-black font-semibold">
          Get Started
        </button>
      </div>
    </nav>
  );
}