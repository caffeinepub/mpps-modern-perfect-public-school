import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  // Types
  type SchoolInfo = {
    name : Text;
    address : Text;
    contactNumbers : [Text];
    features : [Text];
  };

  type Subject = {
    name : Text;
    chapters : [Chapter];
  };

  type Chapter = {
    name : Text;
    summary : Text;
  };

  type Announcement = {
    title : Text;
    content : Text;
    timestamp : Int;
  };

  // Initialize school info
  let schoolInfo : SchoolInfo = {
    name = "MPPS School";
    address = "Village XYZ, Block ABC, District DEF, State GHI";
    contactNumbers = ["1234567890", "0987654321"];
    features = [
      "Quality Education",
      "NCERT Curriculum",
      "Experienced Teachers",
      "Smart Classrooms",
      "Library Facility",
    ];
  };

  // Subjects and chapters data
  let classes = Map.fromIter<Nat, [Subject]>(
    [
      (1, [
        { name = "English (Marigold)"; chapters = [{ name = "Chapter 1: A Happy Child"; summary = "This chapter is about a happy child and their daily routine." }] },
        { name = "Hindi (Rimjhim)"; chapters = [{ name = "Chapter 1: Jhula"; summary = "This chapter introduces basic Hindi vocabulary and sentences for Class 1 students." }] },
        { name = "Maths (Math Magic)"; chapters = [{ name = "Chapter 1: Shapes and Spaces"; summary = "This chapter introduces basic shapes, patterns, and spatial concepts." }] },
        { name = "EVS (Looking Around)"; chapters = [{ name = "Chapter 1: Myself"; summary = "This chapter helps students learn about themselves and their body parts." }] },
      ]),
      (2, [
        { name = "English (Marigold)"; chapters = [{ name = "Chapter 1: First Day at School"; summary = "This chapter is about a child's experience on their first day at school." }] },
        { name = "Hindi (Rimjhim)"; chapters = [{ name = "Chapter 1: Unkat"; summary = "This chapter introduces basic Hindi vocabulary and sentences for Class 2 students." }] },
        { name = "Maths (Math Magic)"; chapters = [{ name = "Chapter 1: What is Long, What is Round?"; summary = "This chapter explores measurement and comparison concepts." }] },
        { name = "EVS (Looking Around)"; chapters = [{ name = "Chapter 1: The Invention of the Wheel"; summary = "This chapter discusses the importance and evolution of the wheel." }] },
      ]),
      (3, [
        { name = "English (Marigold)"; chapters = [{ name = "Chapter 1: Good Morning"; summary = "This chapter focuses on greetings and basic English vocabulary." }] },
        { name = "Hindi (Rimjhim)"; chapters = [{ name = "Chapter 1: Kakku"; summary = "This chapter introduces more advanced Hindi vocabulary and sentences." }] },
        { name = "Maths (Math Magic)"; chapters = [{ name = "Chapter 1: Where to Look From"; summary = "This chapter teaches students about different perspectives and viewpoints." }] },
        { name = "EVS (Looking Around)"; chapters = [{ name = "Chapter 1: Poonam's Day out"; summary = "This chapter follows Poonam's adventures and learning experiences." }] },
      ]),
    ].values(),
  );

  // Announcements storage
  let announcements = List.empty<Announcement>();

  // Student notes storage
  let studentNotes = Map.empty<Principal, Map.Map<Text, List.List<Text>>>();

  // Public query functions
  public query ({ caller }) func getSchoolInfo() : async SchoolInfo {
    schoolInfo;
  };

  public query ({ caller }) func getAllClasses() : async [Nat] {
    classes.keys().toArray();
  };

  public query ({ caller }) func getSubjectsByClass(classNumber : Nat) : async [Subject] {
    switch (classes.get(classNumber)) {
      case (null) { Runtime.trap("Class does not exist") };
      case (?subjects) { subjects };
    };
  };

  public query ({ caller }) func getChaptersBySubject(classNumber : Nat, subjectName : Text) : async [Chapter] {
    switch (classes.get(classNumber)) {
      case (null) { Runtime.trap("Class does not exist") };
      case (?subjects) {
        for (subject in subjects.values()) {
          if (subject.name == subjectName) {
            return subject.chapters;
          };
        };
        Runtime.trap("Subject does not exist");
      };
    };
  };

  public query ({ caller }) func getChapterContent(classNumber : Nat, subjectName : Text, chapterName : Text) : async Chapter {
    switch (classes.get(classNumber)) {
      case (null) { Runtime.trap("Class does not exist") };
      case (?subjects) {
        for (subject in subjects.values()) {
          if (subject.name == subjectName) {
            for (chapter in subject.chapters.values()) {
              if (chapter.name == chapterName) {
                return chapter;
              };
            };
            Runtime.trap("Chapter does not exist");
          };
        };
        Runtime.trap("Subject does not exist");
      };
    };
  };

  public query ({ caller }) func getAnnouncements() : async [Announcement] {
    announcements.toArray();
  };

  public query ({ caller }) func getStudentNotes(chapterId : Text) : async [Text] {
    switch (studentNotes.get(caller)) {
      case (null) { [] };
      case (?userNotes) {
        switch (userNotes.get(chapterId)) {
          case (null) { [] };
          case (?notes) { notes.toArray() };
        };
      };
    };
  };

  // Public update functions
  public shared ({ caller }) func addAnnouncement(title : Text, content : Text, timestamp : Int) : async () {
    let newAnnouncement : Announcement = {
      title;
      content;
      timestamp;
    };
    announcements.add(newAnnouncement);
  };

  public shared ({ caller }) func addStudentNote(chapterId : Text, note : Text) : async () {
    let userNotes = switch (studentNotes.get(caller)) {
      case (null) { Map.empty<Text, List.List<Text>>() };
      case (?existingNotes) { existingNotes };
    };

    let chapterNotes = switch (userNotes.get(chapterId)) {
      case (null) { List.empty<Text>() };
      case (?existingNotes) { existingNotes };
    };

    chapterNotes.add(note);
    userNotes.add(chapterId, chapterNotes);
    studentNotes.add(caller, userNotes);
  };
};
