const paths = [
  {
    title: "Software Engineering",
    description:
      "Learn programming, web development, databases, and software development skills.",
    icon: "💻",
  },
  {
    title: "Artificial Intelligence",
    description:
      "Explore AI, machine learning, automation, and intelligent systems.",
    icon: "🤖",
  },
  {
    title: "Electronics & IoT",
    description:
      "Build smart devices using Arduino, ESP32, robotics, and embedded systems.",
    icon: "⚡",
  },
  {
    title: "Creative Media",
    description:
      "Learn video production, animation, design, and digital storytelling.",
    icon: "🎬",
  },
  {
    title: "Entrepreneurship",
    description:
      "Develop business skills, innovation mindset, and startup knowledge.",
    icon: "🚀",
  },
  {
    title: "Digital Skills",
    description:
      "Master essential computer skills and tools for the modern world.",
    icon: "🌍",
  },
];


export default function LearningPaths() {
  return (
    <section className="bg-gray-50 py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">

          <h2 className="text-4xl font-bold text-[#0B1F4D]">
            Explore Learning Paths
          </h2>

          <p className="mt-4 text-gray-600">
            Follow structured paths designed to take you from beginner
            to building real-world skills.
          </p>

        </div>


        {/* Cards */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">

          {paths.map((path) => (

            <div
              key={path.title}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition"
            >

              <div className="text-4xl">
                {path.icon}
              </div>


              <h3 className="mt-5 text-2xl font-bold text-[#0B1F4D]">
                {path.title}
              </h3>


              <p className="mt-3 text-gray-600">
                {path.description}
              </p>


              <button className="mt-6 text-[#D89B19] font-semibold">
                Explore Path →
              </button>


            </div>

          ))}

        </div>

      </div>

    </section>
  );
}