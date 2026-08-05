"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";


export default function Navbar() {

  const [open, setOpen] = useState(false);

  const youtubeLink = "https://youtube.com/@kinglyacademy";


  return (
    <nav className="w-full bg-[#0B1F4D] text-white px-6 py-4 shadow-md">

      <div className="max-w-7xl mx-auto">


        <div className="flex items-center justify-between">


          {/* Logo */}

          <Link href="/" className="flex items-center">

            <div className="flex items-center gap-3">

              <Image
                src="/kingly-logo.png"
                alt="Kingly Academy Logo"
                width={60}
                height={60}
                className="object-contain"
              />


              <div>

                <h1 className="font-bold text-lg">
                  Kingly Academy
                </h1>

                <p className="text-xs text-gray-300">
                  Learn. Build. Lead.
                </p>

              </div>

            </div>

          </Link>



          {/* Desktop Navigation */}

          <div className="hidden md:flex gap-8 items-center">


            <Link
              href="/"
              className="hover:text-[#D89B19] transition"
            >
              Home
            </Link>


            <Link
              href="/courses"
              className="hover:text-[#D89B19] transition"
            >
              Courses
            </Link>


            <Link
              href="/projects"
              className="hover:text-[#D89B19] transition"
            >
              Projects
            </Link>


            <Link
              href="/resources"
              className="hover:text-[#D89B19] transition"
            >
              Resources
            </Link>


            <Link
              href={youtubeLink}
              target="_blank"
              className="hover:text-[#D89B19] transition"
            >
              YouTube
            </Link>


            <Link
              href="/about"
              className="hover:text-[#D89B19] transition"
            >
              About
            </Link>



            <Link
              href="/courses"
              className="
              bg-[#D89B19]
              text-[#0B1F4D]
              px-5
              py-2
              rounded-lg
              font-semibold
              hover:opacity-90
              "
            >
              Start Learning
            </Link>


          </div>




          {/* Mobile Menu Button */}

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-3xl"
            aria-label="Toggle menu"
          >
            ☰
          </button>


        </div>





        {/* Mobile Navigation */}

        {open && (

          <div className="md:hidden mt-6 space-y-4 pb-4">


            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="block hover:text-[#D89B19]"
            >
              Home
            </Link>


            <Link
              href="/courses"
              onClick={() => setOpen(false)}
              className="block hover:text-[#D89B19]"
            >
              Courses
            </Link>


            <Link
              href="/projects"
              onClick={() => setOpen(false)}
              className="block hover:text-[#D89B19]"
            >
              Projects
            </Link>


            <Link
              href="/resources"
              onClick={() => setOpen(false)}
              className="block hover:text-[#D89B19]"
            >
              Resources
            </Link>


<Link 
  href="/youtube"
  className="hover:text-[#D89B19] transition"
>
  YouTube
</Link>

            <Link
              href="/about"
              onClick={() => setOpen(false)}
              className="block hover:text-[#D89B19]"
            >
              About
            </Link>



            <Link
              href="/courses"
              onClick={() => setOpen(false)}
              className="
              block
              bg-[#D89B19]
              text-[#0B1F4D]
              text-center
              px-5
              py-2
              rounded-lg
              font-semibold
              "
            >
              Start Learning
            </Link>


          </div>

        )}


      </div>


    </nav>
  );
}