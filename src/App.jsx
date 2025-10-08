import { useState } from "react";
import HomePage from "./components/HomePage";
import LessonsPage from "./components/LessonsPage";
import StoriesPage from "./components/StoriesPage";

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [userPoints, setUserPoints] = useState(0);

  const addPoints = (points) => {
    setUserPoints(userPoints + points);
  };

  return (
    <div>
      {currentPage === 'home' && (
        <HomePage onNavigate={setCurrentPage} userPoints={userPoints} />
      )}
      {currentPage === 'lessons' && (
        <LessonsPage onBack={() => setCurrentPage('home')} onAddPoints={addPoints} />
      )}
      {currentPage === 'stories' && (
        <StoriesPage onBack={() => setCurrentPage('home')} />
      )}
    </div>
  );
};

export default App;