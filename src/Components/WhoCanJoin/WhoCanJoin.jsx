import { ArrowRight } from "lucide-react";

export default function WhoCanJoin() {
  return (
    <section className="bg-black text-white py-12 px-4 md:px-8">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold">
          <span className="text-gray-400">WHO CAN JOIN</span>
          <br />
          <span className="text-yellow-500">Nextsprint Bootcamp For ?</span>
        </h2>
        <p className="mt-4 text-gray-300">
          No Matter Where You're Starting From, NextSprint Helps You Move Ahead
          With Confidence.
        </p>
      </div>

      <div className="mt-10 flex flex-col md:flex-row max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-lg">
        <div className="bg-yellow-500 flex flex-col items-center justify-evenly p-6 md:w-40 border-r-2 border-black">
          <span className="text-2xl font-bold text-black">01</span>
          <p className="mt-4 font-semibold text-black rotate-0 whitespace-nowrap md:-rotate-90 md:mt-6 md:whitespace-normal">
            Bachelor Students
          </p>
        </div>

        <div className="bg-gray-900 flex-1 p-6 flex flex-col items-center">
          <img
            src="../../../src/Image/Student.jpeg"
            alt="student"
            className="rounded-xl mb-4 w-full max-w-md"
          />
          <p className="text-center text-gray-300">
            Build Valuable Skills And Experience While You Study.
          </p>
          <button className="mt-6 flex items-center bg-yellow-500 text-black font-semibold px-5 py-2 rounded">
            Enroll Now
            <ArrowRight className="ml-2 w-5 h-5 bg-white text-black rounded-md p-1" />
          </button>
        </div>

        <div className="bg-white flex flex-col items-center justify-evenly p-6 md:w-40 border-r-2 border-black">
          <span className="text-2xl font-bold text-black">02</span>
          <p className="mt-4 font-semibold text-black rotate-0 whitespace-nowrap md:-rotate-90 md:mt-6 md:whitespace-normal">
            Freshers
          </p>
        </div>

        <div className="bg-white flex flex-col items-center justify-evenly p-6 md:w-40 border-l-2 border-black">
          <span className="text-2xl font-bold text-black">03</span>
          <p className="mt-4 font-semibold text-black rotate-0 whitespace-nowrap md:-rotate-90 md:mt-6 md:whitespace-normal">
            Career Switchers
          </p>
        </div>
      </div>
    </section>
  );
}
