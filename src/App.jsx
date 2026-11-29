import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { CARDS } from "./data/cards";
import { useProgress } from "./hooks/useProgress";
import PageContainer from "./components/PageContainer";
import AuthScreen from "./components/AuthScreen";
import ProfileMenu from "./components/ProfileMenu";
import BottomNav from "./components/BottomNav";
import Page3 from "./pages/Page3";
import Page4 from "./pages/Page4";
import Page5 from "./pages/Page5";
import Page6 from "./pages/Page6";
import ProfilePage from "./pages/ProfilePage";
import "./App.css";

// Tharanga's key: who is logged in is saved under this name in localStorage
const SESSION_STORAGE_KEY = "tarot22:session";

function App() {
  const navigate = useNavigate();

  // Who is logged in ({ email, username }), or null = nobody.
  // If the page is refreshed, the session is loaded again from localStorage.
  const [currentUser, setCurrentUser] = useState(() => {
    const savedSession = localStorage.getItem(SESSION_STORAGE_KEY);
    return savedSession ? JSON.parse(savedSession) : null;
  });

  // All the game logic (album, today's card, streak, journal) lives in the hook
  const { progress, collectedIds, streak, drawnId, todayEntry, drawCard, saveJournal } =
    useProgress(currentUser);

  // Runs after a successful log in or sign up
  const handleLoginSuccess = (userData) => {
    const sessionUser = { email: userData.email, username: userData.username };
    localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(sessionUser));
    setCurrentUser(sessionUser);
    navigate("/home");
  };

  // Log out: forget the session and show the login screen again
  const handleLogout = () => {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    setCurrentUser(null);
    navigate("/");
  };

  // Nobody logged in: only the login / sign up screen
  if (!currentUser) {
    return (
      <PageContainer>
        <AuthScreen onLoginSuccess={handleLoginSuccess} />
      </PageContainer>
    );
  }

  const { email, username } = currentUser;
  const goToDraw = () => navigate("/home");

  // Logged in: title row + menu + the page for the current URL
  return (
    <main>
      {/* Title row: name + tagline on the left, profile on the right */}
      <div className="app-top">
        <div>
          <h1 className="app-title">Tarot 22</h1>
          <p className="app-tagline">One card. One minute. One calm reflection.</p>
        </div>
        <ProfileMenu
          username={username}
          onOpenProfile={() => navigate("/profile")}
          onLogout={handleLogout}
        />
      </div>

      <hr className="app-divider" />

      <BottomNav />

      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* Home: Page 3 (draw) until today's card is drawn, then Page 4 (result + journal) */}
        <Route
          path="/home"
          element={
            drawnId ? (
              <Page4
                key={drawnId}
                cardId={drawnId}
                collected={collectedIds.length}
                total={CARDS.length}
                savedText={todayEntry ? todayEntry.text : ""}
                onSaveJournal={saveJournal}
              />
            ) : (
              <Page3
                username={username}
                collected={collectedIds.length}
                total={CARDS.length}
                streak={streak}
                onDraw={drawCard}
              />
            )
          }
        />

        <Route
          path="/album"
          element={
            <Page5
              streak={streak}
              collectedIds={collectedIds}
              journal={progress.journal}
              onGoToDraw={goToDraw}
            />
          }
        />

        <Route
          path="/journal"
          element={<Page6 journal={progress.journal} onGoToDraw={goToDraw} />}
        />

        <Route
          path="/profile"
          element={
            <ProfilePage
              username={username}
              email={email}
              collected={collectedIds.length}
              total={CARDS.length}
              streak={streak}
              journalCount={progress.journal.length}
              onBack={goToDraw}
              onLogout={handleLogout}
            />
          }
        />

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </main>
  );
}

export default App;