import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    course: string;
  }>;
}

export default async function CoursePage({ params }: PageProps) {
  const { course } = await params;

  const docRef = doc(db, "courses", course);
  const docSnap = await getDoc(docRef);

  if (!docSnap.exists()) {
    notFound();
  }

  const data = docSnap.data();

  return (
    <main className="bg-gray-50 min-h-screen">

      {/* Hero */}
      <section className="bg-[#0B1F4D] text-white py-20">
        <div className="max-w-7xl mx-auto px-6">

          <p className="text-[#D89B19] font-semibold uppercase tracking-wider">
            {data.category}
          </p>

          <h1 className="text-5xl font-bold mt-3">
            {data.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg text-gray-200">
            {data.description}
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <span className="bg-[#D89B19] text-[#0B1F4D] px-4 py-2 rounded-lg font-semibold">
              {data.level}
            </span>

            <span className="bg-white/10 px-4 py-2 rounded-lg">
              ⏱ {data.duration}
            </span>

            <span className="bg-white/10 px-4 py-2 rounded-lg">
              👨‍🏫 {data.instructor}
            </span>

            <span className="bg-white/10 px-4 py-2 rounded-lg">
              💰 {data.price === 0 ? "Free" : `$${data.price}`}
            </span>
          </div>

        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-3 gap-10">

        {/* Left */}
        <div className="lg:col-span-2">

          <div className="bg-white rounded-xl shadow-sm p-8">

            <h2 className="text-3xl font-bold text-[#0B1F4D]">
              Course Overview
            </h2>

            <p className="mt-5 text-gray-600 leading-8">
              {data.description}
            </p>

          </div>

          <div className="bg-white rounded-xl shadow-sm p-8 mt-8">

            <h2 className="text-3xl font-bold text-[#0B1F4D]">
              Course Curriculum
            </h2>

            <div className="mt-6 space-y-4">

              <div className="border rounded-lg p-4">
                📘 Introduction
              </div>

              <div className="border rounded-lg p-4">
                📘 Module 1
              </div>

              <div className="border rounded-lg p-4">
                📘 Module 2
              </div>

              <div className="border rounded-lg p-4">
                📘 Final Project
              </div>

            </div>

          </div>

          <div className="bg-white rounded-xl shadow-sm p-8 mt-8">

            <h2 className="text-3xl font-bold text-[#0B1F4D]">
              Projects You'll Build
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mt-6">

              <div className="border rounded-lg p-5">
                🌐 Portfolio Website
              </div>

              <div className="border rounded-lg p-5">
                📱 Responsive Website
              </div>

              <div className="border rounded-lg p-5">
                ⚡ Real World Project
              </div>

              <div className="border rounded-lg p-5">
                🚀 Final Capstone
              </div>

            </div>

          </div>

        </div>

        {/* Right Sidebar */}
        <aside>

          <div className="bg-white rounded-xl shadow-lg p-8 sticky top-24">

            <h3 className="text-2xl font-bold text-[#0B1F4D]">
              Course Details
            </h3>

            <div className="mt-6 space-y-4">

              <div className="flex justify-between">
                <span>Instructor</span>
                <strong>{data.instructor}</strong>
              </div>

              <div className="flex justify-between">
                <span>Duration</span>
                <strong>{data.duration}</strong>
              </div>

              <div className="flex justify-between">
                <span>Level</span>
                <strong>{data.level}</strong>
              </div>

              <div className="flex justify-between">
                <span>Price</span>
                <strong>
                  {data.price === 0 ? "Free" : `$${data.price}`}
                </strong>
              </div>

            </div>

            <button className="w-full mt-8 bg-[#D89B19] text-[#0B1F4D] py-4 rounded-xl font-bold hover:opacity-90 transition">
              Enroll Now
            </button>

          </div>

        </aside>

      </section>

    </main>
  );
}