import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Award, MapPin, Phone, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { useSchoolInfo } from "../hooks/useQueries";

const FEATURE_ICONS: Record<string, string> = {
  "Trained Teachers": "👩‍🏫",
  "CCTV Surveillance": "📹",
  "Mind Set Curriculum": "🧠",
  "Science Lab": "🔬",
  "Computer Lab": "💻",
  "Weekly Parents Meeting": "🤝",
  "Smart Class": "📱",
  "Sports, Music & Dance": "🎭",
};

export default function AboutScreen() {
  const { data: info, isLoading } = useSchoolInfo();

  const displayInfo = info || {
    name: "Modern Perfect Public School",
    address: "सालापुर खेड़ा, गली नं. 03, बिजवासन, नई दिल्ली-110061",
    contactNumbers: ["9355748943", "9355459431", "9355649943"],
    features: [
      "Trained Teachers",
      "CCTV Surveillance",
      "Mind Set Curriculum",
      "Science Lab",
      "Computer Lab",
      "Weekly Parents Meeting",
      "Smart Class",
      "Sports, Music & Dance",
    ],
  };

  return (
    <div className="pb-24 animate-fade-in">
      {/* Header */}
      <div className="bg-primary px-4 pt-10 pb-8 relative overflow-hidden text-center">
        <div
          className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
          style={{
            background: "oklch(0.75 0.15 85)",
            transform: "translate(30%, -30%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10"
          style={{
            background: "oklch(0.75 0.15 85)",
            transform: "translate(-30%, 30%)",
          }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10"
        >
          <img
            src="/assets/generated/mpps-logo-transparent.dim_200x200.png"
            alt="MPPS Logo"
            className="w-24 h-24 rounded-full border-4 object-cover mx-auto mb-3"
            style={{ borderColor: "oklch(0.75 0.15 85)" }}
          />
          <h1 className="font-display text-2xl font-bold text-primary-foreground leading-tight">
            Modern Perfect Public School
          </h1>
          <p className="text-sm opacity-80 text-primary-foreground mt-1">
            मान्यता प्राप्त | इंग्लिश मीडियम
          </p>
          <div className="flex justify-center gap-2 mt-2">
            <Badge
              style={{
                background: "oklch(0.75 0.15 85)",
                color: "oklch(0.18 0.05 265)",
              }}
            >
              CBSE
            </Badge>
            <Badge
              style={{
                background: "oklch(0.75 0.15 85)",
                color: "oklch(0.18 0.05 265)",
              }}
            >
              HBSE
            </Badge>
          </div>
        </motion.div>
      </div>

      <div className="px-4 mt-6 space-y-5">
        {/* Admission Enquiry Button */}
        <motion.a
          href="tel:9355748943"
          data-ocid="admission.primary_button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-center gap-3 w-full rounded-2xl py-4 px-5 shadow-card font-display font-bold text-base"
          style={{
            background: "oklch(0.75 0.15 85)",
            color: "oklch(0.18 0.05 265)",
          }}
        >
          <span className="text-xl">🎓</span>
          Admission Enquiry – Call Now!
          <Phone className="w-4 h-4" />
        </motion.a>

        {/* Management */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-2xl border bg-card shadow-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Users
              className="w-4 h-4"
              style={{ color: "oklch(0.75 0.15 85)" }}
            />
            <h2
              className="font-display font-bold text-base"
              style={{ color: "oklch(0.28 0.12 265)" }}
            >
              Management
            </h2>
          </div>
          <div
            className="flex items-center gap-4 p-3 rounded-xl"
            style={{ background: "oklch(0.94 0.02 265)" }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
              style={{ background: "oklch(0.75 0.15 85)" }}
            >
              👨‍💼
            </div>
            <div>
              <p
                className="font-display font-bold text-sm"
                style={{ color: "oklch(0.18 0.05 265)" }}
              >
                Anish Singh
              </p>
              <p
                className="text-xs mt-0.5 font-medium"
                style={{ color: "oklch(0.40 0.08 265)" }}
              >
                Chairperson
              </p>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl border bg-card shadow-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Star
              className="w-4 h-4"
              style={{ color: "oklch(0.75 0.15 85)" }}
            />
            <h2
              className="font-display font-bold text-base"
              style={{ color: "oklch(0.28 0.12 265)" }}
            >
              Our Facilities
            </h2>
          </div>
          {isLoading ? (
            <div className="grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton key={i} className="h-12 rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {displayInfo.features.map((feature, idx) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center gap-2 p-3 rounded-xl"
                  style={{ background: "oklch(0.94 0.02 265)" }}
                >
                  <span className="text-lg">
                    {FEATURE_ICONS[feature] || "✅"}
                  </span>
                  <span
                    className="text-xs font-medium"
                    style={{ color: "oklch(0.25 0.08 265)" }}
                  >
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Address */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl border bg-card shadow-card p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <MapPin
              className="w-4 h-4"
              style={{ color: "oklch(0.75 0.15 85)" }}
            />
            <h2
              className="font-display font-bold text-base"
              style={{ color: "oklch(0.28 0.12 265)" }}
            >
              Address
            </h2>
          </div>
          <p className="text-sm text-foreground leading-relaxed">
            {displayInfo.address}
          </p>
          <p className="text-xs mt-2 text-muted-foreground">
            Salapur Khera, Gali No. 03, Bijwasan, New Delhi - 110061
          </p>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border bg-card shadow-card p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Phone
              className="w-4 h-4"
              style={{ color: "oklch(0.75 0.15 85)" }}
            />
            <h2
              className="font-display font-bold text-base"
              style={{ color: "oklch(0.28 0.12 265)" }}
            >
              Contact Us
            </h2>
          </div>
          <div className="space-y-3">
            {displayInfo.contactNumbers.map((num, idx) => (
              <a
                key={num}
                href={`tel:${num}`}
                data-ocid={`contact.button.${idx + 1}`}
                className="flex items-center justify-between p-3 rounded-xl border transition-all hover:shadow-card"
                style={{
                  borderColor: "oklch(0.75 0.15 85)",
                  background: "oklch(0.96 0.03 85)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: "oklch(0.75 0.15 85)" }}
                  >
                    <Phone
                      className="w-4 h-4"
                      style={{ color: "oklch(0.18 0.05 265)" }}
                    />
                  </div>
                  <span
                    className="font-display font-semibold text-sm"
                    style={{ color: "oklch(0.18 0.05 265)" }}
                  >
                    {num}
                  </span>
                </div>
                <span
                  className="text-xs font-medium px-2 py-1 rounded-lg"
                  style={{ background: "oklch(0.28 0.12 265)", color: "white" }}
                >
                  Call
                </span>
              </a>
            ))}
          </div>
        </motion.div>

        {/* Award */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl p-5 text-center"
          style={{ background: "oklch(0.28 0.12 265)" }}
        >
          <Award
            className="w-8 h-8 mx-auto mb-2"
            style={{ color: "oklch(0.75 0.15 85)" }}
          />
          <p className="font-display font-bold text-primary-foreground">
            Quality Education Since Establishment
          </p>
          <p className="text-xs mt-1 opacity-70 text-primary-foreground">
            Nurturing minds, building futures
          </p>
        </motion.div>
      </div>
    </div>
  );
}
