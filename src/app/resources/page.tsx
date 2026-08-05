const resources = [
  {
    icon: "📄",
    title: "Cheat Sheets",
    description:
      "Quick references and summaries to help you learn technology faster.",
    items: [
      "HTML & CSS Reference",
      "Python Basics",
      "Git Commands",
      "Arduino Reference",
    ],
  },

  {
    icon: "💻",
    title: "Source Code",
    description:
      "Download project files and explore examples from Kingly Academy projects.",
    items: [
      "Web Development Projects",
      "Arduino & ESP32 Projects",
      "AI Experiments",
    ],
  },

  {
    icon: "📚",
    title: "Study Notes",
    description:
      "Structured notes to support your technology learning journey.",
    items: [
      "Programming Notes",
      "Networking Notes",
      "Computer Fundamentals",
    ],
  },

  {
    icon: "🎨",
    title: "Templates",
    description:
      "Ready-to-use templates to help you start building faster.",
    items: [
      "Website Templates",
      "Project Documentation",
      "Presentation Templates",
    ],
  },
];


export default function ResourcesPage() {

  return (

    <main className="min-h-screen bg-white">


      {/* Hero */}

      <section className="bg-[#0B1F4D] py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h1 className="text-5xl font-bold text-white">
            Resources
          </h1>

          <p className="mt-5 text-gray-200 max-w-2xl mx-auto">
            Free learning materials, guides, templates and tools
            to help you learn, build and create.
          </p>

        </div>

      </section>



      {/* Cards */}

      <section className="py-20">

        <div className="max-w-7xl mx-auto px-6">


          <div className="grid md:grid-cols-2 gap-8">


            {resources.map((resource) => (

              <div
                key={resource.title}
                className="
                border
                rounded-xl
                p-8
                hover:shadow-xl
                transition
                "
              >


                <div className="text-5xl">
                  {resource.icon}
                </div>


                <h2 className="mt-5 text-3xl font-bold text-[#0B1F4D]">
                  {resource.title}
                </h2>


                <p className="mt-3 text-gray-600">
                  {resource.description}
                </p>



                <ul className="mt-5 space-y-2 text-gray-600">

                  {resource.items.map((item) => (

                    <li key={item}>
                      ✓ {item}
                    </li>

                  ))}

                </ul>



                <button
                  className="
                  mt-6
                  text-[#D89B19]
                  font-semibold
                  "
                >
                  Explore →
                </button>


              </div>

            ))}


          </div>


        </div>

      </section>


    </main>

  );
}