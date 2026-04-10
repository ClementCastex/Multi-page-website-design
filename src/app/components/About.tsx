import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, Shield, Sparkles, Users } from "lucide-react";
import { BambooSeparator, JapaneseCircle, KanjiDecoration } from "./JapaneseDecoration";

export function About() {
  const values = [
    {
      icon: Heart,
      title: "Passion",
      description:
        "Chaque pièce est créée avec dévouement et amour pour l'art du tatouage",
    },
    {
      icon: Shield,
      title: "Sécurité",
      description:
        "Normes d'hygiène strictes et matériel stérilisé pour votre protection",
    },
    {
      icon: Sparkles,
      title: "Excellence",
      description:
        "Des artistes expérimentés qui perfectionnent leur art chaque jour",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "Votre vision au cœur du processus créatif, du concept à la réalisation",
    },
  ];

  return (
    <div className="bg-[#2A2A2A] min-h-screen">
      {/* Hero */}
      <section className="py-40 px-6 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute top-20 right-20 w-64 h-64 text-[#D14A4B] hidden lg:block"
        >
          <JapaneseCircle />
        </motion.div>

        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <div className="inline-block mb-4 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
              私たちについて
            </div>
            <h1 className="text-5xl md:text-7xl text-[#EDEDED] mb-6">À propos</h1>
            <BambooSeparator />
            <p className="text-xl text-[#EDEDED]/60 max-w-2xl mx-auto">
              L'histoire de Kuro Koi Studio
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="pb-40 px-6 relative">
        <KanjiDecoration className="absolute left-8 top-10 text-[200px] hidden xl:block">
          物語
        </KanjiDecoration>

        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-40">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-block mb-4 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
                歴史
              </div>
              <h2 className="text-4xl md:text-5xl text-[#EDEDED] mb-12">
                Notre histoire
              </h2>
              <div className="space-y-8 text-lg text-[#EDEDED]/70 leading-relaxed">
                <p>
                  Fondé en 2015, Kuro Koi Studio est né d'une passion profonde
                  pour l'art japonais du tatouage et du désir de créer un espace
                  où tradition et modernité se rencontrent harmonieusement.
                </p>
                <p>
                  Le nom "Kuro Koi" évoque le koi noir, symbole de transformation
                  et de persévérance dans la culture japonaise. Comme le koi qui
                  remonte la cascade, chaque tatouage représente un voyage
                  personnel de transformation.
                </p>
                <p>
                  Notre studio combine l'atmosphère apaisante d'un jardin zen
                  avec l'excellence technique d'artistes formés aux méthodes
                  traditionnelles japonaises. Chaque détail, du mobilier en bois
                  naturel aux plantes qui ornent l'espace, est pensé pour créer
                  une expérience mémorable.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5]"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1761634731443-43dc1c836550?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Studio interior"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-40"
          >
            <div className="text-center mb-20">
              <div className="inline-block mb-4 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
                価値観
              </div>
              <h2 className="text-4xl md:text-5xl text-[#EDEDED] mb-6">
                Nos valeurs
              </h2>
              <BambooSeparator />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-center group"
                >
                  <div className="mb-8 flex justify-center relative">
                    <div className="w-20 h-20 rounded-full bg-[#D14A4B]/20 flex items-center justify-center group-hover:bg-[#D14A4B]/30 transition-colors">
                      <value.icon className="text-[#D14A4B]" size={32} />
                    </div>
                    <div className="absolute -top-2 -right-2 text-xs text-[#62A36F]/70">
                      {index === 0 ? "壱" : index === 1 ? "弐" : index === 2 ? "参" : "四"}
                    </div>
                  </div>
                  <h3 className="text-2xl text-[#EDEDED] mb-6">{value.title}</h3>
                  <p className="text-[#EDEDED]/60 leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* Location */}
      <section className="py-40 px-6 bg-[#2A2A2A] relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] text-[#D14A4B]"
        >
          <JapaneseCircle />
        </motion.div>

        <div className="max-w-[1400px] mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <div className="inline-block mb-4 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
              場所
            </div>
            <h2 className="text-4xl md:text-5xl text-[#EDEDED] mb-8">
              Venez nous rencontrer
            </h2>
            <BambooSeparator />
            <p className="text-xl text-[#EDEDED]/60 mb-16">
              Kuro Koi Studio<br />
              Paris, France
            </p>
            <div className="space-y-6 text-lg text-[#EDEDED]/70">
              <p>Lundi - Vendredi: 10h - 19h</p>
              <p>Samedi: 11h - 18h</p>
              <p>Dimanche: Sur rendez-vous uniquement</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
