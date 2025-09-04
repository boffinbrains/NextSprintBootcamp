import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* nav section */}
      <nav className="w-[80%] bg-white rounded-xl shadow-md px-6 py-3 flex items-center justify-between mt-16 mx-auto">
        <div className="flex items-center space-x-1">
          <span className="text-2xl font-bold">
            <span className="text-black">NE</span>
            <span className="text-yellow-500">XT</span>
            <span className="text-yellow-500">S</span>
            <span className="text-black">PRINT</span>
          </span>
        </div>

        <ul className="hidden md:flex space-x-8 text-black font-medium">
          <li className="hover:text-yellow-500 cursor-pointer">Home</li>
          <li className="hover:text-yellow-500 cursor-pointer">Courses</li>
          <li className="hover:text-yellow-500 cursor-pointer">About Us</li>
          <li className="hover:text-yellow-500 cursor-pointer">Contact Us</li>
        </ul>

        <button className="hidden md:flex items-center bg-yellow-500 text-black font-medium px-5 py-2 rounded-md hover:bg-yellow-600 transition">
          Enroll Now
          <ArrowRight className="ml-2 w-5 h-5 bg-white rounded text-black" />
        </button>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {isOpen && (
          <div className="absolute top-16 left-0 w-full  bg-white shadow-md rounded-b-xl px-6 py-4 md:hidden z-50">
            <ul className="flex flex-col space-y-4 text-black font-medium">
              <li className="hover:text-yellow-500 cursor-pointer">Home</li>
              <li className="hover:text-yellow-500 cursor-pointer">Courses</li>
              <li className="hover:text-yellow-500 cursor-pointer">About Us</li>
              <li className="hover:text-yellow-500 cursor-pointer">
                Contact Us
              </li>
            </ul>
            <button className="mt-4 w-full flex items-center justify-center bg-yellow-500 text-black font-medium px-5 py-2 rounded-md hover:bg-yellow-600 transition">
              Enroll Now
              <ArrowRight className="ml-2 w-5 h-5 bg-white rounded text-black" />
            </button>
          </div>
        )}
      </nav>
      {/* main section */}
      <div className="max-w-5xl mx-auto my-20">
        <h1 className="text-3xl md:text-5xl font-bold leading-snug text-yellow-400 W-[80%] p-6 px-12">
          NextSprint Bootcamp{" "}
          <span className="text-white">
            - Where Skills Meet Real Experience
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-2xl text-gray-300 flex flex-wrap justify-center gap-2 px-6">
          <span>Get Trained By MNC Experts</span>
          <span className="text-gray-500">||</span>
          <span>Work On Real Projects</span>
          <span className="text-gray-500">||</span>
          <span>Get A Career Ready Skills</span>
        </p>

        <div className="mt-8 text-center">
          <button className="bg-yellow-400 text-black font-semibold px-8 py-3 rounded-md hover:bg-yellow-500 transition">
            Unlock Your Career Potential Now
          </button>
        </div>
      </div>
    </>
  );
}
