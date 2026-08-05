export default function YoutubePage() {

  return (

    <main className="min-h-screen bg-white">


      {/* Hero */}

      <section className="bg-[#0B1F4D] py-20">

        <div className="max-w-5xl mx-auto px-6 text-center">


          <h1 className="text-5xl font-bold text-white">
            Kingly Academy on YouTube
          </h1>


          <p className="mt-6 text-gray-200 text-lg">

            Learn technology through practical tutorials,
            project builds and creative content.

          </p>


          <a
            href="https://youtube.com/@kinglyacademy"
            target="_blank"
            className="
            inline-block
            mt-8
            bg-[#D89B19]
            text-[#0B1F4D]
            px-8
            py-3
            rounded-lg
            font-semibold
            "
          >
            Subscribe on YouTube
          </a>


        </div>

      </section>





      {/* Content */}

      <section className="py-20">


        <div className="max-w-7xl mx-auto px-6">


          <h2 className="text-4xl font-bold text-[#0B1F4D] text-center">

            What You Will Find

          </h2>



          <div className="grid md:grid-cols-4 gap-8 mt-12">


            <div className="border rounded-xl p-6 text-center">

              <div className="text-5xl">
                🎓
              </div>

              <h3 className="mt-4 font-bold text-xl">
                Technology Tutorials
              </h3>

              <p className="mt-3 text-gray-600">
                Learn programming, software and digital skills.
              </p>

            </div>



            <div className="border rounded-xl p-6 text-center">

              <div className="text-5xl">
                💻
              </div>

              <h3 className="mt-4 font-bold text-xl">
                Project Builds
              </h3>

              <p className="mt-3 text-gray-600">
                Follow real-world projects from idea to completion.
              </p>

            </div>



            <div className="border rounded-xl p-6 text-center">

              <div className="text-5xl">
                ⚡
              </div>

              <h3 className="mt-4 font-bold text-xl">
                Electronics & IoT
              </h3>

              <p className="mt-3 text-gray-600">
                Explore Arduino, ESP32 and smart devices.
              </p>

            </div>



            <div className="border rounded-xl p-6 text-center">

              <div className="text-5xl">
                🤖
              </div>

              <h3 className="mt-4 font-bold text-xl">
                AI & Future Tech
              </h3>

              <p className="mt-3 text-gray-600">
                Discover artificial intelligence and innovation.
              </p>

            </div>


          </div>


        </div>


      </section>





      {/* Future Section */}

      <section className="bg-gray-50 py-20">


        <div className="max-w-5xl mx-auto px-6 text-center">


          <h2 className="text-3xl font-bold text-[#0B1F4D]">
            More Content Coming Soon
          </h2>


          <p className="mt-5 text-gray-600">

            Future updates will include video playlists,
            featured tutorials and project walkthroughs.

          </p>


        </div>


      </section>


    </main>

  );

}