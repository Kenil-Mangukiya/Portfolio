import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen scroll-mt-[72px] items-center overflow-hidden bg-[#0A0E1A] pb-12 pt-[72px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            'linear-gradient(rgba(31, 41, 55, 0.62) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 41, 55, 0.62) 1px, transparent 1px)',
          backgroundSize: '76px 76px',
          maskImage: 'radial-gradient(ellipse at center, black 18%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 18%, transparent 82%)',
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[43%] -z-10 h-[24rem] w-[min(48rem,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22D3EE]/[0.12] blur-[120px] sm:h-[30rem]"
      />

      <div className="mx-auto w-full max-w-[1450px] translate-y-6 px-4 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-6xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: 'easeOut' }}
            className="mx-auto max-w-6xl text-balance text-[clamp(2.5rem,5vw,5rem)] font-bold leading-[1.02] tracking-[-0.025em] text-[#F1F5F9]"
          >
            <span className="block">Turn Ad Clicks Into</span>
            <span className="mt-1 block bg-gradient-to-r from-[#22D3EE] to-[#38BDF8] bg-clip-text pb-[0.1em] font-extrabold text-transparent">
              Booked Calls, On Autopilot.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: 'easeOut' }}
            className="mx-auto mt-8 max-w-2xl text-balance text-xl leading-[1.5] text-[#94A3B8]"
          >
            I build the system behind your growth: Meta ads that bring in leads, funnels and a GoHighLevel CRM that capture them, and AI follow-up that responds in seconds, so no lead goes cold.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: 'easeOut' }}
            className="mt-14 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center"
          >
            <motion.a
              href="#booking"
              whileHover={{ y: -2, backgroundColor: '#06B6D4' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#22D3EE] px-7 py-3 text-base font-semibold text-[#04111A] shadow-[0_8px_30px_rgba(34,211,238,0.25)] transition-colors"
            >
              Book a Free Strategy Call
              <ArrowRight size={18} aria-hidden="true" />
            </motion.a>

            <motion.a
              href="#projects"
              whileHover={{ y: -2, borderColor: '#22D3EE', color: '#22D3EE' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-[#1F2937] bg-[#0A0E1A]/70 px-7 py-3 text-base font-medium text-[#F1F5F9] transition-colors"
            >
              Explore Selected Work
              <ArrowDown size={17} aria-hidden="true" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
