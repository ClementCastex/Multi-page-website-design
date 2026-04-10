import { Outlet, Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BambooSeparator } from "./JapaneseDecoration";

export function Layout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const leftNavLinks = [
    { path: "/portfolio", label: "Portfolio" },
    { path: "/booking", label: "Rendez-vous" },
  ];
  const rightNavLinks = [
    { path: "/artists", label: "Artistes" },
    { path: "/about", label: "À propos" },
  ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname, location.search]);

  const navLinks = [
    { path: "/", label: "Accueil" },
    { path: "/portfolio", label: "Portfolio" },
    { path: "/artists", label: "Artistes" },
    { path: "/booking", label: "Rendez-vous" },
    { path: "/about", label: "À propos" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#2A2A2A]/80 backdrop-blur-md border-b border-white/5"
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between md:justify-center relative">
          <Link to="/" className="flex items-center gap-3 group md:absolute md:left-1/2 md:-translate-x-1/2">
            <div className="text-2xl md:text-3xl tracking-tight whitespace-nowrap">
              <span className="text-[#EDEDED] group-hover:text-[#EDEDED]/80 transition-colors">Kuro Koi</span>
              <span className="text-[#D14A4B] ml-2 group-hover:text-[#D14A4B]/90 transition-colors">Studio</span>
            </div>
            <div className="text-xs md:text-sm tracking-[0.15em] text-[#EDEDED]/30 ml-2 hidden md:block whitespace-nowrap">
              黒鯉
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center w-full">
            <div className="flex-1 flex items-center justify-end gap-10 lg:gap-12 pr-36 lg:pr-44">
              {leftNavLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative text-[#EDEDED]/70 hover:text-[#EDEDED] transition-colors whitespace-nowrap"
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[#D14A4B]"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              ))}
            </div>
            <div className="flex-1 flex items-center justify-start gap-10 lg:gap-12 pl-36 lg:pl-44">
              {rightNavLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative text-[#EDEDED]/70 hover:text-[#EDEDED] transition-colors whitespace-nowrap"
                >
                  {link.label}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[#D14A4B]"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#EDEDED] p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden bg-[#2A2A2A] border-t border-white/5"
            >
              <div className="px-6 py-6 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-lg ${
                      location.pathname === link.path
                        ? "text-[#D14A4B]"
                        : "text-[#EDEDED]/70"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Main Content */}
      <main className="flex-1 pt-[72px]">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#2A2A2A] border-t border-white/5 py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <BambooSeparator />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-12">
            <div>
              <div className="text-2xl mb-2">
                <span className="text-[#EDEDED]">Kuro Koi</span>
                <span className="text-[#D14A4B] ml-2">Studio</span>
              </div>
              <div className="text-xs tracking-[0.2em] text-[#EDEDED]/40 mb-4">
                黒鯉スタジオ
              </div>
              <p className="text-[#EDEDED]/60">
                L'art de la transformation par l'encre
              </p>
            </div>

            <div>
              <h3 className="text-[#EDEDED] mb-4">Horaires</h3>
              <div className="text-[#EDEDED]/60 space-y-2">
                <p>Lundi - Vendredi: 10h - 19h</p>
                <p>Samedi: 11h - 18h</p>
                <p>Dimanche: Sur rendez-vous</p>
              </div>
            </div>

            <div>
              <h3 className="text-[#EDEDED] mb-4">Contact</h3>
              <div className="text-[#EDEDED]/60 space-y-2">
                <p>contact@kurokoi.studio</p>
                <p>+33 1 23 45 67 89</p>
                <p>Paris, France</p>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/5 text-center text-[#EDEDED]/40">
            © 2026 Kuro Koi Studio. Tous droits réservés.
            <div className="mt-4 flex items-center justify-center gap-6 text-sm">
              <Link
                to="/mentions-legales"
                className="text-[#EDEDED]/60 hover:text-[#EDEDED] transition-colors"
              >
                Mentions légales
              </Link>
              <Link
                to="/politique-confidentialite"
                className="text-[#EDEDED]/60 hover:text-[#EDEDED] transition-colors"
              >
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
