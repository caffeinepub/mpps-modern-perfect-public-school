import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useAllClasses() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint[]>({
    queryKey: ["classes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllClasses();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubjectsByClass(classNumber: number) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["subjects", classNumber],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSubjectsByClass(BigInt(classNumber));
    },
    enabled: !!actor && !isFetching && classNumber > 0,
  });
}

export function useChaptersBySubject(classNumber: number, subjectName: string) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["chapters", classNumber, subjectName],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getChaptersBySubject(BigInt(classNumber), subjectName);
    },
    enabled: !!actor && !isFetching && classNumber > 0 && subjectName !== "",
  });
}

export function useChapterContent(
  classNumber: number,
  subjectName: string,
  chapterName: string,
) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["chapter", classNumber, subjectName, chapterName],
    queryFn: async () => {
      if (!actor) return { name: chapterName, summary: "" };
      return actor.getChapterContent(
        BigInt(classNumber),
        subjectName,
        chapterName,
      );
    },
    enabled:
      !!actor &&
      !isFetching &&
      classNumber > 0 &&
      subjectName !== "" &&
      chapterName !== "",
  });
}

export function useSchoolInfo() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["schoolInfo"],
    queryFn: async () => {
      if (!actor)
        return {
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
      return actor.getSchoolInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAnnouncements() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["announcements"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAnnouncements();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStudentNotes(chapterId: string) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["notes", chapterId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getStudentNotes(chapterId);
    },
    enabled: !!actor && !isFetching && chapterId !== "",
  });
}

export function useAddStudentNote() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      chapterId,
      note,
    }: { chapterId: string; note: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addStudentNote(chapterId, note);
    },
    onSuccess: (_data, { chapterId }) => {
      queryClient.invalidateQueries({ queryKey: ["notes", chapterId] });
    },
  });
}
