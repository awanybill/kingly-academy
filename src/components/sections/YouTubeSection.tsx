import Link from "next/link";

export default function YouTubeSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-20">

      <div className="max-w-5xl mx-auto px-6 text-center">


        <div className="text-5xl">
          🎥
        </div>


        <h2 className="mt-6 text-4xl font-bold text-[#0B1F4D]">

          Learn Through YouTube

        </h2>


        <p className="mt-5 max-w-2xl mx-auto text-slate-600">

          Follow Kingly Academy for practical technology tutorials,
          project demonstrations, programming lessons, AI,
          electronics, and creative technology.

        </p>


        <Link
          href="https://www.youtube.com/@KinglyAcademy"
          target="_blank"
          className="
          inline-block
          mt-8
          bg-[#D89B19]
          text-[#0B1F4D]
          px-8
          py-3
          rounded-lg
          font-bold
          hover:opacity-90
          transition
          "
        >

          Subscribe on YouTube

        </Link>


      </div>

    </section>
  );
}
