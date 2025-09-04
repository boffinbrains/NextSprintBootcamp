import {
  Building,
  Users,
  FileText,
  Briefcase,
  TrendingUp,
  Laptop,
} from "lucide-react";

export default function WhyJoin() {
  const features = [
    {
      icon: <Building className="w-10 h-10 text-yellow-500" />,
      text: "In-Office Training",
      vertical: <div className="w-px h-12 bg-yellow-500 mx-auto"></div>,
    },
    {
      icon: <Users className="w-10 h-10 text-yellow-500" />,
      text: "Daily 1-On-1 Mentorship From Industry Experts",
      vertical: <div className="w-px h-12 bg-yellow-500 mx-auto"></div>,
    },
    {
      icon: <FileText className="w-10 h-10 text-yellow-500" />,
      text: "Build Real World Portfolio",
      vertical: <div className="w-px h-12 bg-yellow-500 mx-auto"></div>,
    },
    {
      icon: <Briefcase className="w-10 h-10 text-yellow-500" />,
      text: "Work Experience Letter",
      vertical: <div className="w-px h-12 bg-yellow-500 mx-auto"></div>,
    },
    {
      icon: <TrendingUp className="w-10 h-10 text-yellow-500" />,
      text: "Job Offer For Top Performers",
      vertical: <div className="w-px h-12 bg-yellow-500 mx-auto"></div>,
    },
    {
      icon: <Laptop className="w-10 h-10 text-yellow-500" />,
      text: "Learn Company Professional Culture, Not Just Courses",
    },
  ];

  return (
    <section className="bg-black text-white py-12 text-center">
      <h2 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-yellow-500 [text-stroke:1px_white]">
        WHY JOIN
      </h2>
      <h3 className="text-yellow-500 text-4xl font-bold mb-10">
        NextSprint Bootcamp?
      </h3>

      <div className="flex flex-col items-center space-y-10">
        {features.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center max-w-xs text-center"
          >
            <div className="mb-2 bg-white rounded-md p-6">{item.icon}</div>
            <p className="text-base">{item.text}</p>
            <div>{item.vertical}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
