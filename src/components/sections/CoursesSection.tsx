const courses = [
  {
    title: "Web Development",
    description:
      "Learn how to build modern websites using HTML, CSS, JavaScript and modern frameworks.",
    level: "Beginner",
  },
  {
    title: "Python Programming",
    description:
      "Start programming with Python and build practical applications.",
    level: "Beginner",
  },
  {
    title: "AI Fundamentals",
    description:
      "Understand artificial intelligence, machine learning and practical AI tools.",
    level: "Intermediate",
  },
  {
    title: "Arduino & ESP32 Projects",
    description:
      "Build electronics and IoT projects using microcontrollers and sensors.",
    level: "Intermediate",
  },
];


export default function CoursesSection() {
  return (
    <section className="py-20 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-4xl font-bold text-[#0B1F4D]">
            Featured Courses
          </h2>

          <p className="mt-4 text-gray-600">
            Learn practical skills through structured courses
            designed for real-world application.
          </p>

        </div>


        <div className="mt-12 grid md:grid-cols-2 gap-8">

          {courses.map((course) => (

            <div
              key={course.title}
              className="border rounded-xl p-8 hover:shadow-lg transition"
            >

              <span className="text-sm text-[#D89B19] font-semibold">
                {course.level}
              </span>


              <h3 className="mt-3 text-2xl font-bold text-[#0B1F4D]">
                {course.title}
              </h3>


              <p className="mt-4 text-gray-600">
                {course.description}
              </p>


              <button className="mt-6 text-[#D89B19] font-semibold">
                View Course →
              </button>


            </div>

          ))}

        </div>

      </div>

    </section>
  );
}