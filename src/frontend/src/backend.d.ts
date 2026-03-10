import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Announcement {
    title: string;
    content: string;
    timestamp: bigint;
}
export interface SchoolInfo {
    features: Array<string>;
    name: string;
    address: string;
    contactNumbers: Array<string>;
}
export interface Subject {
    name: string;
    chapters: Array<Chapter>;
}
export interface Chapter {
    name: string;
    summary: string;
}
export interface backendInterface {
    addAnnouncement(title: string, content: string, timestamp: bigint): Promise<void>;
    addStudentNote(chapterId: string, note: string): Promise<void>;
    getAllClasses(): Promise<Array<bigint>>;
    getAnnouncements(): Promise<Array<Announcement>>;
    getChapterContent(classNumber: bigint, subjectName: string, chapterName: string): Promise<Chapter>;
    getChaptersBySubject(classNumber: bigint, subjectName: string): Promise<Array<Chapter>>;
    getSchoolInfo(): Promise<SchoolInfo>;
    getStudentNotes(chapterId: string): Promise<Array<string>>;
    getSubjectsByClass(classNumber: bigint): Promise<Array<Subject>>;
}
