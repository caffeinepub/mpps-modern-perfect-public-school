import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GraduationCap, Home, Info } from "lucide-react";
import { useState } from "react";
import AboutScreen from "./screens/AboutScreen";
import ChapterContentScreen from "./screens/ChapterContentScreen";
import ChaptersScreen from "./screens/ChaptersScreen";
import ClassesScreen from "./screens/ClassesScreen";
import HomeScreen from "./screens/HomeScreen";
import SubjectsScreen from "./screens/SubjectsScreen";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 2,
    },
  },
});

type Screen =
  | "home"
  | "classes"
  | "subjects"
  | "chapters"
  | "chapter-content"
  | "about";

interface NavState {
  screen: Screen;
  classNum: number;
  subjectName: string;
  subjectBookName: string;
  chapterName: string;
}

function AppContent() {
  const [nav, setNav] = useState<NavState>({
    screen: "home",
    classNum: 0,
    subjectName: "",
    subjectBookName: "",
    chapterName: "",
  });

  const [activeTab, setActiveTab] = useState<"home" | "classes" | "about">(
    "home",
  );

  function navigate(screen: Screen, extra?: Partial<NavState>) {
    setNav((prev) => ({ ...prev, screen, ...extra }));
    if (screen === "home" || screen === "classes" || screen === "about") {
      setActiveTab(screen as "home" | "classes" | "about");
    }
  }

  function goBack() {
    if (nav.screen === "chapter-content") navigate("chapters");
    else if (nav.screen === "chapters") navigate("subjects");
    else if (nav.screen === "subjects") navigate("classes");
    else navigate("home");
  }

  const renderScreen = () => {
    switch (nav.screen) {
      case "home":
        return (
          <HomeScreen
            onSelectClass={(cls) => navigate("subjects", { classNum: cls })}
            onNavigate={(s) => navigate(s as Screen)}
          />
        );
      case "classes":
        return (
          <ClassesScreen
            onSelectClass={(cls) => navigate("subjects", { classNum: cls })}
          />
        );
      case "subjects":
        return (
          <SubjectsScreen
            classNum={nav.classNum}
            onSelectSubject={(name, book) =>
              navigate("chapters", { subjectName: name, subjectBookName: book })
            }
            onBack={goBack}
          />
        );
      case "chapters":
        return (
          <ChaptersScreen
            classNum={nav.classNum}
            subjectName={nav.subjectName}
            bookName={nav.subjectBookName}
            onSelectChapter={(ch) =>
              navigate("chapter-content", { chapterName: ch })
            }
            onBack={goBack}
          />
        );
      case "chapter-content":
        return (
          <ChapterContentScreen
            classNum={nav.classNum}
            subjectName={nav.subjectName}
            chapterName={nav.chapterName}
            onBack={goBack}
          />
        );
      case "about":
        return <AboutScreen />;
      default:
        return null;
    }
  };

  const showBottomNav = ["home", "classes", "about"].includes(nav.screen);

  return (
    <div className="min-h-screen bg-background font-body">
      <div className="max-w-md mx-auto min-h-screen relative bg-background shadow-xl">
        <main
          className="overflow-y-auto"
          style={{ minHeight: "calc(100vh - 0px)" }}
        >
          {renderScreen()}
        </main>

        {showBottomNav && (
          <nav
            className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md border-t"
            style={{
              background: "oklch(0.28 0.12 265)",
              borderColor: "oklch(0.35 0.08 265)",
            }}
          >
            <div className="flex">
              <button
                type="button"
                onClick={() => navigate("home")}
                data-ocid="nav.home.link"
                className={`flex-1 flex flex-col items-center gap-1 py-3 px-4 transition-all ${
                  activeTab === "home" ? "nav-active" : ""
                }`}
              >
                <Home
                  className="w-5 h-5"
                  style={{
                    color:
                      activeTab === "home"
                        ? "oklch(0.75 0.15 85)"
                        : "oklch(0.70 0.04 265)",
                  }}
                />
                <span
                  className="text-xs font-medium"
                  style={{
                    color:
                      activeTab === "home"
                        ? "oklch(0.75 0.15 85)"
                        : "oklch(0.70 0.04 265)",
                  }}
                >
                  Home
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate("classes")}
                data-ocid="nav.classes.link"
                className={`flex-1 flex flex-col items-center gap-1 py-3 px-4 transition-all ${
                  activeTab === "classes" ? "nav-active" : ""
                }`}
              >
                <GraduationCap
                  className="w-5 h-5"
                  style={{
                    color:
                      activeTab === "classes"
                        ? "oklch(0.75 0.15 85)"
                        : "oklch(0.70 0.04 265)",
                  }}
                />
                <span
                  className="text-xs font-medium"
                  style={{
                    color:
                      activeTab === "classes"
                        ? "oklch(0.75 0.15 85)"
                        : "oklch(0.70 0.04 265)",
                  }}
                >
                  Classes
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate("about")}
                data-ocid="nav.about.link"
                className={`flex-1 flex flex-col items-center gap-1 py-3 px-4 transition-all ${
                  activeTab === "about" ? "nav-active" : ""
                }`}
              >
                <Info
                  className="w-5 h-5"
                  style={{
                    color:
                      activeTab === "about"
                        ? "oklch(0.75 0.15 85)"
                        : "oklch(0.70 0.04 265)",
                  }}
                />
                <span
                  className="text-xs font-medium"
                  style={{
                    color:
                      activeTab === "about"
                        ? "oklch(0.75 0.15 85)"
                        : "oklch(0.70 0.04 265)",
                  }}
                >
                  About
                </span>
              </button>
            </div>
          </nav>
        )}

        {nav.screen === "home" && (
          <footer
            className="text-center py-3 px-4 border-t"
            style={{ borderColor: "oklch(0.88 0.015 265)" }}
          >
            <p className="text-xs" style={{ color: "oklch(0.60 0.04 265)" }}>
              © {new Date().getFullYear()}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-80 transition-opacity"
                style={{ color: "oklch(0.45 0.10 265)" }}
              >
                caffeine.ai
              </a>
            </p>
          </footer>
        )}
      </div>
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
