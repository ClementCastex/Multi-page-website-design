import { motion } from "motion/react";
import { Link } from "react-router";
import { BambooSeparator } from "./JapaneseDecoration";

type LegalPlaceholderProps = {
  title: string;
};

export function LegalPlaceholder({ title }: LegalPlaceholderProps) {
  return (
    <div className="bg-[#2A2A2A] min-h-screen">
      <section className="py-40 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl md:text-6xl text-[#EDEDED] mb-6">{title}</h1>
            <BambooSeparator />
            <p className="mt-10 text-xl text-[#EDEDED]/70">
              Mise en place lors de la mise en ligne du site.
            </p>
            <Link
              to="/"
              className="inline-block mt-10 text-[#D14A4B] hover:text-[#EDEDED] transition-colors"
            >
              Retour a l'accueil
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
