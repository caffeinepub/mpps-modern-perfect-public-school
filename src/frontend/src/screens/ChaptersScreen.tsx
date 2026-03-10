import { Skeleton } from "@/components/ui/skeleton";
import { BookMarked, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { getChaptersForSubject } from "../data/ncertData";
import { useChaptersBySubject } from "../hooks/useQueries";

interface ChaptersScreenProps {
  classNum: number;
  subjectName: string;
  bookName: string;
  onSelectChapter: (chapterName: string) => void;
  onBack: () => void;
}

const ORDINALS = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];

export default function ChaptersScreen({
  classNum,
  subjectName,
  bookName,
  onSelectChapter,
  onBack,
}: ChaptersScreenProps) {
  const { data: backendChapters, isLoading } = useChaptersBySubject(
    classNum,
    subjectName,
  );

  const chapters =
    backendChapters && backendChapters.length > 0
      ? backendChapters.map((c) => c.name)
      : getChaptersForSubject(classNum, subjectName);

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
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "oklch(0.38 0.10 265)" }}
          >
            <BookMarked
              className="w-5 h-5"
              style={{ color: "oklch(0.75 0.15 85)" }}
            />
          </div>
          <div>
            <h1 className="font-display text-xl font-bold text-primary-foreground">
              {subjectName}
            </h1>
            <p className="text-xs opacity-70 text-primary-foreground">
              Class {ORDINALS[classNum]} · {bookName}
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6">
        <p
          className="text-xs font-semibold uppercase tracking-wide mb-3"
          style={{ color: "oklch(0.5 0.04 265)" }}
        >
          {chapters.length} Chapters
        </p>
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-14 rounded-xl" />
            ))}
          </div>
        ) : chapters.length === 0 ? (
          <div data-ocid="chapters.empty_state" className="text-center py-12">
            <BookMarked
              className="w-12 h-12 mx-auto mb-3 opacity-30"
              style={{ color: "oklch(0.28 0.12 265)" }}
            />
            <p className="text-muted-foreground">No chapters available</p>
          </div>
        ) : (
          <div className="space-y-2">
            {chapters.map((chapter, idx) => (
              <motion.button
                type="button"
                key={chapter}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.04 }}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectChapter(chapter)}
                data-ocid={`chapter.item.${idx + 1}`}
                className="w-full flex items-center gap-3 p-4 rounded-xl border bg-card shadow-xs hover:shadow-card transition-all text-left"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-display font-bold text-sm"
                  style={{
                    background: "oklch(0.28 0.12 265)",
                    color: "oklch(0.75 0.15 85)",
                  }}
                >
                  {idx + 1}
                </div>
                <span className="flex-1 font-medium text-sm text-foreground">
                  {chapter}
                </span>
                <ChevronRight className="w-4 h-4 flex-shrink-0 text-muted-foreground" />
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
