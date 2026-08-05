const projects = [
  {
    title: "DoorWise Smart Door System",
    description:
      "An intelligent security system using ESP32, RFID, sensors and IoT technology.",
    category: "IoT & Embedded Systems",
  },

  {
    title: "Smart Irrigation System",
    description:
      "An automated farming solution that monitors soil conditions and controls irrigation.",
    category: "Agriculture Technology",
  },

  {
    title: "Weather Monitoring Station",
    description:
      "A remote system for collecting and monitoring environmental data.",
    category: "Sensors & Data",
  },

  {
    title: "AI Learning Assistant",
    description:
      "Exploring artificial intelligence to create smarter learning experiences.",
    category: "Artificial Intelligence",
  },
];


export default function ProjectsShowcase() {

  return (

    <section className="bg-gray-50 py-20">

      <div className="max-w-7xl mx-auto px-6">


        <div className="text-center">

          <h2 className="text-4xl font-bold text-[#0B1F4D]">
            Projects We Build
          </h2>

          <p className="mt-4 text-gray-600">
            Practical projects that transform ideas into real-world solutions.
          </p>

        </div>



        <div className="mt-12 grid md:grid-cols-2 gap-8">


          {projects.map((project)=>(


            <div
              key={project.title}
              className="
                bg-white
                rounded-xl
                p-8
                shadow-md
                hover:shadow-xl
                transition
              "
            >

              <span className="text-sm text-[#D89B19] font-semibold">
                {project.category}
              </span>


              <h3 className="mt-3 text-2xl font-bold text-[#0B1F4D]">
                {project.title}
              </h3>


              <p className="mt-4 text-gray-600">
                {project.description}
              </p>


              <button
                className="
                mt-6
                text-[#D89B19]
                font-semibold
                "
              >
                View Project →
              </button>


            </div>


          ))}


        </div>


      </div>


    </section>

  );
}