import { Book, BookOpen, Trophy } from "lucide-react";

const HomePage = ({ onNavigate, userPoints }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-yellow-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-red-800 mb-2">Lugha Learn</h1>
          <p className="text-gray-600">Discover the beauty of Af-Soomaali</p>
          <div className="flex items-center justify-center gap-2 mt-4">
            <Trophy className="text-yellow-500" size={20} />
            <span className="text-lg font-semibold text-gray-700">{userPoints} points</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <button
            onClick={() => onNavigate('lessons')}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <BookOpen className="text-red-600 mb-3" size={40} />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Start Learning</h2>
            <p className="text-gray-600">Interactive lessons to master Somali vocabulary</p>
          </button>

          <button
            onClick={() => onNavigate('stories')}
            className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
          >
            <Book className="text-orange-600 mb-3" size={40} />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Stories</h2>
            <p className="text-gray-600">Explore folktales and cultural wisdom</p>
          </button>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-3">Why Learn Somali?</h3>
          <p className="text-gray-600 leading-relaxed">
            Our mother tongue carries the wisdom of generations. Every word connects us to our ancestors,
            our culture, and our identity. Through Lugha Learn, we celebrate and preserve the beautiful
            Somali language for future generations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;