import { db } from "@/lib/firebase";
const paths = [
  {
    icon: "💻",
    title: "Software Engineering",
    description:
      "Learn programming, web development, databases and software development skills.",
  },

  {
    icon: "🤖",
    title: "Artificial Intelligence",
    description:
      "Explore AI, machine learning, automation and intelligent technologies.",
  },

  {
    icon: "⚡",
    title: "Electronics & IoT",
    description:
      "Build smart devices using Arduino, ESP32, robotics and embedded systems.",
  },

  {
    icon: "🎬",
    title: "Creative Media",
    description:
      "Learn video production, animation, design and digital storytelling.",
  },

  {
    icon: "🚀",
    title: "Entrepreneurship",
    description:
      "Develop innovation, business and startup skills.",
  },

  {
    icon: "🌍",
    title: "Digital Skills",
    description:
      "Master essential computer skills for the modern world.",
  },
];


const courses = [
  {
    level: "Beginner",
    title: "Web Development",
    description:
      "Build modern websites using HTML, CSS, JavaScript and modern frameworks.",
  },

  {
    level: "Beginner",
    title: "Python Programming",
    description:
      "Start programming with Python and build practical applications.",
  },

  {
    level: "Intermediate",
    title: "AI Fundamentals",
    description:
      "Understand artificial intelligence and practical AI tools.",
  },

  {
    level: "Intermediate",
    title: "Arduino & ESP32 Projects",
    description:
      "Build electronics and IoT projects using microcontrollers.",
  },
];


export default function Home() {

  return (

    <main className="bg-white min-h-screen">


      {/* Hero */}

      <section className="bg-[#0B1F4D] py-20">

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">


          <div>


            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">

              Learn Technology.
              <br />

              <span className="text-[#D89B19]">
                Build The Future.
              </span>

            </h1>


            <p className="mt-6 text-gray-200 text-lg">

              Kingly Academy helps you learn technology,
              build real-world projects and develop skills
              for the future.

            </p>


            <div className="mt-8 flex flex-wrap gap-4">


              <a
                href="/courses"
                className="
                bg-[#D89B19]
                text-[#0B1F4D]
                px-6
                py-3
                rounded-lg
                font-semibold
                "
              >
                Start Learning
              </a>


<a
  href="/youtube"
  className="
  flex
  items-center
  gap-2
  bg-white
  text-[#0B1F4D]
  px-6
  py-3
  rounded-lg
  font-semibold
  hover:bg-[#D89B19]
  transition
  "
>
  <span className="text-red-600 text-xl">
    ▶
  </span>

  Watch on YouTube

</a>
            </div>


          </div>




          <div className="flex justify-center">


            <div className="
              bg-white/10
              rounded-full
              p-8
            ">

              <img
                src="/kingly-logo.png"
                alt="Kingly Academy"
                className="
                w-64
                md:w-80
                object-contain
                "
              />

            </div>


          </div>


        </div>

      </section>




      {/* Learning Paths */}

      <section className="py-20">


        <div className="max-w-7xl mx-auto px-6">


          <h2 className="text-4xl font-bold text-[#0B1F4D] text-center">

            Explore Learning Paths

          </h2>


          <p className="text-gray-600 text-center mt-4">

            Follow structured paths designed to take you
            from beginner to building real-world skills.

          </p>



          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">


            {paths.map((path)=>(

              <div
                key={path.title}
                className="
                border
                rounded-xl
                p-6
                hover:shadow-xl
                transition
                "
              >

                <div className="text-5xl">
                  {path.icon}
                </div>


                <h3 className="mt-5 text-xl font-bold text-[#0B1F4D]">
                  {path.title}
                </h3>


                <p className="mt-3 text-gray-600">
                  {path.description}
                </p>


                <a
                  href="/courses"
                  className="
                  inline-block
                  mt-5
                  text-[#D89B19]
                  font-semibold
                  "
                >
                  Explore Path →
                </a>


              </div>

            ))}


          </div>


        </div>


      </section>





      {/* Featured Courses */}

      <section className="bg-gray-50 py-20">


        <div className="max-w-7xl mx-auto px-6">


          <h2 className="text-4xl font-bold text-[#0B1F4D]">
            Featured Courses
          </h2>


          <div className="grid md:grid-cols-2 gap-8 mt-10">


            {courses.map((course)=>(

              <div
                key={course.title}
                className="
                bg-white
                rounded-xl
                border
                p-8
                "
              >

                <span className="text-[#D89B19] font-semibold">
                  {course.level}
                </span>


                <h3 className="text-2xl font-bold text-[#0B1F4D] mt-2">
                  {course.title}
                </h3>


                <p className="mt-3 text-gray-600">
                  {course.description}
                </p>


              </div>

            ))}


          </div>


        </div>


      </section>





      {/* Why Kingly Academy */}

      <section className="py-20">


        <div className="max-w-5xl mx-auto px-6 text-center">


          <h2 className="text-4xl font-bold text-[#0B1F4D]">
            Why Kingly Academy?
          </h2>


          <p className="mt-6 text-gray-600 text-lg">

            We believe technology is best learned by building.
            Our focus is practical skills, real projects and
            preparing learners for the future.

          </p>


        </div>


      </section>





      {/* CTA */}

      <section className="bg-[#0B1F4D] py-16">


        <div className="text-center px-6">


          <h2 className="text-3xl font-bold text-white">

            Start Building Your Future Today

          </h2>


          <a
            href="/courses"
            className="
            inline-block
            mt-6
            bg-[#D89B19]
            text-[#0B1F4D]
            px-8
            py-3
            rounded-lg
            font-semibold
            "
          >
            Explore Courses
          </a>


        </div>


      </section>


    </main>

  );
}