import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Calendar, Clock, Mail, Phone, User } from "lucide-react";
import { BambooSeparator, JapaneseCircle } from "./JapaneseDecoration";

export function Booking() {
  const [searchParams] = useSearchParams();
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    artist: "",
    date: "",
    time: "",
    description: "",
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    if (!serviceParam) return;

    const serviceMap: Record<string, string> = {
      tatouage: "tattoo",
      tattoo: "tattoo",
      piercing: "piercing",
      "design-sur-mesure": "consultation",
      consultation: "consultation",
    };

    const mappedService = serviceMap[serviceParam.toLowerCase()];
    if (!mappedService) return;

    setFormData((prev) => ({
      ...prev,
      service: mappedService,
    }));
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-[#2A2A2A] min-h-screen">
      {/* Header */}
      <section className="py-40 px-6 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute top-20 right-20 w-96 h-96 text-[#62A36F] hidden lg:block"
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
              予約
            </div>
            <h1 className="text-5xl md:text-7xl text-[#EDEDED] mb-6">
              Prendre rendez-vous
            </h1>
            <BambooSeparator />
            <p className="text-xl text-[#EDEDED]/60 max-w-2xl mx-auto">
              Commencez votre transformation. Remplissez le formulaire ci-dessous
              et nous vous contacterons dans les 24 heures.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="pb-40 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleSubmit}
            className="space-y-10"
          >
            {/* Personal Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#EDEDED] mb-2">
                  <User className="inline mr-2" size={18} />
                  Nom complet
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#363636] border border-white/10 text-[#EDEDED] focus:border-[#D14A4B] focus:outline-none transition-colors"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label className="block text-[#EDEDED] mb-2">
                  <Mail className="inline mr-2" size={18} />
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#363636] border border-white/10 text-[#EDEDED] focus:border-[#D14A4B] focus:outline-none transition-colors"
                  placeholder="votre@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#EDEDED] mb-2">
                <Phone className="inline mr-2" size={18} />
                Téléphone
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-[#363636] border border-white/10 text-[#EDEDED] focus:border-[#D14A4B] focus:outline-none transition-colors"
                placeholder="+33 6 12 34 56 78"
              />
            </div>

            {/* Service Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#EDEDED] mb-2">Service</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#363636] border border-white/10 text-[#EDEDED] focus:border-[#D14A4B] focus:outline-none transition-colors"
                >
                  <option value="">Sélectionnez un service</option>
                  <option value="tattoo">Tatouage</option>
                  <option value="piercing">Piercing</option>
                  <option value="consultation">Consultation</option>
                </select>
              </div>

              <div>
                <label className="block text-[#EDEDED] mb-2">
                  Artiste préféré (optionnel)
                </label>
                <select
                  name="artist"
                  value={formData.artist}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#363636] border border-white/10 text-[#EDEDED] focus:border-[#D14A4B] focus:outline-none transition-colors"
                >
                  <option value="">Pas de préférence</option>
                  <option value="kenji">Kenji Tanaka</option>
                  <option value="yuki">Yuki Nomura</option>
                  <option value="hana">Hana Yoshida</option>
                </select>
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#EDEDED] mb-2">
                  <Calendar className="inline mr-2" size={18} />
                  Date souhaitée
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#363636] border border-white/10 text-[#EDEDED] focus:border-[#D14A4B] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[#EDEDED] mb-2">
                  <Clock className="inline mr-2" size={18} />
                  Heure souhaitée
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#363636] border border-white/10 text-[#EDEDED] focus:border-[#D14A4B] focus:outline-none transition-colors"
                >
                  <option value="">Sélectionnez une heure</option>
                  <option value="10:00">10:00</option>
                  <option value="11:00">11:00</option>
                  <option value="12:00">12:00</option>
                  <option value="14:00">14:00</option>
                  <option value="15:00">15:00</option>
                  <option value="16:00">16:00</option>
                  <option value="17:00">17:00</option>
                  <option value="18:00">18:00</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-[#EDEDED] mb-2">
                Description de votre projet
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={6}
                className="w-full px-4 py-3 bg-[#363636] border border-white/10 text-[#EDEDED] focus:border-[#D14A4B] focus:outline-none transition-colors resize-none"
                placeholder="Décrivez votre idée, le style souhaité, l'emplacement, la taille approximative..."
              />
            </div>

            {/* RGPD Consent */}
            <div className="bg-[#363636]/30 border border-white/10 p-4">
              <label className="flex items-start gap-3 text-[#EDEDED]/80">
                <input
                  type="checkbox"
                  name="rgpdConsent"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  required
                  className="mt-1 h-4 w-4 accent-[#D14A4B]"
                />
                <span className="text-sm leading-relaxed">
                  J'accepte que mes données soient utilisées pour traiter ma demande de
                  rendez-vous, conformément à la{" "}
                  <Link
                    to="/politique-confidentialite"
                    className="text-[#D14A4B] hover:text-[#EDEDED] underline underline-offset-2 transition-colors"
                  >
                    Politique de confidentialité
                  </Link>{" "}
                  et aux{" "}
                  <Link
                    to="/mentions-legales"
                    className="text-[#D14A4B] hover:text-[#EDEDED] underline underline-offset-2 transition-colors"
                  >
                    Mentions légales
                  </Link>
                  .
                </span>
              </label>
            </div>

            {/* Submit */}
            <div className="text-center">
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={!consentAccepted}
                className="px-12 py-4 bg-[#D14A4B] text-[#EDEDED] hover:bg-[#D14A4B]/95 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {submitted ? "Demande envoyée !" : "Envoyer la demande"}
              </motion.button>
            </div>

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-[#62A36F]"
              >
                Merci ! Nous vous contacterons bientôt.
              </motion.div>
            )}
          </motion.form>

          {/* Info Box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-16 p-8 bg-[#363636]/40 border border-white/5"
          >
            <h3 className="text-2xl text-[#EDEDED] mb-4">
              Informations importantes
            </h3>
            <ul className="space-y-3 text-[#EDEDED]/70">
              <li>• Un acompte de 30% est requis pour confirmer votre rendez-vous</li>
              <li>• Apportez une pièce d'identité valide le jour du rendez-vous</li>
              <li>• Vous devez avoir au moins 18 ans pour un tatouage</li>
              <li>• Les consultations sont gratuites et sans engagement</li>
              <li>• Annulation possible jusqu'à 48h avant le rendez-vous</li>
            </ul>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
