const values = [
  {
    icon: "🚀",
    title: "Innovation",
    description:
      "We encourage curiosity, creativity and building solutions that solve real-world problems.",
  },

  {
    icon: "📚",
    title: "Accessible Learning",
    description:
      "Technology education should be available to anyone willing to learn and grow.",
  },

  {
    icon: "🛠️",
    title: "Practical Skills",
    description:
      "We focus on building real projects, not just understanding theory.",
  },

  {
    icon: "🌍",
    title: "Future Ready",
    description:
      "We prepare learners for the technologies shaping tomorrow.",
  },
];


export default function AboutPage() {

  return (

    <main className="min-h-screen bg-white">


      {/* Hero */}

      <section className="bg-[#0B1F4D] py-20">

        <div className="max-w-7xl mx-auto px-6 text-center">


          <h1 className="text-5xl font-bold text-white">
            About Kingly Academy
          </h1>


          <p className="mt-5 text-gray-200 max-w-3xl mx-auto">
            Empowering learners to understand technology,
            build meaningful projects and create solutions
            for the future.
          </p>


        </div>

      </section>




      {/* Mission */}

      <section className="py-20">

        <div className="max-w-5xl mx-auto px-6">


          <h2 className="text-3xl font-bold text-[#0B1F4D] text-center">
            Our Mission
          </h2>


          <p className="mt-6 text-gray-600 text-center text-lg">

            Kingly Academy exists to make technology education
            practical, accessible and inspiring. We help learners
            develop skills in programming, artificial intelligence,
            electronics, creative technology and digital innovation.

          </p>


        </div>

      </section>





      {/* Vision */}

      <section className="bg-gray-50 py-20">

        <div className="max-w-5xl mx-auto px-6">


          <h2 className="text-3xl font-bold text-[#0B1F4D] text-center">
            Our Vision
          </h2>


          <p className="mt-6 text-gray-600 text-center text-lg">

            To become a platform where people discover technology,
            build solutions and develop the skills needed to shape
            the future.

          </p>


        </div>

      </section>





      {/* Values */}

      <section className="py-20">


        <div className="max-w-7xl mx-auto px-6">


          <h2 className="text-3xl font-bold text-[#0B1F4D] text-center mb-12">
            What We Stand For
          </h2>



          <div className="grid md:grid-cols-4 gap-8">


            {values.map((value)=>(

              <div
                key={value.title}
                className="
                border
                rounded-xl
                p-6
                text-center
                hover:shadow-xl
                transition
                "
              >

                <div className="text-5xl">
                  {value.icon}
                </div>


                <h3 className="mt-5 text-xl font-bold text-[#0B1F4D]">
                  {value.title}
                </h3>


                <p className="mt-3 text-gray-600">
                  {value.description}
                </p>


              </div>

            ))}


          </div>


        </div>


      </section>



    </main>

  );
}