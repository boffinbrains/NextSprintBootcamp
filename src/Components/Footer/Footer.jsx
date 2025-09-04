import {
  Phone,
  MapPin,
  Globe,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 border-b border-gray-700">
        <div className="space-y-4">
          <div className="flex items-center bg-gray-800 px-4 py-2 rounded-md">
            <Phone className="text-yellow-400 mr-3" size={18} />
            <span>+91 9012800500</span>
          </div>
          <div className="flex items-start bg-gray-800 px-4 py-2 rounded-md">
            <MapPin className="text-yellow-400 mr-3 mt-1" size={18} />
            <span>
              Boffin Brains, 1st Floor, Janki High Street Sheeshmahal, <br />
              Kathgodam, Haldwani, Uttarakhand 263139
            </span>
          </div>
          <div className="flex items-center bg-gray-800 px-4 py-2 rounded-md">
            <Globe className="text-yellow-400 mr-3" size={18} />
            <span>www.boffinbrains.com</span>
          </div>
        </div>

        <div>
          <h3 className="text-yellow-400 font-semibold mb-3 ">Menu</h3>
          <ul className="space-y-2 ">
            <li>
              <a href="#" className="hover:text-yellow-400">
                Course
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400">
                Blog
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-yellow-400 font-semibold mb-3 ">Events</h3>
          <ul className="space-y-2 ">
            <li>
              <a href="#" className="hover:text-yellow-400">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400">
                Terms Of Use
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400">
                Privacy Statement
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-yellow-400">
                Sitemap
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 text-center">
        <p className="mb-4 text-yellow-400 font-semibold">FOLLOW US:</p>
        <div className="flex justify-center gap-4 mb-6">
          <a
            href="#"
            className="border p-3 rounded-md hover:bg-yellow-400 hover:text-black"
          >
            <Facebook size={18} />
          </a>
          <a
            href="#"
            className=" p-3 border rounded-md hover:bg-yellow-400 hover:text-black"
          >
            <Twitter size={18} />
          </a>
          <a
            href="#"
            className="border p-3 rounded-md hover:bg-yellow-400 hover:text-black"
          >
            <Instagram size={18} />
          </a>
          <a
            href="#"
            className="border p-3 rounded-md hover:bg-yellow-400 hover:text-black"
          >
            <Linkedin size={18} />
          </a>
        </div>

        <div className="flex justify-center gap-4">
          <button className="bg-gray-800 px-6 py-2 rounded-md hover:bg-yellow-400 hover:text-black">
            Lorem Ipsum
          </button>
          <button className="bg-yellow-400 text-black px-6 py-2 rounded-md hover:bg-yellow-500">
            Lorem Ipsum
          </button>
        </div>
      </div>

      <div className="text-center py-6 mb-48">
        <h1 className="text-5xl md:text-9xl font-bold flex justify-center items-center gap-1">
          <span className="text-white">NE</span>
          <span className="text-yellow-400">XT</span>
          <span className="text-yellow-400">S</span>
          <span className="text-white">PRINT</span>
        </h1>
      </div>
    </footer>
  );
}
