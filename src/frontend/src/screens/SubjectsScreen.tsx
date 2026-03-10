import { Skeleton } from "@/components/ui/skeleton";
import {
  BookOpen,
  Calculator,
  ChevronLeft,
  FlaskConical,
  Globe,
  Leaf,
  Monitor,
} from "lucide-react";
import { motion } from "motion/react";
import { getSubjectColor, getSubjectsForClass } from "../data/ncertData";
import { useSubjectsByClass } from "../hooks/useQueries";

interface SubjectsScreenProps {
  classNum: number;
  onSelectSubject: (subjectName: string, bookName: string) => void;
  onBack: () => void;
}

const ORDINALS = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];

function getSubjectIcon(name: string) {
  const n = name.toLowerCase();
  if (n.includes("english")) return BookOpen;
  if (n.includes("hindi")) return BookOpen;
  if (n.includes("math")) return Calculator;
  if (n.includes("science") && !n.includes("social")) return FlaskConical;
  if (
    n.includes("social") ||
    n.includes("history") ||
    n.includes("geography") ||
    n.includes("civics")
  )
    return Globe;
  if (n.includes("evs") || n.includes("environment")) return Leaf;
  if (n.includes("computer")) return Monitor;
  return BookOpen;
}

export default function SubjectsScreen({
  classNum,
  onSelectSubject,
  onBack,
}: SubjectsScreenProps) {
  const { data: backendSubjects, isLoading } = useSubjectsByClass(classNum);

  const subjects =
    backendSubjects && backendSubjects.length > 0
      ? backendSubjects.map((s) => ({
          name: s.name,
          bookName: s.name,
          colorClass: getSubjectColor(s.name),
        }))
      : getSubjectsForClass(classNum).map((s) => ({
          name: s.name,
          bookName: s.bookName,
          colorClass: s.colorClass,
        }));

  return (
    <div className="pb-24 animate-fade-in">
      <div className="bg-primary px-4 pt-10 pb-6 relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-10"
          style={{
            background: "oklch(0.75 0.15 85)",
            transform: "translate(30%, -30%)",
          }}
        />
        <button
          type="button"
          onClick={onBack}
          data-ocid="back.button"
          className="flex items-center gap-2 text-primary-foreground opacity-80 hover:opacity-100 mb-4 transition-opacity"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back</span>
        </button>
        <h1 className="font-display text-2xl font-bold text-primary-foreground">
          Class {ORDINALS[classNum]}
        </h1>
        <p className="text-sm opacity-70 text-primary-foreground mt-1">
          Select a subject
        </p>
      </div>

      <div className="px-4 mt-6">
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {subjects.map((subject, idx) => {
              const Icon = getSubjectIcon(subject.name);
              return (
                <motion.button
                  type="button"
                  key={subject.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.06 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    onSelectSubject(subject.name, subject.bookName)
                  }
                  data-ocid={`subject.item.${idx + 1}`}
                  className={`rounded-2xl p-4 border-2 shadow-card text-left flex flex-col gap-3 transition-shadow hover:shadow-card-hover ${subject.colorClass}`}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/50">
                    <Icon
                      className="w-5 h-5"
                      style={{ color: "oklch(0.28 0.12 265)" }}
                    />
                  </div>
                  <div>
                    <p
                      className="font-display font-bold text-sm leading-tight"
                      style={{ color: "oklch(0.18 0.05 265)" }}
                    >
                      {subject.name}
                    </p>
                    <p
                      className="text-xs mt-0.5 opacity-60"
                      style={{ color: "oklch(0.18 0.05 265)" }}
                    >
                      {subject.bookName}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
