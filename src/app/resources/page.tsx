"use client";
import { useState } from "react";

interface Video {
  title: string;
  videoId: string;
  description: string;
}

interface Category {
  level: string;
  emoji: string;
  color: string;
  borderColor: string;
  videos: Video[];
}

const categories: Category[] = [
  {
    level: "Beginner",
    emoji: "🌱",
    color: "text-green-400",
    borderColor: "border-green-600/30 hover:border-green-500/50",
    videos: [
      { title: "Your First Guitar Chords", videoId: "4USGN0mRaGc", description: "Learn the essential open chords every beginner needs: Em, G, C, D, and Am." },
      { title: "Strumming Patterns 101", videoId: "HIwpU_Kqfik", description: "Master the basic down-up strumming pattern and learn to keep steady rhythm." },
      { title: "How to Read Chord Diagrams", videoId: "nBkGknGEMbI", description: "Understanding chord charts, finger placement, and tablature basics." },
      { title: "Easy Songs for Beginners", videoId: "QBW6oMdCZwk", description: "Play your first songs with just 2-3 chords. Instant gratification!" },
    ],
  },
  {
    level: "Intermediate",
    emoji: "🔥",
    color: "text-amber-400",
    borderColor: "border-amber-600/30 hover:border-amber-500/50",
    videos: [
      { title: "Barre Chord Mastery", videoId: "pGVDjBRkIzs", description: "Conquer the F chord and unlock barre chord shapes across the fretboard." },
      { title: "Fingerpicking Techniques", videoId: "nBkGknGEMbI", description: "Travis picking, arpeggios, and fingerstyle patterns for acoustic guitar." },
      { title: "The Pentatonic Scale", videoId: "QBW6oMdCZwk", description: "Learn the minor pentatonic scale — your gateway to improvisation and soloing." },
      { title: "Rhythm & Groove", videoId: "HIwpU_Kqfik", description: "Develop your sense of groove with syncopation, muting, and dynamic strumming." },
    ],
  },
  {
    level: "Advanced",
    emoji: "⚡",
    color: "text-purple-400",
    borderColor: "border-purple-600/30 hover:border-purple-500/50",
    videos: [
      { title: "Jazz Chord Voicings", videoId: "4USGN0mRaGc", description: "Extended chords, 7ths, 9ths, and 13ths for jazz and neo-soul progressions." },
      { title: "Modes of the Major Scale", videoId: "pGVDjBRkIzs", description: "Dorian, Mixolydian, and beyond — understand modes and how to apply them." },
      { title: "Advanced Fingerstyle Arrangements", videoId: "nBkGknGEMbI", description: "Arrange full songs for solo fingerstyle guitar with melody, bass, and harmony." },
      { title: "Speed & Accuracy Drills", videoId: "QBW6oMdCZwk", description: "Alternate picking exercises and legato techniques to build speed cleanly." },
    ],
  },
];

export default function Resources() {
  const [activeLevel, setActiveLevel] = useState("Beginner");
  const active = categories.find((c) => c.level === activeLevel)!;

  return (
    <main className="pt-24 pb-16 px-6 min-h-screen bg-gradient-to-b from-stone-950 to-stone-900">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-amber-400 tracking-widest uppercase text-sm mb-2">Resources</p>
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">
            Video Library
          </h1>
          <p className="text-stone-400 text-lg">
            Curated video lessons organized by skill level. Watch, learn, and practice at your own pace.
          </p>
        </div>

        {/* Level Tabs */}
        <div className="flex gap-3 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.level}
              onClick={() => setActiveLevel(cat.level)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeLevel === cat.level
                  ? "bg-amber-600 text-white scale-105 shadow-lg shadow-amber-600/20"
                  : "bg-stone-800 text-stone-400 hover:bg-stone-700 hover:text-stone-200"
              }`}
            >
              {cat.emoji} {cat.level}
            </button>
          ))}
        </div>

        {/* Videos Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {active.videos.map((video, i) => (
            <div
              key={i}
              className={`border rounded-2xl overflow-hidden bg-stone-800/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-900/10 ${active.borderColor}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${video.videoId}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2">{video.title}</h3>
                <p className="text-stone-400 text-sm leading-relaxed">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tip */}
        <div className="mt-12 bg-amber-900/20 border border-amber-600/20 rounded-2xl p-6 text-center">
          <p className="text-amber-400 font-semibold mb-1">💡 Practice Tip</p>
          <p className="text-stone-300">
            Consistency beats intensity. 15 minutes of focused daily practice is more effective than a 2-hour weekend marathon. Set a timer, stay focused, and track your progress!
          </p>
        </div>
      </div>
    </main>
  );
}
