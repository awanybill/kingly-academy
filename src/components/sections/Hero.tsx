import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">

      {/* Background glow */}
      <div
        className="
          absolute
          top-20
          right-20
          w-96
          h-96
          bg-[#D89B19]
          opacity-10
          rounded-full
          blur-3xl
        "
      />

      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">

        <div className="grid md:grid-cols-2 gap-12 items-center">


          {/* LEFT SIDE */}
          <div>

            <p className="text-[#D89B19] font-semibold uppercase tracking-wider">
              Technology • Innovation • Creativity
            </p>


            <h1 className="mt-5 text-5xl md:text-6xl font-bold text-[#0B1F4D] leading-tight">

              Learn Technology.

              <br />

              <span className="text-[#D89B19]">
                Build The Future.
              </span>

            </h1>


            <p className="mt-6 text-lg text-gray-600 max-w-xl leading-relaxed">

              Kingly Academy helps you learn technology,
              build real-world projects, and develop skills
              for the digital future.

            </p>



            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">


              <Link
                href="/courses"
                className="
                  bg-[#D89B19]
                  text-[#0B1F4D]
                  px-7
                  py-3
                  rounded-lg
                  font-semibold
                  hover:opacity-90
                  transition
                "
              >
                Start Learning
              </Link>



              <Link
                href="https://www.youtube.com/@KinglyAcademy"
                className="
                  border-2
                  border-[#0B1F4D]
                  text-[#0B1F4D]
                  px-7
                  py-3
                  rounded-lg
                  font-semibold
                  hover:bg-[#0B1F4D]
                  hover:text-white
                  transition
                "
              >
                Watch YouTube
              </Link>


            </div>



            {/* Skills */}
            <div className="mt-10 grid grid-cols-3 gap-6">


              <div>
                <h3 className="text-2xl font-bold text-[#0B1F4D]">
                  AI
                </h3>

                <p className="text-sm text-gray-500">
                  Intelligence
                </p>
              </div>



              <div>
                <h3 className="text-2xl font-bold text-[#0B1F4D]">
                  Code
                </h3>

                <p className="text-sm text-gray-500">
                  Development
                </p>
              </div>



              <div>
                <h3 className="text-2xl font-bold text-[#0B1F4D]">
                  IoT
                </h3>

                <p className="text-sm text-gray-500">
                  Innovation
                </p>
              </div>


            </div>


          </div>





          {/* RIGHT SIDE - LOGO */}
          <div className="flex justify-center">


            <div className="relative">


              {/* Gold glow behind logo */}
              <div
                className="
                  absolute
                  inset-0
                  bg-[#D89B19]
                  opacity-20
                  blur-3xl
                  rounded-full
                  scale-110
                "
              />


              {/* Logo */}
              <div className="relative flex items-center justify-center">


                <Image
                  src="/kingly-logo.png"
                  alt="Kingly Academy Logo"
                  width={400}
                  height={400}
                  className="
                    object-contain
                    drop-shadow-2xl
                  "
                />


              </div>



              {/* Floating message */}
              <div
                className="
                  absolute
                  -bottom-6
                  -left-6
                  bg-white
                  shadow-xl
                  rounded-xl
                  px-6
                  py-4
                "
              >

                <p className="text-sm text-gray-500">
                  Learn
                </p>

                <p className="font-bold text-[#0B1F4D]">
                  Build. Innovate.
                </p>

              </div>


            </div>


          </div>


        </div>


      </div>


    </section>
  );
}