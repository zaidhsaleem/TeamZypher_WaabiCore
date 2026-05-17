'use client';
import { useState, useEffect } from 'react';
import AudioVisualizer from '@/components/AudioVisualizer';
import { useAudioEngine } from '@/hooks/useAudioEngine';
import { Mic, Square, BrainCircuit, Activity, Heart } from 'lucide-react';

// --- NEW: Vocabulary & Encouragement Data ---
const EXERCISE_PHRASES = [
  "I want an apple",
  "Good morning",
  "How are you",
  "Thank you very much",
  "I need some water"
];

const ENCOURAGEMENT_MESSAGES = [
  "You're doing great, take your time.",
  "Deep breath, you've got this.",
  "Keep going, I'm listening.",
  "Excellent effort!",
  "Almost there!"
];
// --------------------------------------------

export default function TherapySession() {
  const { isRecording, startRecording, stopRecording, transcript, rawAudioFreq } = useAudioEngine();
  
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [encouragement, setEncouragement] = useState("Ready when you are.");
  const [repairedText, setRepairedText] = useState('');
  const [clinicalData, setClinicalData] = useState<{ accuracy_score: number; phoneme_notes: string[] } | null>(null);

  // Live Encouragement Logic
  useEffect(() => {
    if (isRecording && transcript.length > 0) {
      const randomMsg = ENCOURAGEMENT_MESSAGES[Math.floor(Math.random() * ENCOURAGEMENT_MESSAGES.length)];
      setEncouragement(randomMsg);
    } else if (!isRecording) {
      setEncouragement("Ready when you are.");
    }
  }, [transcript, isRecording]);

  const handleProcessSpeech = async () => {
    stopRecording();
    setEncouragement("Processing your speech...");
    setRepairedText("Processing via Neural Engine...");
    setClinicalData(null);

    const targetWord = EXERCISE_PHRASES[currentPhraseIndex];

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          transcript: transcript,
          targetWord: targetWord 
        })
      });

      const data = await response.json();
      setRepairedText(data.repairedText);
      setClinicalData(data.clinicalData);

      // Move to the next phrase
      setCurrentPhraseIndex((prev) => (prev + 1) % EXERCISE_PHRASES.length);

    } catch (error) {
      console.error("Failed to process speech:", error);
      setRepairedText("Error connecting to engine.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 p-6 grid grid-cols-12 gap-6 max-w-[1600px] mx-auto">
      
      {/* Left Panel */}
      <div className="col-span-3 flex flex-col gap-4">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
          
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Heart size={80} className="text-blue-500" />
          </div>

          <h2 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-2">Current Exercise</h2>
          
          <p className="text-slate-600 mb-4 text-lg">Target Phrase:</p>
          <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl mb-6">
            <p className="text-blue-700 font-bold text-xl text-center">
              "{EXERCISE_PHRASES[currentPhraseIndex]}"
            </p>
          </div>
          
          <div className="flex gap-4">
            {!isRecording ? (
              <button onClick={startRecording} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-colors font-semibold shadow-md shadow-blue-100">
                <Mic size={20} /> Start Session
              </button>
            ) : (
              <button onClick={handleProcessSpeech} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-colors font-semibold animate-pulse shadow-md shadow-red-100">
                <Square size={20} /> Stop & Process
              </button>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex-1 flex flex-col">
          <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase flex items-center gap-2 mb-4">
            <Activity size={16} className="text-blue-500"/> Raw Audio Stream
          </h3>
          <p className="text-lg font-mono text-slate-600 leading-relaxed flex-1">
            {transcript || "Awaiting neural input..."}
          </p>
          
          <div className={`mt-4 p-3 rounded-lg text-sm font-medium text-center transition-all ${isRecording ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-50 text-slate-400'}`}>
            {encouragement}
          </div>
        </div>
      </div>

      {/* Center Panel (Visualizer) */}
      <div className="col-span-6 rounded-3xl border border-slate-200 bg-white relative flex items-center justify-center shadow-inner overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-50 to-slate-200 pointer-events-none" />
        <div className="w-full h-full z-10">
           <AudioVisualizer audioFreq={isRecording ? rawAudioFreq : 0} />
        </div>
        {isRecording && (
          <div className="absolute top-6 right-6 bg-red-50 border border-red-200 text-red-600 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase flex items-center gap-3 z-20 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span> Live Stream
          </div>
        )}
      </div>

      {/* Right Panel (Insights) */}
      <div className="col-span-3 flex flex-col gap-4">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
           <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase flex items-center gap-2 mb-4">
             <BrainCircuit size={16} className="text-purple-500"/> Nasiko Repair Agent
           </h3>
           <p className="text-2xl text-slate-800 font-semibold">{repairedText || "Awaiting processing..."}</p>
        </div>

        {clinicalData && (
          <div className="bg-white p-6 rounded-3xl border border-slate-100 border-t-4 border-t-purple-500 shadow-sm flex-1">
            <h3 className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-6">Gemini Evaluation</h3>
            <div className="mb-8">
              <span className="text-sm text-slate-500">Accuracy Score</span>
              <div className="text-5xl font-black text-blue-600">{clinicalData.accuracy_score}%</div>
            </div>
            <div>
              <span className="text-sm text-slate-500 mb-3 block">Phoneme Analysis</span>
              <ul className="space-y-3">
                {clinicalData.phoneme_notes.map((note, i) => (
                  <li key={i} className="bg-slate-50 border border-slate-100 p-3 rounded-xl text-sm text-slate-700 flex items-start gap-2">
                    <span className="text-purple-500 mt-0.5">•</span> {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}