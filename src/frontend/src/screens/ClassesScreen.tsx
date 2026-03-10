import { GraduationCap } from "lucide-react";
import { motion } from "motion/react";

interface ClassesScreenProps {
  onSelectClass: (classNum: number) => void;
}

const CLASS_COLORS = [
  {
    bg: "oklch(0.93 0.06 265)",
    border: "oklch(0.70 0.10 265)",
    text: "oklch(0.25 0.10 265)",
  },
  {
    bg: "oklch(0.93 0.06 155)",
    border: "oklch(0.65 0.12 155)",
    text: "oklch(0.25 0.10 155)",
  },
  {
    bg: "oklch(0.93 0.08 85)",
    border: "oklch(0.70 0.12 85)",
    text: "oklch(0.25 0.10 85)",
  },
  {
    bg: "oklch(0.93 0.06 30)",
    border: "oklch(0.70 0.12 30)",
    text: "oklch(0.25 0.10 30)",
  },
  {
    bg: "oklch(0.93 0.06 200)",
    border: "oklch(0.65 0.12 200)",
    text: "oklch(0.25 0.10 200)",
  },
  {
    bg: "oklch(0.93 0.06 310)",
    border: "oklch(0.65 0.12 310)",
    text: "oklch(0.25 0.10 310)",
  },
  {
    bg: "oklch(0.93 0.06 265)",
    border: "oklch(0.70 0.10 265)",
    text: "oklch(0.25 0.10 265)",
  },
  {
    bg: "oklch(0.93 0.08 85)",
    border: "oklch(0.70 0.12 85)",
    text: "oklch(0.25 0.10 85)",
  },
];

const ORDINALS = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];

export default function ClassesScreen({ onSelectClass }: ClassesScreenProps) {
  return (
    <div className="pb-24 animate-fade-in">
      {/* Header */}
      <div className="bg-primary px-4 pt-10 pb-6">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "oklch(0.38 0.10 265)" }}
          >
            <GraduationCap
              className="w-5 h-5"
              style={{ color: "oklch(0.75 0.15 85)" }}
            />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-primary-foreground">
              All Classes
            </h1>
            <p className="text-xs opacity-70 text-primary-foreground">
              Class 1st to 8th – NCERT Curriculum
            </p>
          </div>
        </motion.div>
      </div>

      <div className="px-4 mt-6">
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((cls, idx) => {
            const color = CLASS_COLORS[idx];
            return (
              <motion.button
                key={cls}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectClass(cls)}
                data-ocid={`class.item.${cls}`}
                className="rounded-2xl p-5 border-2 shadow-card text-left flex flex-col gap-2 transition-shadow hover:shadow-card-hover"
                style={{ background: color.bg, borderColor: color.border }}
              >
                <div className="flex items-start justify-between">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-display font-black text-2xl"
                    style={{ background: color.border, color: "white" }}
                  >
                    {cls}
                  </div>
                  <GraduationCap
                    className="w-5 h-5 opacity-40"
                    style={{ color: color.text }}
                  />
                </div>
                <div>
                  <p
                    className="font-display font-bold text-base"
                    style={{ color: color.text }}
                  >
                    Class {ORDINALS[cls]}
                  </p>
                  <p
                    className="text-xs mt-0.5 opacity-70"
                    style={{ color: color.text }}
                  >
                    {cls <= 2
                      ? "Foundation"
                      : cls <= 5
                        ? "Primary"
                        : "Middle School"}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
