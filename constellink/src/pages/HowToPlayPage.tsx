import { Link } from 'react-router-dom';
import { ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { PageTransition } from '@/components/PageTransition';
import { DIFFICULTY_LIST } from '@/data/difficulties';

export function HowToPlayPage() {
  return (
    <PageTransition className="relative z-10 flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-[960px] flex-1 px-5 py-12 sm:px-8 lg:py-16">
        <p className="font-data text-xs tracking-[0.2em] text-[#42E8F5] uppercase">
          Field Guide
        </p>
        <h1 className="text-page-heading mt-3 font-heading font-bold text-[#F4F5FF]">
          How <span className="text-violet-gradient">Constellink</span> Works
        </h1>
        <p className="mt-4 max-w-2xl text-[1.0625rem] text-[#A3AEC9]">
          Constellink is a same-device, pass-and-play game for two people. You answer a
          shared set of personal questions in private, then take turns guessing each
          other’s choices to draw an unseen constellation together.
        </p>

        {/* Sequence */}
        <section className="mt-12 space-y-6 border-t border-[rgba(155,124,255,0.2)] pt-10">
          <h2 className="font-heading text-2xl font-semibold text-[#F4F5FF]">
            The Four Phases
          </h2>
          <div className="nebula-card divide-y divide-[rgba(155,124,255,0.18)] overflow-hidden">
            {[
              {
                step: '01',
                color: '#42E8F5',
                title: 'Configure & Calibrate',
                body: 'Choose your names, astronomical avatars, complexity tier, question theme, and whether to play Mystery Mode or pick a specific constellation.',
              },
              {
                step: '02',
                color: '#FF6EC7',
                title: 'Private Answering',
                body: 'Player 1 answers the question set first, then hands the device across a privacy transition screen so Player 2 can answer the exact same questions. Skipping a question swaps it cleanly for both players.',
              },
              {
                step: '03',
                color: '#9B7CFF',
                title: 'Partner Guessing & Star Linking',
                body: 'Player 1 guesses Player 2’s answers, then hands the device over so Player 2 can guess Player 1’s answers. Every accurate guess illuminates a new connection on the shared constellation.',
              },
              {
                step: '04',
                color: '#FFD166',
                title: 'Bonus Round, Reveal & Archive',
                body: 'If connections still remain after all base guesses, an optional Bonus Round lets you close the gap. Completing the chart reveals the hidden figure and saves it to My Universe.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-5 p-6">
                <span
                  className="font-data text-sm font-semibold"
                  style={{ color: item.color }}
                >
                  {item.step}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-[#F4F5FF]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A3AEC9]">
                    {item.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Difficulties */}
        <section className="mt-12 space-y-5 border-t border-[rgba(155,124,255,0.2)] pt-10">
          <h2 className="font-heading text-2xl font-semibold text-[#F4F5FF]">
            Difficulty Tiers
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {DIFFICULTY_LIST.map((diff) => (
              <div
                key={diff.id}
                className="nebula-card nebula-card-interactive flex flex-col p-5"
              >
                <p className="font-data text-xs text-[#42E8F5] uppercase">
                  {diff.subtitle}
                </p>
                <h3 className="mt-1 font-heading text-lg font-semibold text-[#F4F5FF]">
                  {diff.name}
                </h3>
                <p className="mt-2 text-sm text-[#A3AEC9]">{diff.description}</p>
                <p className="mt-auto border-t border-[rgba(155,124,255,0.18)] pt-3 font-data text-xs text-[#FFD166]">
                  {diff.questionsPerPlayer} questions each · {diff.requiredConnections}{' '}
                  connections
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Privacy note */}
        <section className="nebula-card mt-12 p-6">
          <div className="flex items-start gap-3">
            <ShieldAlert size={18} className="mt-0.5 shrink-0 text-[#FF6EC7]" />
            <div>
              <h2 className="font-heading text-base font-semibold text-[#F4F5FF]">
                About Pass-and-Play Privacy
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A3AEC9]">
                Constellink hides previous player answers from the screen during handoffs
                and guessing phases to support casual pass-and-play privacy. All game
                state is stored unencrypted in your browser’s localStorage so sessions
                survive refreshes without any backend server.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-10">
          <Link to="/play" className="btn-primary">
            <Sparkles size={15} />
            Start Playing
            <ArrowRight size={16} />
          </Link>
        </div>
      </main>

      <Footer />
    </PageTransition>
  );
}
