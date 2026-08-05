const learningPaths = [
  {
    icon: "💻",
    title: "Software Engineering",
    level: "Beginner → Advanced",
    description:
      "Learn programming, web development and software engineering skills.",
    courses: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "Backend Development",
      "Databases",
    ],
  },


  {
    icon: "🤖",
    title: "Artificial Intelligence",
    level: "Beginner → Advanced",
    description:
      "Understand AI concepts and build intelligent applications.",
    courses: [
      "AI Fundamentals",
      "Python for AI",
      "Machine Learning",
      "Generative AI",
    ],
  },


  {
    icon: "⚡",
    title: "Electronics & IoT",
    level: "Beginner → Advanced",
    description:
      "Build smart devices using microcontrollers and sensors.",
    courses: [
      "Arduino Programming",
      "ESP32 Development",
      "Sensors",
      "Robotics Projects",
    ],
  },


  {
    icon: "🎬",
    title: "Creative Technology",
    level: "Beginner → Advanced",
    description:
      "Create digital content using modern creative tools.",
    courses: [
      "Video Editing",
      "Animation",
      "Graphic Design",
      "Digital Storytelling",
    ],
  },


  {
    icon: "🌍",
    title: "Digital Skills",
    level: "Beginner",
    description:
      "Master essential computer and technology skills.",
    courses: [
      "Computer Basics",
      "Microsoft Office",
      "Internet Skills",
      "Online Productivity",
    ],
  },
];



export default function CoursesPage() {

  return (

    <main className="min-h-screen bg-white">


      {/* Hero */}

      <section className="bg-[#0B1F4D] py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold text-white">
            Courses
          </h1>


          <p className="mt-5 text-gray-200 max-w-3xl mx-auto">

            Follow structured learning paths designed to take
            you from beginner to building real-world skills.

          </p>

        </div>

      </section>




      {/* Learning Paths */}

      <section className="py-20">


        <div className="max-w-7xl mx-auto px-6">


          <div className="grid md:grid-cols-2 gap-8">


            {learningPaths.map((path)=>(


              <div
                key={path.title}
                className="
                border
                rounded-xl
                p-8
                hover:shadow-xl
                transition
                "
              >


                <div className="text-5xl">
                  {path.icon}
                </div>


                <h2 className="mt-5 text-3xl font-bold text-[#0B1F4D]">
                  {path.title}
                </h2>


                <p className="text-[#D89B19] font-semibold mt-2">
                  {path.level}
                </p>


                <p className="mt-4 text-gray-600">
                  {path.description}
                </p>



                <h3 className="mt-6 font-bold text-[#0B1F4D]">
                  Included Courses:
                </h3>



                <ul className="mt-3 space-y-2 text-gray-600">

                  {path.courses.map((course)=>(

                    <li key={course}>
                      ✓ {course}
                    </li>

                  ))}

                </ul>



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
                  Explore Path
                </button>



              </div>


            ))}


          </div>


        </div>


      </section>


    </main>

  );
}