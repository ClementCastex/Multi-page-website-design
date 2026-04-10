import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Instagram } from "lucide-react";
import { BambooSeparator, JapaneseCircle, KanjiDecoration } from "./JapaneseDecoration";

export function Artists() {
  const artists = [
    {
      name: "Kenji Tanaka",
      role: "Artiste principal - Tatouage japonais",
      image: "https://images.unsplash.com/photo-1482328177731-274399da39f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      bio: "Spécialisé dans les tatouages japonais traditionnels, Kenji apporte plus de 15 ans d'expérience dans l'art du Irezumi. Sa maîtrise des koi, dragons et motifs floraux crée des pièces intemporelles.",
      specialties: ["Koi", "Dragons", "Irezumi traditionnel"],
      instagram: "@kenji.ink",
    },
    {
      name: "Yuki Nomura",
      role: "Artiste tatoueur - Blackwork",
      image: "https://images.unsplash.com/photo-1775135786145-7073d65228a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      bio: "Yuki excelle dans le blackwork contemporain et les compositions géométriques. Son approche minimaliste et ses ombrages délicats transforment chaque pièce en œuvre d'art moderne.",
      specialties: ["Blackwork", "Géométrique", "Minimaliste"],
      instagram: "@yuki.blackwork",
    },
    {
      name: "Hana Yoshida",
      role: "Perceur professionnel",
      image: "https://images.unsplash.com/photo-1638458957842-d901372fed55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      bio: "Hana est notre experte en piercing avec une certification internationale. Elle privilégie le confort et la sécurité tout en créant des compositions de piercings uniques et harmonieuses.",
      specialties: ["Piercing", "Curation", "Bijoux sur mesure"],
      instagram: "@hana.piercing",
    },
  ];

  return (
    <div className="bg-[#2A2A2A] min-h-screen">
      {/* Header */}
      <section className="py-40 px-6 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute top-20 left-20 w-96 h-96 text-[#D14A4B] hidden lg:block"
        >
          <JapaneseCircle />
        </motion.div>

        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center relative"
          >
            <div className="inline-block mb-4 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
              アーティスト
            </div>
            <h1 className="text-5xl md:text-7xl text-[#EDEDED] mb-6">Nos artistes</h1>
            <BambooSeparator />
            <p className="text-xl text-[#EDEDED]/60 max-w-2xl mx-auto">
              Une équipe passionnée et expérimentée à votre service
            </p>
          </motion.div>
        </div>
      </section>

      {/* Artists */}
      <section className="pb-40 px-6 relative">
        <KanjiDecoration className="absolute right-12 top-20 text-[200px] hidden xl:block">
          匠人
        </KanjiDecoration>

        <div className="max-w-[1400px] mx-auto space-y-40">
          {artists.map((artist, index) => (
            <motion.div
              key={artist.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="aspect-[3/4] relative overflow-hidden">
                  <ImageWithFallback
                    src={artist.image}
                    alt={artist.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className={index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}>
                <div className="space-y-8">
                  <div>
                    <div className="text-xs tracking-[0.2em] text-[#D14A4B]/80 uppercase mb-3">
                      {index === 0 ? "壱" : index === 1 ? "弐" : "参"}
                    </div>
                    <h2 className="text-4xl md:text-5xl text-[#EDEDED] mb-3">
                      {artist.name}
                    </h2>
                    <p className="text-xl text-[#D14A4B]">{artist.role}</p>
                  </div>

                  <p className="text-lg text-[#EDEDED]/70 leading-relaxed">
                    {artist.bio}
                  </p>

                  <div>
                    <h3 className="text-[#EDEDED] mb-3">Spécialités</h3>
                    <div className="flex flex-wrap gap-2">
                      {artist.specialties.map((specialty) => (
                        <span
                          key={specialty}
                          className="px-4 py-2 bg-[#363636]/40 border border-white/5 text-[#EDEDED]/70"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-[#EDEDED]/60">
                    <Instagram size={20} />
                    <span>{artist.instagram}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Join Section */}
      <section className="py-40 px-6 bg-[#2A2A2A] relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] text-[#62A36F]"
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
            <div className="inline-block mb-4 text-sm tracking-[0.3em] text-[#D14A4B]/80 uppercase">
              参加
            </div>
            <h2 className="text-4xl md:text-5xl text-[#EDEDED] mb-8">
              Vous souhaitez rejoindre notre équipe ?
            </h2>
            <BambooSeparator />
            <p className="text-xl text-[#EDEDED]/60 mb-16 max-w-2xl mx-auto">
              Nous recherchons toujours des artistes talentueux et passionnés
            </p>
            <a
              href="mailto:contact@kurokoi.studio"
              className="inline-block px-12 py-4 border border-[#EDEDED]/20 text-[#EDEDED] hover:border-[#D14A4B] hover:text-[#D14A4B] transition-all"
            >
              Nous contacter
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
