"use client";
import { useState } from "react";

interface Assignment {
  week: number;
  title: string;
  date: string;
  instructions: string;
  videoId: string;
  videoTitle: string;
  checklist: string[];
}

const assignments: Assignment[] = [
  {
    week: 5,
    title: "Introduction to Scales",
    date: "Feb 17, 2026",
    instructions:
      "This week we're diving into the pentatonic scale — the foundation of soloing. Start with the minor pentatonic in the key of A. Practice ascending and descending slowly with a metronome at 60 BPM. Focus on clean fretting and even timing between notes. Once comfortable, try improvising over the backing track I showed you in class.",
    videoId: "QBW6oMdCZwk",
    videoTitle: "Pentatonic Scale Tutorial",
    checklist: [
      "Practice Am pentatonic ascending/descending (10 min)",
      "Metronome practice at 60 BPM",
      "Try at 80 BPM when comfortable",
      "Improvise over backing track (5 min)",
      "Practice position shifts between frets 5-8",
    ],
  },
  {
    week: 4,
    title: "Barre Chords Bootcamp",
    date: "Feb 10, 2026",
    instructions:
      "Barre chords are tough at first — but they unlock the entire fretboard. This week, focus on the F major and Bm barre chord shapes. The key is thumb placement: keep your thumb behind the neck, not wrapped over. Practice transitioning between open chords and barre chords. Don't worry about speed — clean sound first!",
    videoId: "pGVDjBRkIzs",
    videoTitle: "Barre Chords Made Easy",
    checklist: [
      "Practice F major barre chord (hold for 30 seconds x5)",
      "Practice Bm barre chord shape",
      "Transition: G → F → C → F (slowly)",
      "Check each string rings clearly",
      "Stretch and rest hands between sessions",
    ],
  },
  {
    week: 3,
    title: "Fingerpicking Patterns",
    date: "Feb 3, 2026",
    instructions:
      "We're building on last week's chord work with fingerpicking. Start with the Travis picking pattern: thumb alternates between bass strings while index and middle fingers pick the higher strings. Use the pattern on Em and C chords first. Keep your picking hand relaxed — tension is the enemy of smooth fingerpicking!",
    videoId: "nBkGknGEMbI",
    videoTitle: "Fingerpicking for Beginners",
    checklist: [
      "Travis picking pattern on Em (5 min)",
      "Travis picking on C chord (5 min)",
      "Alternate between Em and C with pattern",
      "Practice 'Dust in the Wind' intro (optional)",
      "Record yourself and listen back",
    ],
  },
  {
    week: 2,
    title: "Smooth Chord Transitions",
    date: "Jan 27, 2026",
    instructions:
      "This week is all about making chord changes feel effortless. Practice the 'one-minute changes' drill: set a timer and switch between two chords as many times as you can in 60 seconds. Track your count each day — you should see improvement! Focus on G-C, C-D, and Em-Am transitions.",
    videoId: "4USGN0mRaGc",
    videoTitle: "Chord Transition Exercises",
    checklist: [
      "One-minute changes: G ↔ C (record count)",
      "One-minute changes: C ↔ D (record count)",
      "One-minute changes: Em ↔ Am (record count)",
      "Practice chord changes with strumming",
      "Play through 'Horse With No Name' (2 chords!)",
    ],
  },
  {
    week: 1,
    title: "Strumming Fundamentals",
    date: "Jan 20, 2026",
    instructions:
      "Welcome to your first week! We're starting with the most important skill: rhythm. Practice the basic down-up strumming pattern on open chords (Em, G, C, D). Use a metronome starting at 70 BPM. Focus on keeping your wrist loose and strumming from the elbow, not just the wrist. Watch the video below for proper technique.",
    videoId: "HIwpU_Kqfik",
    videoTitle: "Strumming Patterns for Beginners",
    checklist: [
      "Down strumming on Em at 70 BPM (5 min)",
      "Down-Up pattern on Em (5 min)",
      "Practice pattern on G, C, D chords",
      "Play Em → G → C → D progression",
      "Practice 15 minutes total daily",
    ],
  },
];

function ChecklistItem({ label }: { label: string }) {
  const [checked, setChecked] = useState(false);
  return (
    <label className={`flex items-start gap-3 cursor-pointer group transition-all duration-300 ${checked ? "opacity-60" : ""}`}>
      <div
        onClick={() => setChecked(!checked)}
        className={`mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
          checked ? "bg-amber-600 border-amber-600" : "border-stone-500 group-hover:border-amber-400"
        }`}
      >
        {checked && <span className="text-white text-xs">✓</span>}
      </div>
      <span className={`text-stone-300 transition-all duration-300 ${checked ? "line-through text-stone-500" : ""}`}>{label}</span>
    </label>
  );
}

export default function Portal() {
  const [expandedWeek, setExpandedWeek] = useState<number>(5);

  return (
    <main className="pt-24 pb-16 px-6 min-h-screen bg-gradient-to-b from-stone-950 to-stone-900">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <p className="text-amber-400 tracking-widest uppercase text-sm mb-2">Student Portal</p>
          <h1 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-playfair)] text-white mb-4">
            Weekly Homework
          </h1>
          <p className="text-stone-400 text-lg">
            Your assignments with video tutorials and practice checklists. Click any week to expand.
          </p>
        </div>

        <div className="space-y-4">
          {assignments.map((a) => (
            <div
              key={a.week}
              className={`border rounded-2xl overflow-hidden transition-all duration-500 ${
                expandedWeek === a.week
                  ? "border-amber-600/50 bg-stone-800/60 shadow-lg shadow-amber-900/10"
                  : "border-stone-700/50 bg-stone-800/30 hover:border-stone-600"
              }`}
            >
              {/* Header */}
              <button
                onClick={() => setExpandedWeek(expandedWeek === a.week ? -1 : a.week)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                    expandedWeek === a.week ? "bg-amber-600 text-white" : "bg-stone-700 text-stone-300"
                  }`}>
                    {a.week}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">Week {a.week}: {a.title}</h3>
                    <p className="text-stone-400 text-sm">{a.date}</p>
                  </div>
                </div>
                <span className={`text-stone-400 text-2xl transition-transform duration-300 ${expandedWeek === a.week ? "rotate-180" : ""}`}>
                  ⌄
                </span>
              </button>

              {/* Content */}
              {expandedWeek === a.week && (
                <div className="px-6 pb-6 space-y-6 animate-fade-in">
                  {/* Instructions */}
                  <div className="bg-stone-900/60 rounded-xl p-5 border border-stone-700/30">
                    <h4 className="text-amber-400 font-semibold mb-2 flex items-center gap-2">📝 Teacher&apos;s Notes</h4>
                    <p className="text-stone-300 leading-relaxed">{a.instructions}</p>
                  </div>

                  {/* Video */}
                  <div>
                    <h4 className="text-amber-400 font-semibold mb-3 flex items-center gap-2">🎬 Reference Video: {a.videoTitle}</h4>
                    <div className="aspect-video rounded-xl overflow-hidden border border-stone-700/30">
                      <iframe
                        src={`https://www.youtube.com/embed/${a.videoId}`}
                        title={a.videoTitle}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                  </div>

                  {/* Checklist */}
                  <div className="bg-stone-900/60 rounded-xl p-5 border border-stone-700/30">
                    <h4 className="text-amber-400 font-semibold mb-4 flex items-center gap-2">✅ Practice Checklist</h4>
                    <div className="space-y-3">
                      {a.checklist.map((item, i) => (
                        <ChecklistItem key={i} label={item} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
