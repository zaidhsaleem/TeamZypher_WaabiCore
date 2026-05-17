import { useState, useRef, useCallback } from 'react';

export const useAudioEngine = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [rawAudioFreq, setRawAudioFreq] = useState(0);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyzerRef = useRef<AnalyserNode | null>(null);
  const recognitionRef = useRef<any>(null); // Added Web Speech API reference

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setIsRecording(true);
      setTranscript(''); // Clear the old transcript

      // 1. Web Audio API for the 3D Sphere Visualizer (This handles the shape warping)
      audioContextRef.current = new AudioContext();
      analyzerRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(stream);
      source.connect(analyzerRef.current);
      
      const extractFreq = () => {
        if (!analyzerRef.current) return;
        const dataArray = new Uint8Array(analyzerRef.current.frequencyBinCount);
        analyzerRef.current.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
        setRawAudioFreq(avg);
        if (isRecording) requestAnimationFrame(extractFreq);
      };
      extractFreq();

      // 2. Google Chrome's Built-in Speech Recognition (Free, no API keys needed!)
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;

        recognitionRef.current.onresult = (event: any) => {
          let currentTranscript = '';
          for (let i = 0; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript;
          }
          setTranscript(currentTranscript);
        };

        recognitionRef.current.start();
      } else {
        setTranscript("Speech recognition not supported in this browser. Please use Chrome.");
      }

    } catch (err) {
      console.error("Mic access denied or error:", err);
    }
  }, [isRecording]);

  const stopRecording = useCallback(() => {
    setIsRecording(false);
    audioContextRef.current?.close();
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  }, []);

  return { isRecording, startRecording, stopRecording, transcript, rawAudioFreq };
};