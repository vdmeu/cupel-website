export default function Home() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      {/* Nav */}
      <header className="border-b border-zinc-100 px-6 py-4">
        <div className="mx-auto flex max-w-2xl items-center justify-between">
          <span className="text-base font-semibold tracking-tight">Cupel</span>
          <a
            href="https://github.com/vdmeu/CUPEL"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-500 hover:text-zinc-900"
          >
            GitHub
          </a>
        </div>
      </header>

      {/* Content */}
      <main className="mx-auto max-w-2xl px-6 py-16 space-y-12">

        {/* Title */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-zinc-400 uppercase tracking-widest">Manifesto</p>
          <h1 className="text-3xl font-semibold leading-tight">The Credential–Competence Gap</h1>
        </div>

        {/* Section 1 */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Credentials aren&apos;t keeping up</h2>
          <p className="text-zinc-700 leading-relaxed">
            Credentials used to show what people could do. Now, they often show what machines can produce.
          </p>
          <p className="text-zinc-700 leading-relaxed">
            AI can now pass professional exams that once took humans years to master. A{" "}
            <a
              href="https://www.prnewswire.com/news-releases/goodfin-and-nyu-stern-professor-srikanth-jagabathula-release-landmark-study-showing-ai-models-perform-at-a-level-above-and-beyond-the-cfa-level-iii-exam-standards-302562278.html"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-zinc-900"
            >
              2025 NYU Stern and Goodfin study
            </a>{" "}
            found that leading models scored above 79% on the CFA Level III — the hardest part of that
            certification. Similar results are emerging in medicine, engineering, and law.
          </p>
          <p className="text-zinc-700 leading-relaxed font-medium">
            AI can generate the signal of competence without the substance.
          </p>
          <p className="text-zinc-700 leading-relaxed">
            In response, the market has flooded with more credentials. The U.S. went from{" "}
            <a
              href="https://credentialengine.org/2025/12/09/new-report-finds-1-85-million-credentials-and-opportunities/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-zinc-900"
            >
              334,000 in 2018 to 1.85 million by 2025
            </a>
            . But more isn&apos;t better. HR professionals now struggle to tell which credentials mean
            anything, and{" "}
            <a
              href="https://www.hrdive.com/news/fake-job-candidates-ai/757126/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-zinc-900"
            >
              Gartner forecasts
            </a>{" "}
            that one in four candidate profiles could be entirely AI-fabricated by 2028.
          </p>
          <p className="text-zinc-700 leading-relaxed">
            When everyone optimises for the measure, the measure stops working. That&apos;s Goodhart&apos;s Law
            in action.
          </p>
        </section>

        <hr className="border-zinc-100" />

        {/* Section 2 */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">The missing connection</h2>
          <p className="text-zinc-700 leading-relaxed">
            Five separate systems support professional trust today:
          </p>
          <ul className="space-y-1 text-zinc-700">
            {[
              "Identity and fraud detection",
              "Skills assessment",
              "Digital credentials",
              "Content authenticity tracking",
              "Reputation and peer validation",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-zinc-700 leading-relaxed">
            Each works on its own — but they don&apos;t connect. There&apos;s no shared way to describe,
            compare, or verify proof of real competence across them.
          </p>
          <p className="text-zinc-700 leading-relaxed font-medium">
            We don&apos;t need new systems. We need a common layer that connects the ones we already have,
            making it possible to recognise human expertise in an AI-saturated world.
          </p>
        </section>

        <hr className="border-zinc-100" />

        {/* Section 3 */}
        <section className="space-y-6">
          <h2 className="text-lg font-semibold">Our core beliefs</h2>
          {[
            {
              title: "Competence comes from real work.",
              body: "What people have actually done — their decisions, outputs, and outcomes — reveals more than any credential. Capturing and verifying that record should be the goal.",
            },
            {
              title: "Human judgment needs attribution.",
              body: "As AI produces more professional work, we must be able to tell what was done by humans and by machines. That's not just ethical — it's becoming law, as seen in the EU AI Act's Article 50 provenance rules.",
            },
            {
              title: "AI performance must come with context.",
              body: "AI can perform, but we need transparency about how it performs, who guided it, and who is responsible.",
            },
            {
              title: "Open standards build real trust.",
              body: "Standards like C2PA and W3C Verifiable Credentials succeeded because they're open and cooperative. Competence provenance should follow that path.",
            },
            {
              title: "Interoperability helps everyone.",
              body: "No one can fix this alone. A shared format — instead of a new platform — lets every system contribute and benefit.",
            },
          ].map(({ title, body }) => (
            <div key={title} className="space-y-1">
              <p className="font-medium text-zinc-900">{title}</p>
              <p className="text-zinc-600 leading-relaxed">{body}</p>
            </div>
          ))}
        </section>

        <hr className="border-zinc-100" />

        {/* Section 4 */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold">What Cupel offers</h2>
          <p className="text-zinc-700 leading-relaxed">
            Cupel is an open framework for tracing professional competence. It defines:
          </p>
          <ul className="space-y-2 text-zinc-700">
            {[
              "A common vocabulary for five trust signal types: credential-based, assessment-based, outcome-based, peer-verified, and provenance-tracked.",
              "A lightweight data format (JSON-LD) for expressing and linking these signals.",
              "Guidelines for evaluating how much evidential weight each signal carries.",
              "Mappings to existing standards so platforms can integrate gradually.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-zinc-700 leading-relaxed">
            Cupel works with existing systems, not against them. Any credential issuer, assessment body,
            or HR platform can participate without changing their core infrastructure.
          </p>
          <p className="text-zinc-600 text-sm leading-relaxed">
            The project is open-source (AGPL-3.0) and trademark-protected (UK IPO No. UK00004352899).
            &ldquo;Cupel-conformant&rdquo; means meeting published technical and ethical criteria — just as Linux or
            OpenID use open tech but protected names.
          </p>
        </section>

        <hr className="border-zinc-100" />

        {/* Section 5 */}
        <section className="space-y-6">
          <h2 className="text-lg font-semibold">Who we invite</h2>
          {[
            {
              title: "Implementers",
              body: "Connect your existing credentials or assessments to the Cupel taxonomy. You don't need to adopt everything at once.",
            },
            {
              title: "Standards bodies",
              body: "Work with us on mappings between Cupel and your specifications — W3C, C2PA, Credential Engine, 1EdTech, and others.",
            },
            {
              title: "Researchers",
              body: "Help build the evidence base for what makes a professional signal trustworthy, especially in human–AI collaboration.",
            },
            {
              title: "Practitioners and employers",
              body: "Share your experience of what genuine competence looks like in your field. Your insight is essential.",
            },
          ].map(({ title, body }) => (
            <div key={title} className="space-y-1">
              <p className="font-medium text-zinc-900">{title}</p>
              <p className="text-zinc-600 leading-relaxed">{body}</p>
            </div>
          ))}
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-100 px-6 py-8 mt-8">
        <div className="mx-auto max-w-2xl flex flex-col gap-2 text-sm text-zinc-500">
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <a
              href="https://github.com/vdmeu/CUPEL"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900"
            >
              GitHub
            </a>
            <a
              href="https://doi.org/10.5281/zenodo.18976395"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-900"
            >
              Preprint — DOI 10.5281/zenodo.18976395
            </a>
            <a href="mailto:contact@cupel.foundation" className="hover:text-zinc-900">
              contact@cupel.foundation
            </a>
          </div>
          <p className="text-zinc-400">
            Cupel is open-source under AGPL-3.0. Initiated February 2026.
          </p>
        </div>
      </footer>
    </div>
  );
}
