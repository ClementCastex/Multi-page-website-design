import { motion } from "motion/react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { X } from "lucide-react";
import { BambooSeparator, JapaneseCircle } from "./JapaneseDecoration";

export function Portfolio() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const portfolioItems = [
    {
      image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      title: "Japanese Back Piece",
      category: "Koi",
    },
    {
      image: "https://images.unsplash.com/photo-1775135461973-363868f53771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      title: "Hand Tattoo",
      category: "Blackwork",
    },
    {
      image: "https://images.unsplash.com/photo-1713118774840-6f958b15f3ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      title: "Koi Painting Study",
      category: "Koi",
    },
    {
      image: "https://images.unsplash.com/photo-1635510236894-0c255ab893dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      title: "Floral Sleeve",
      category: "Japanese",
    },
    {
      image: "https://images.unsplash.com/photo-1638458957842-d901372fed55?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      title: "Arm Session",
      category: "Blackwork",
    },
    {
      image: "https://images.unsplash.com/photo-1701964621522-9b660d6ebcbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      title: "Koi Ink Art",
      category: "Koi",
    },
    {
      image: "https://images.unsplash.com/photo-1579305626036-d173361705f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      title: "Dragon Detail",
      category: "Japanese",
    },
    {
      image: "https://images.unsplash.com/photo-1715711201365-eecc5c7f8310?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      title: "Carp Artwork",
      category: "Koi",
    },
    {
      image: "https://images.unsplash.com/photo-1761276297550-27567ed50a1e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
      title: "Tattoo Process",
      category: "Blackwork",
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
          className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 text-[#D14A4B] hidden lg:block"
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
              作品集
            </div>
            <h1 className="text-5xl md:text-7xl text-[#EDEDED] mb-6">Portfolio</h1>
            <BambooSeparator />
            <p className="text-xl text-[#EDEDED]/60 max-w-2xl mx-auto">
              Une sélection de nos créations récentes
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-40 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="break-inside-avoid cursor-pointer group relative overflow-hidden"
                onClick={() => setSelectedImage(item.image)}
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2A2A2A] via-[#2A2A2A]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl text-[#EDEDED] mb-1">{item.title}</h3>
                    <p className="text-sm text-[#D14A4B]">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#2A2A2A]/95 flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 text-[#EDEDED] hover:text-[#D14A4B] transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-5xl flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageWithFallback
              src={selectedImage}
              alt="Portfolio detail"
              className="max-w-full max-h-[90vh] w-auto h-auto object-contain"
            />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
