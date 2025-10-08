import { useState } from "react";
import { lessons } from "../data";

const LessonsPage = ({ onBack, onAddPoints }) => {
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);

  const handleComplete = () => {
    onAddPoints(10);
    setSelectedLesson(null);
    setCurrentWordIndex(0);
    setShowTranslation(false);
  };

  if (selectedLesson) {
    const currentWord = selectedLesson.words[currentWordIndex];
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setSelectedLesson(null)}
            className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Lessons
          </button>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedLesson.title}</h2>
              <div className="text-sm text-gray-500">
                Word {currentWordIndex + 1} of {selectedLesson.words.length}
              </div>
            </div>

            <div className="mb-8">
              <div className="bg-gradient-to-r from-red-100 to-orange-100 rounded-xl p-8 mb-4">
                <h3 className="text-5xl font-bold text-red-800 text-center mb-4">
                  {currentWord.somali}
                </h3>
                <p className="text-center text-gray-600 italic">{currentWord.pronunciation}</p>
              </div>

              <button
                onClick={() => setShowTranslation(!showTranslation)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                {showTranslation ? 'Hide' : 'Show'} Translation
              </button>

              {showTranslation && (
                <div className="mt-4 bg-green-50 rounded-lg p-6 text-center animate-fade-in">
                  <p className="text-2xl font-semibold text-green-800">{currentWord.english}</p>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              {currentWordIndex > 0 && (
                <button
                  onClick={() => {
                    setCurrentWordIndex(currentWordIndex - 1);
                    setShowTranslation(false);
                  }}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Previous
                </button>
              )}
              {currentWordIndex < selectedLesson.words.length - 1 ? (
                <button
                  onClick={() => {
                    setCurrentWordIndex(currentWordIndex + 1);
                    setShowTranslation(false);
                  }}
                  className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  Next
                </button>
              ) : (
                <button
                  onClick={handleComplete}
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Star size={20} />
                  Complete Lesson
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 text-blue-600 hover:text-blue-800 font-medium"
        >
          ← Back to Home
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Choose a Lesson</h1>

        <div className="grid gap-6">
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => setSelectedLesson(lesson)}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-bold text-gray-800">{lesson.title}</h3>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {lesson.level}
                </span>
              </div>
              <p className="text-gray-600">{lesson.words.length} words to learn</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LessonsPage;