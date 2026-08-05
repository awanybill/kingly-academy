const projects = [
  {
    icon: "🚪",
    title: "DoorWise",
    category: "IoT & Smart Systems",
    description:
      "A smart door access system combining sensors, RFID authentication and mobile control.",
    technologies: [
      "ESP32",
      "Firebase",
      "RFID",
      "Sensors",
      "Mobile Integration",
    ],
  },


  {
    icon: "📚",
    title: "My School Bag",
    category: "Education Technology",
    description:
      "A digital learning assistant designed to help students organize learning materials and interact with digital notes.",
    technologies: [
      "Flutter",
      "AI",
      "Firebase",
      "Mobile Development",
    ],
  },


  {
    icon: "🌱",
    title: "Smart Irrigation System",
    category: "Agriculture Technology",
    description:
      "An intelligent irrigation solution using sensors and automation to improve farming efficiency.",
    technologies: [
      "Arduino",
      "Sensors",
      "IoT",
      "Embedded Systems",
    ],
  },


  {
    icon: "🌐",
    title: "Web Applications",
    category: "Software Development",
    description:
      "Modern websites and digital platforms built using current web technologies.",
    technologies: [
      "Next.js",
      "React",
      "Firebase",
      "Tailwind CSS",
    ],
  },
];



export default function ProjectsPage() {

  return (

    <main className="min-h-screen bg-white">


      {/* Hero */}

      <section className="bg-[#0B1F4D] py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">


          <h1 className="text-5xl font-bold text-white">
            Projects
          </h1>


          <p className="mt-5 text-gray-200 max-w-3xl mx-auto">

            Learn by building. Explore real-world projects
            that combine creativity, technology and innovation.

          </p>


        </div>

      </section>




      {/* Projects */}

      <section className="py-20">


        <div className="max-w-7xl mx-auto px-6">


          <div className="grid md:grid-cols-2 gap-8">


            {projects.map((project)=>(


              <div
                key={project.title}
                className="
                border
                rounded-xl
                p-8
                hover:shadow-xl
                transition
                "
              >


                <div className="text-5xl">
                  {project.icon}
                </div>



                <p className="mt-5 text-[#D89B19] font-semibold">
                  {project.category}
                </p>


                <h2 className="text-3xl font-bold text-[#0B1F4D] mt-2">
                  {project.title}
                </h2>


                <p className="mt-4 text-gray-600">
                  {project.description}
                </p>



                <div className="mt-5 flex flex-wrap gap-2">


                  {project.technologies.map((tech)=>(

                    <span
                      key={tech}
                      className="
                      bg-gray-100
                      px-3
                      py-1
                      rounded-full
                      text-sm
                      "
                    >
                      {tech}
                    </span>

                  ))}


                </div>



                <button
                  className="
                  mt-6
                  bg-[#0B1F4D]
                  text-white
                  px-5
                  py-2
                  rounded-lg
                  hover:bg-[#D89B19]
                  hover:text-[#0B1F4D]
                  transition
                  "
                >
                  View Project →
                </button>


              </div>


            ))}


          </div>


        </div>


      </section>


    </main>

  );
}