import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router";
import { useRef } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { JapaneseCircle, WavePattern, KanjiDecoration, BambooSeparator } from "./JapaneseDecoration";

export function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const services = [
    {
      title: "Tatouage",
      description: "Créations personnalisées et styles japonais",
      path: "/booking?service=tatouage",
    },
    {
      title: "Piercing",
      description: "Piercings professionnels dans un environnement stérile",
      path: "/booking?service=piercing",
    },
    {
      title: "Design sur mesure",
      description: "Collaboration étroite pour votre vision unique",
      path: "/booking?service=design-sur-mesure",
    },
  ];

  const styles = [
    {
      title: "Koi & Japonais",
      image: "https://images.unsplash.com/photo-1713118774840-6f958b15f3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      title: "Blackwork",
      image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
    {
      title: "Encre traditionnelle",
      image: "https://images.unsplash.com/photo-1701964621522-9b660d6ebcbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    },
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1775135461973-363868f53771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1635510236894-0c255ab893dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1638458957842-d901372fed55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1579305626036-d173361705f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  ];

  return (
    <div className="bg-[#2A2A2A]">
      {/* Hero Section */}
      <div ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#2A2A2A]/40 to-[#2A2A2A] z-10" />
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1761276297550-27567ed50a1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Kuro Koi Studio"
            className="w-full h-full object-cover"
          />
        </motion.div>

        <div className="relative z-20 h-full flex items-center justify-center px-6">
          {/* Japanese Characters Background */}
          <KanjiDecoration className="absolute left-8 top-1/4 text-9xl hidden lg:block">
            黒鯉
          </KanjiDecoration>
          <KanjiDecoration className="absolute right-8 bottom-1/4 text-9xl hidden lg:block">
            刺青
          </KanjiDecoration>

          <div className="text-center max-w-4xl relative">
            {/* Decorative Circle */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-32 left-1/2 -translate-x-1/2 w-64 h-64 text-[#D14A4B]"
            >
              <JapaneseCircle />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="text-sm tracking-[0.3em] text-[#EDEDED]/40 mb-4 uppercase">
                黒鯉スタジオ
              </div>
              <h1 className="text-6xl md:text-8xl mb-6 tracking-tight">
                <span className="text-[#EDEDED]">Kuro Koi</span>
                <br />
                <span className="text-[#D14A4B]">Studio</span>
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl md:text-2xl text-[#F5F5F5]/80 mb-12"
            >
              L'art de la transformation par l'encre
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/booking"
                className="inline-block px-12 py-4 bg-[#D14A4B] text-[#EDEDED] hover:bg-[#D14A4B]/95 transition-all"
              >
                Prendre rendez-vous
              </Link>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Wave Divider */}
      <div className="relative text-[#62A36F]">
        <WavePattern className="w-full h-16" />
      </div>

      {/* Services Section */}
      <section className="py-40 px-6 relative">
        {/* Background Kanji */}
        <KanjiDecoration className="absolute right-12 top-20 text-[200px] hidden xl:block">
          芸術
        </KanjiDecoration>

        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-24"
          >
            <div className="inline-block mb-4 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
              サービス
            </div>
            <h2 className="text-4xl md:text-6xl text-[#EDEDED] mb-4">Services</h2>
            <BambooSeparator />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative"
              >
                {/* Decorative corner */}
                <div className="absolute -top-3 -left-3 w-8 h-8 border-t border-l border-[#62A36F]/70 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b border-r border-[#62A36F]/70 opacity-0 group-hover:opacity-100 transition-opacity" />

                <Link
                  to={service.path}
                  className="block p-10 bg-[#363636]/40 border border-white/5 hover:border-[#D14A4B]/45 transition-all min-h-[280px] h-full flex flex-col"
                  aria-label={`Découvrir le service ${service.title}`}
                >
                  <div className="text-4xl mb-6 text-[#D14A4B]/50">
                    {index === 0 ? "壱" : index === 1 ? "弐" : "参"}
                  </div>
                  <h3 className="text-2xl text-[#EDEDED] mb-6">{service.title}</h3>
                  <p className="text-[#EDEDED]/60 leading-relaxed">{service.description}</p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Styles Section */}
      <section className="py-40 px-6 bg-[#2A2A2A] relative overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]">
            <JapaneseCircle className="w-full h-full text-[#EDEDED]" />
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-24"
          >
            <div className="inline-block mb-4 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
              スタイル
            </div>
            <h2 className="text-4xl md:text-6xl text-[#EDEDED] mb-4">
              Styles signature
            </h2>
            <BambooSeparator />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {styles.map((style, index) => (
              <motion.div
                key={style.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden aspect-[3/4]"
              >
                <ImageWithFallback
                  src={style.image}
                  alt={style.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A2A2A] via-[#2A2A2A]/60 to-transparent opacity-80 group-hover:opacity-70 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl text-[#EDEDED]">{style.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-40 px-6 relative">
        <KanjiDecoration className="absolute left-12 top-20 text-[200px] hidden xl:block">
          作品
        </KanjiDecoration>

        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-24"
          >
            <div className="inline-block mb-4 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
              ポートフォリオ
            </div>
            <h2 className="text-4xl md:text-6xl text-[#EDEDED] mb-6">Portfolio</h2>
            <BambooSeparator />
            <p className="text-xl text-[#EDEDED]/60">
              Découvrez nos créations récentes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {gallery.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative aspect-square overflow-hidden"
              >
                <ImageWithFallback
                  src={image}
                  alt={`Tattoo ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <Link
              to="/portfolio"
              className="inline-block px-12 py-4 border border-[#EDEDED]/20 text-[#EDEDED] hover:border-[#D14A4B] hover:text-[#D14A4B] transition-all"
            >
              Voir le portfolio complet
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-40 px-6 bg-[#2A2A2A] relative">
        <div className="absolute top-0 left-0 right-0 text-[#62A36F]">
          <WavePattern className="w-full h-16" />
        </div>

        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="inline-block mb-4 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
                哲学
              </div>
              <h2 className="text-4xl md:text-6xl text-[#EDEDED] mb-12">
                Notre philosophie
              </h2>
              <p className="text-lg text-[#EDEDED]/70 mb-6">
                Kuro Koi Studio est né de la passion pour l'art japonais du tatouage
                et du désir de créer un espace où tradition et modernité se rencontrent.
              </p>
              <p className="text-lg text-[#EDEDED]/70 mb-6">
                Chaque pièce est une collaboration intime, une transformation
                permanente qui raconte votre histoire à travers l'encre.
              </p>
              <Link
                to="/about"
                className="inline-block text-[#D14A4B] hover:text-[#EDEDED] transition-colors"
              >
                En savoir plus →
              </Link>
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
                alt="Studio atmosphere"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 px-6 relative">
        {/* Decorative circles */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute top-20 left-20 w-96 h-96 text-[#D14A4B] hidden lg:block"
        >
          <JapaneseCircle />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="absolute bottom-20 right-20 w-96 h-96 text-[#62A36F] hidden lg:block"
        >
          <JapaneseCircle />
        </motion.div>

        <div className="max-w-[1400px] mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-block mb-6 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
              始まり
            </div>
            <h2 className="text-4xl md:text-6xl text-[#EDEDED] mb-8">
              Prêt à commencer votre transformation ?
            </h2>
            <BambooSeparator />
            <p className="text-xl text-[#EDEDED]/60 mb-16 max-w-2xl mx-auto">
              Réservez une consultation pour discuter de votre projet
            </p>
            <Link
              to="/booking"
              className="inline-block px-12 py-4 bg-[#D14A4B] text-[#EDEDED] hover:bg-[#D14A4B]/95 transition-all relative group overflow-hidden"
            >
              <span className="relative z-10">Prendre rendez-vous</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#D14A4B] to-[#62A36F] opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
