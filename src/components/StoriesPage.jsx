import { useState } from "react";
import { stories } from "../data";
import { Heart } from "lucide-react";

const StoriesPage = ({ onBack }) => {
  const [selectedStory, setSelectedStory] = useState(null);

  if (selectedStory) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => setSelectedStory(null)}
            className="mb-6 text-purple-600 hover:text-purple-800 font-medium"
          >
            ← Back to Stories
          </button>

          <div className="bg-white rounded-2xl p-8 shadow-xl">
            <div className="mb-6">
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                {selectedStory.category}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">{selectedStory.title}</h1>
            <div className="prose prose-lg">
              <p className="text-gray-700 leading-relaxed mb-6">{selectedStory.excerpt}</p>
              <p className="text-gray-600 italic">
                This is a preview. Full stories coming soon with audio narration in Somali!
              </p>
            </div>
            <div className="mt-8 bg-orange-50 rounded-lg p-6 border-l-4 border-orange-500">
              <p className="text-sm font-semibold text-orange-800 mb-2">Moral of the Story:</p>
              <p className="text-gray-700">{selectedStory.moral}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 text-purple-600 hover:text-purple-800 font-medium"
        >
          ← Back to Home
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-8">Somali Stories & Folktales</h1>

        <div className="grid gap-6">
          {stories.map((story) => (
            <button
              key={story.id}
              onClick={() => setSelectedStory(story)}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 text-left"
            >
              <div className="flex items-start gap-4">
                <Heart className="text-red-500 flex-shrink-0 mt-1" size={24} />
                <div>
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs font-medium">
                    {story.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-800 mt-2 mb-2">{story.title}</h3>
                  <p className="text-gray-600">{story.excerpt}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoriesPage;