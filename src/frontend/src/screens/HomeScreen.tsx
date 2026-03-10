import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Bell, ChevronRight, Megaphone, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useAnnouncements } from "../hooks/useQueries";

interface HomeScreenProps {
  onSelectClass: (classNum: number) => void;
  onNavigate: (screen: string) => void;
}

const FALLBACK_ANNOUNCEMENTS = [
  {
    title: "Annual Sports Day – 15 March 2026",
    content:
      "All students are requested to participate in the Annual Sports Day event. Parents are cordially invited.",
    timestamp: BigInt(Date.now()),
  },
  {
    title: "Parent-Teacher Meeting",
    content:
      "Weekly parent-teacher meeting scheduled every Saturday 10 AM–12 PM. Please attend for your ward's progress.",
    timestamp: BigInt(Date.now() - 86400000),
  },
  {
    title: "Smart Class Initiative Launched",
    content:
      "MPPS has launched smart class facilities for all students from Class 1 to Class 8.",
    timestamp: BigInt(Date.now() - 172800000),
  },
];

export default function HomeScreen({
  onSelectClass,
  onNavigate,
}: HomeScreenProps) {
  const { data: announcements, isLoading } = useAnnouncements();
  const [activeAnnouncement, setActiveAnnouncement] = useState(0);

  const displayAnnouncements =
    announcements && announcements.length > 0
      ? announcements
      : FALLBACK_ANNOUNCEMENTS;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveAnnouncement((prev) => (prev + 1) % displayAnnouncements.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [displayAnnouncements.length]);

  const classes = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="pb-24 animate-fade-in">
      {/* Hero Header */}
      <div className="bg-primary text-primary-foreground px-4 pt-10 pb-6 relative overflow-hidden">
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
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 relative z-10"
        >
          <img
            src="/assets/generated/mpps-logo-transparent.dim_200x200.png"
            alt="MPPS Logo"
            className="w-16 h-16 rounded-full border-2 object-cover"
            style={{ borderColor: "oklch(0.75 0.15 85)" }}
          />
          <div>
            <h1 className="font-display text-xl font-bold leading-tight">
              Modern Perfect Public School
            </h1>
            <p className="text-sm opacity-80 font-body">
              मान्यता प्राप्त | इंग्लिश मीडियम
            </p>
            <div className="flex gap-2 mt-1">
              <Badge
                className="text-xs"
                style={{
                  background: "oklch(0.75 0.15 85)",
                  color: "oklch(0.18 0.05 265)",
                }}
              >
                CBSE
              </Badge>
              <Badge
                className="text-xs"
                style={{
                  background: "oklch(0.75 0.15 85)",
                  color: "oklch(0.18 0.05 265)",
                }}
              >
                HBSE
              </Badge>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Announcements */}
      <div className="px-4 -mt-2">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-xl overflow-hidden shadow-card"
          style={{ background: "oklch(0.28 0.12 265)" }}
        >
          <div className="flex items-center gap-2 px-4 pt-3 pb-2">
            <Megaphone
              className="w-4 h-4"
              style={{ color: "oklch(0.75 0.15 85)" }}
            />
            <span
              className="text-xs font-semibold uppercase tracking-wide"
              style={{ color: "oklch(0.75 0.15 85)" }}
            >
              Notices & Announcements
            </span>
          </div>
          {isLoading ? (
            <div className="px-4 pb-4">
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-3 w-full" />
            </div>
          ) : (
            <div className="px-4 pb-4 min-h-[64px]">
              <motion.div
                key={activeAnnouncement}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-sm font-semibold text-white">
                  {displayAnnouncements[activeAnnouncement]?.title}
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "oklch(0.85 0.02 265)" }}
                >
                  {displayAnnouncements[activeAnnouncement]?.content}
                </p>
              </motion.div>
              <div className="flex gap-1 mt-3">
                {displayAnnouncements.map((ann, i) => (
                  <button
                    type="button"
                    key={ann.title}
                    onClick={() => setActiveAnnouncement(i)}
                    className="rounded-full transition-all"
                    style={{
                      width: i === activeAnnouncement ? 20 : 6,
                      height: 6,
                      background:
                        i === activeAnnouncement
                          ? "oklch(0.75 0.15 85)"
                          : "oklch(0.5 0.05 265)",
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Quick Access Classes */}
      <div className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-bold text-foreground">
            Select Your Class
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("classes")}
            className="flex items-center gap-1 text-sm font-medium"
            style={{ color: "oklch(0.28 0.12 265)" }}
            data-ocid="nav.classes.link"
          >
            View All <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {classes.map((cls, idx) => (
            <motion.button
              type="button"
              key={cls}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + idx * 0.04 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelectClass(cls)}
              data-ocid={`class.item.${cls}`}
              className="aspect-square rounded-2xl flex flex-col items-center justify-center shadow-card border-2 transition-all"
              style={{
                background:
                  idx % 4 === 0
                    ? "oklch(0.93 0.06 265)"
                    : idx % 4 === 1
                      ? "oklch(0.93 0.06 155)"
                      : idx % 4 === 2
                        ? "oklch(0.93 0.08 85)"
                        : "oklch(0.93 0.06 30)",
                borderColor:
                  idx % 4 === 0
                    ? "oklch(0.70 0.10 265)"
                    : idx % 4 === 1
                      ? "oklch(0.65 0.12 155)"
                      : idx % 4 === 2
                        ? "oklch(0.70 0.12 85)"
                        : "oklch(0.70 0.12 30)",
              }}
            >
              <span
                className="text-2xl font-display font-extrabold"
                style={{ color: "oklch(0.25 0.10 265)" }}
              >
                {cls}
              </span>
              <span
                className="text-xs font-medium mt-0.5"
                style={{ color: "oklch(0.40 0.08 265)" }}
              >
                Class
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Admissions Banner */}
      <div className="px-4 mt-5">
        <motion.a
          href="tel:9355748943"
          data-ocid="admission.primary_button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center justify-between w-full rounded-2xl p-4 shadow-card"
          style={{
            background: "oklch(0.75 0.15 85)",
            color: "oklch(0.18 0.05 265)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
              style={{ background: "oklch(0.65 0.18 85)" }}
            >
              🎓
            </div>
            <div className="text-left">
              <p className="font-display font-extrabold text-sm">
                Admissions Open – Enroll Now!
              </p>
              <p className="text-xs font-medium opacity-75">
                Call 9355748943 to enquire
              </p>
            </div>
          </div>
          <div
            className="flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg"
            style={{
              background: "oklch(0.18 0.05 265)",
              color: "oklch(0.75 0.15 85)",
            }}
          >
            <Phone className="w-3 h-3" />
            Call
          </div>
        </motion.a>
      </div>

      {/* About School CTA */}
      <div className="px-4 mt-4">
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={() => onNavigate("about")}
          data-ocid="nav.about.link"
          className="w-full rounded-2xl p-4 flex items-center justify-between shadow-card border"
          style={{
            background: "oklch(0.96 0.03 85)",
            borderColor: "oklch(0.80 0.12 85)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "oklch(0.75 0.15 85)" }}
            >
              <Bell
                className="w-5 h-5"
                style={{ color: "oklch(0.18 0.05 265)" }}
              />
            </div>
            <div className="text-left">
              <p
                className="font-display font-bold text-sm"
                style={{ color: "oklch(0.18 0.05 265)" }}
              >
                About Our School
              </p>
              <p className="text-xs" style={{ color: "oklch(0.40 0.06 265)" }}>
                Features, facilities & contact
              </p>
            </div>
          </div>
          <ChevronRight
            className="w-5 h-5"
            style={{ color: "oklch(0.40 0.06 265)" }}
          />
        </motion.button>
      </div>
    </div>
  );
}
