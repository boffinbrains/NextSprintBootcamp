export default function Comparison() {
  return (
    <section className="bg-black text-white py-12 px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-2">
        <span className="text-gray-300">HOW ARE</span>
      </h2>
      <h3 className="text-2xl md:text-3xl font-bold mb-8">
        We <span className="text-yellow-500">Different From Others?</span>
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full max-w-5xl mx-auto border-l-2 border-r-2 border-white rounded-lg overflow-hidden text-sm md:text-base">
          <thead>
            <tr>
              <th className="p-3 bg-white text-black">Feature</th>
              <th className="p-3 bg-yellow-500 text-black">
                NextSprint Bootcamp
              </th>
              <th className="p-3 bg-white text-black">
                Traditional Training/Coaching
              </th>
            </tr>
          </thead>
          <tbody className="">
            <tr>
              <td className="p-3 border border-gray-700">Learning Style</td>
              <td className="p-3 border border-gray-700">
                9-To-6 Workplace Simulation, Real-World Setup
              </td>
              <td className="p-3 border border-gray-700">
                2–3 Hours Of Theory-Based Classes
              </td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-700">Projects</td>
              <td className="p-3 border border-gray-700">
                Live Projects For Real Businesses With Actual Budgets
              </td>
              <td className="p-3 border border-gray-700">
                Mock Assignments Or Demo Projects
              </td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-700">Mentorship</td>
              <td className="p-3 border border-gray-700">
                Guided By MNC Professionals With Industry Expertise
              </td>
              <td className="p-3 border border-gray-700">
                Trainers With Limited Real-World Exposure
              </td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-700">Certification</td>
              <td className="p-3 border border-gray-700">
                Experience Certificate Recognized By Employers
              </td>
              <td className="p-3 border border-gray-700">
                Generic Course Completion Certificate Exposure
              </td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-700">Career Prep</td>
              <td className="p-3 border border-gray-700">
                Job-Ready Skills From Day 1, Strong Portfolio To Showcase
              </td>
              <td className="p-3 border border-gray-700">
                Extra Training/Internship Needed Before Job Readiness
              </td>
            </tr>
            <tr>
              <td className="p-3 border border-gray-700">Outcome</td>
              <td className="p-3 border border-gray-700">
                Transformation Into An Industry-Ready Professional
              </td>
              <td className="p-3 border border-gray-700">
                Knowledge Gained But Less Practical Confidence
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-6 text-gray-300 text-sm md:text-base max-w-3xl mx-auto">
        At <span className="text-yellow-500">NextSprint</span>, You Don’t Just
        Learn, You Work. This Is A{" "}
        <span className="text-yellow-500">Real-World Training Program</span>{" "}
        Designed To Give You The Edge.
      </p>

      <button className="mt-6 bg-yellow-500 text-black font-semibold px-6 py-3 rounded-md hover:bg-yellow-600 transition">
        Power Up Your Career
      </button>
    </section>
  );
}
