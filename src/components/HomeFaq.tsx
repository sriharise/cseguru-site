import Link from "next/link";

const questions = [
  {
    question: "Are CSE Guru lessons and playlists free?",
    answer:
      "Yes. The lessons and playlists featured on this site are available to watch free on the CSE Guru YouTube channel. Browse the full playlists for in-depth lessons or visit Shorts for quick revision.",
  },
  {
    question: "Which GATE CSE subjects and computer science topics are covered?",
    answer:
      "Featured topics include data structures and algorithms, C programming, operating systems, compiler design, and GATE CSE and NET CSE previous-year questions. Playlist availability changes as new lessons are added.",
  },
  {
    question: "How can I find a lesson on a specific topic?",
    answer:
      "Search the course playlists by topic or browse them by category. The playlists include complete lecture series as well as focused explanations for individual concepts.",
  },
];

export default function HomeFaq() {
  return (
    <section
      aria-labelledby="home-faq-title"
      className="mx-auto max-w-6xl px-4 pt-10 sm:pt-12"
    >
      <div className="mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">
          Helpful answers
        </p>
        <h2 id="home-faq-title" className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          Computer Science Learning FAQs
        </h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {questions.map(({ question, answer }) => (
          <article
            key={question}
            className="rounded-xl border border-slate-800 bg-slate-900/70 p-5"
          >
            <h3 className="text-base font-bold leading-6 text-white">{question}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{answer}</p>
          </article>
        ))}
      </div>
      <p className="mt-4 text-sm text-slate-400">
        <Link
          href="/trainings"
          className="font-semibold text-sky-300 underline decoration-sky-300/40 underline-offset-4 hover:text-sky-200"
        >
          Explore CSE Guru computer science playlists
        </Link>{" "}
        to see the lessons currently available.
      </p>
    </section>
  );
}
