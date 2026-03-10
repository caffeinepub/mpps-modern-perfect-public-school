import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, ChevronLeft, Loader2, Save, StickyNote } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAddStudentNote,
  useChapterContent,
  useStudentNotes,
} from "../hooks/useQueries";

interface ChapterContentScreenProps {
  classNum: number;
  subjectName: string;
  chapterName: string;
  onBack: () => void;
}

const ORDINALS = ["", "1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"];

export default function ChapterContentScreen({
  classNum,
  subjectName,
  chapterName,
  onBack,
}: ChapterContentScreenProps) {
  const chapterId = `class${classNum}_${subjectName}_${chapterName}`.replace(
    /\s+/g,
    "_",
  );
  const [noteText, setNoteText] = useState("");

  const { data: chapterData, isLoading: isLoadingContent } = useChapterContent(
    classNum,
    subjectName,
    chapterName,
  );
  const { data: savedNotes, isLoading: isLoadingNotes } =
    useStudentNotes(chapterId);
  const addNote = useAddStudentNote();

  const handleSaveNote = async () => {
    if (!noteText.trim()) return;
    try {
      await addNote.mutateAsync({ chapterId, note: noteText.trim() });
      setNoteText("");
      toast.success("Note saved successfully!");
    } catch {
      toast.error("Failed to save note. Please try again.");
    }
  };

  const displaySummary =
    chapterData?.summary && chapterData.summary.trim().length > 0
      ? chapterData.summary
      : generateFallbackSummary(chapterName, subjectName, classNum);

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
        <div className="flex items-start gap-3">
          <div
            className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center"
            style={{ background: "oklch(0.38 0.10 265)" }}
          >
            <BookOpen
              className="w-5 h-5"
              style={{ color: "oklch(0.75 0.15 85)" }}
            />
          </div>
          <div>
            <p className="text-xs opacity-70 text-primary-foreground">
              {subjectName} · Class {ORDINALS[classNum]}
            </p>
            <h1 className="font-display text-xl font-bold text-primary-foreground leading-tight mt-0.5">
              {chapterName}
            </h1>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border bg-card shadow-card p-5"
        >
          <h2
            className="font-display font-bold text-base mb-3"
            style={{ color: "oklch(0.28 0.12 265)" }}
          >
            Chapter Summary
          </h2>
          {isLoadingContent ? (
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
          ) : (
            <p className="text-sm text-foreground leading-relaxed">
              {displaySummary}
            </p>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl border bg-card shadow-card p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <StickyNote
              className="w-4 h-4"
              style={{ color: "oklch(0.75 0.15 85)" }}
            />
            <h2
              className="font-display font-bold text-base"
              style={{ color: "oklch(0.28 0.12 265)" }}
            >
              My Notes
            </h2>
          </div>

          {isLoadingNotes ? (
            <Skeleton className="h-10 w-full mb-3 rounded-lg" />
          ) : savedNotes && savedNotes.length > 0 ? (
            <div className="mb-4 space-y-2">
              {savedNotes.map((note) => (
                <div
                  key={note}
                  className="p-3 rounded-xl text-sm"
                  style={{
                    background: "oklch(0.94 0.03 85)",
                    borderLeft: "3px solid oklch(0.75 0.15 85)",
                  }}
                >
                  {note}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground mb-3">
              No notes yet. Add your first note below.
            </p>
          )}

          <Textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Write your notes here..."
            className="resize-none text-sm min-h-[100px]"
            data-ocid="notes.textarea"
          />
          <Button
            onClick={handleSaveNote}
            disabled={!noteText.trim() || addNote.isPending}
            className="w-full mt-3 font-display font-semibold"
            style={{ background: "oklch(0.28 0.12 265)", color: "white" }}
            data-ocid="notes.save.button"
          >
            {addNote.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Note
              </>
            )}
          </Button>
        </motion.div>
      </div>
    </div>
  );
}

function generateFallbackSummary(
  chapterName: string,
  subjectName: string,
  classNum: number,
): string {
  return `This chapter, "${chapterName}", is part of the ${subjectName} curriculum for Class ${classNum} as per the NCERT syllabus prescribed by CBSE. Students will explore key concepts and ideas related to this topic through engaging activities, illustrations, and exercises. The chapter aims to build a strong foundation in ${subjectName.toLowerCase()} and develop critical thinking skills. Students are encouraged to read the chapter carefully, attempt all exercises, and discuss with their teachers at MPPS for a deeper understanding.`;
}
