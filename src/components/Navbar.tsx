import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  const navItems = [
    { name: 'About', href: '#expertise' },
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#projects' },
    { name: 'Process', href: '#expertise' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#1F2937] bg-[#0A0E1A]/95 backdrop-blur-xl">
      <div className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-[72px] items-center justify-between">
          <motion.a
            href="#home"
            aria-label="Go to home"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="flex items-center gap-3 text-[15px] font-bold uppercase tracking-[0.01em] text-[#F1F5F9]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1F2937] bg-[#111827] text-[#22D3EE]">
              <span className="text-xs font-extrabold tracking-[-0.04em]">KM</span>
            </span>
            <span>Kenil Mangukiya</span>
          </motion.a>

          <div className="hidden items-center gap-9 md:flex">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ y: -2 }}
                className="group relative py-2 text-[15px] font-medium text-[#94A3B8] transition-colors duration-300 hover:text-[#F1F5F9]"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#22D3EE] transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </motion.a>
            ))}
          </div>

          <motion.a
            href="#contact"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            whileHover={{ y: -2, backgroundColor: '#06B6D4' }}
            whileTap={{ scale: 0.97 }}
            className="hidden items-center gap-2 rounded-full border border-[#22D3EE] bg-[#22D3EE] px-5 py-3 text-sm font-semibold text-[#04111A] transition-colors duration-300 md:flex"
          >
            Book a Call
            <span aria-hidden="true" className="text-lg leading-none">→</span>
          </motion.a>

          <button
            type="button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg border border-[#1F2937] bg-[#111827] p-2.5 text-[#F1F5F9] md:hidden"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.25 }}
          className="border-t border-[#1F2937] bg-[#0A0E1A] md:hidden"
        >
          <div className="mx-auto max-w-[1450px] space-y-1 px-4 py-4 sm:px-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm font-medium text-[#94A3B8] transition-colors hover:bg-[#111827] hover:text-[#22D3EE]"
              >
                {item.name}
              </a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              whileHover={{ backgroundColor: '#06B6D4' }}
              whileTap={{ scale: 0.98 }}
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#22D3EE] px-4 py-3 text-sm font-semibold text-[#04111A]"
            >
              Book a Call
              <span aria-hidden="true">→</span>
            </motion.a>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
