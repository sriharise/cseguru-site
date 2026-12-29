const ContactBanner: React.FC = () => {
  return (
    <header className="relative isolate overflow-hidden border-b border-slate-800 bg-[radial-gradient(ellipse_at_top,rgba(66,82,125,0.3),transparent_65%)]">
      <div className="mx-auto max-w-4xl px-4 py-10 text-center sm:py-14">
        <p className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-slate-900/80 px-4 py-1.5 text-xs font-semibold text-slate-200">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-amber-400" />
          We&apos;re here to help
        </p>
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
          Let&apos;s talk <span className="text-amber-400">computer science.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
          Questions, feedback, or a topic you&apos;d love to learn? Send a note to the CSE Guru team.
        </p>
      </div>
    </header>
  );
};

export default ContactBanner;