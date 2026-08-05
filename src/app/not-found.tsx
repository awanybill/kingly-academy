import Link from "next/link";


export default function NotFound() {

  return (

    <main className="min-h-screen bg-white flex items-center justify-center">


      <div className="text-center px-6">


        <h1 className="text-8xl font-bold text-[#0B1F4D]">
          404
        </h1>


        <h2 className="mt-6 text-3xl font-bold text-[#0B1F4D]">

          Page Not Found

        </h2>


        <p className="mt-4 text-gray-600 max-w-md mx-auto">

          The page you are looking for does not exist.
          But your journey to learn, build and create
          can continue.

        </p>



        <div className="mt-8 flex justify-center gap-4 flex-wrap">


          <Link
            href="/"
            className="
            bg-[#0B1F4D]
            text-white
            px-6
            py-3
            rounded-lg
            font-semibold
            hover:bg-[#D89B19]
            hover:text-[#0B1F4D]
            transition
            "
          >
            Return Home
          </Link>



          <Link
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
            Explore Courses
          </Link>


        </div>


      </div>


    </main>

  );

}