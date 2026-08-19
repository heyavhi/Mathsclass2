import { useState, useEffect } from 'react';
import { Volume2, Mic, ArrowRight, HelpCircle, Trophy, PlayCircle, Star, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TriangularVisual, SquareVisual, CubeVisual, HexagonalVisual } from './components/Visuals';
import { lessonData } from './data';

function App() {
  const [stepIndex, setStepIndex] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0);
  const [showReward, setShowReward] = useState('');
  
  const step = lessonData[stepIndex];
  const isFinished = stepIndex >= lessonData.length;

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.0;
    
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Female')));
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => setIsAudioPlaying(true);
    utterance.onend = () => setIsAudioPlaying(false);
    utterance.onerror = () => setIsAudioPlaying(false);
    
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    // Reset state on step change
    setHintsUsed(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setAttempts(0);
    setIsAudioPlaying(false);
    
    // Stop audio if playing when step changes
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    // Auto-play the script after a tiny delay
    const timer = setTimeout(() => {
      if (isFinished) {
        speakText("Geometric Numbers Mastered! Excellent job.");
        return;
      }
      
      let scriptToRead = step?.audioScript || '';
      if (step?.options && step.options.length > 0) {
        scriptToRead += `. The options are: ${step.options.join(', ')}.`;
      }
      speakText(scriptToRead);
    }, 500);

    return () => clearTimeout(timer);
  }, [stepIndex]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleAudioToggle = () => {
    if (isAudioPlaying) {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      setIsAudioPlaying(false);
    } else {
      let scriptToRead = step.audioScript;
      if (step.options && step.options.length > 0) {
        scriptToRead += `. The options are: ${step.options.join(', ')}.`;
      }
      speakText(scriptToRead);
    }
  };

  const handleNext = () => {
    setStepIndex(prev => prev + 1);
  };

  const handleOptionSelect = (option: string | number) => {
    if (isCorrect) return; // Prevent changing after correct
    
    setSelectedOption(option);
    if (option === step.correctAnswer) {
      setIsCorrect(true);
      speakText(`Excellent! ${step.explanation || ''}`);
      setConsecutiveCorrect(prev => prev + 1);
      if (consecutiveCorrect === 1) {
        setShowReward("Great pattern spotting! 🔥");
        setTimeout(() => setShowReward(''), 3000);
      } else if (consecutiveCorrect === 2) {
        setShowReward("3 in a row! Keep going. 🚀");
        setTimeout(() => setShowReward(''), 3000);
      }
    } else {
      setIsCorrect(false);
      setAttempts(prev => prev + 1);
      setConsecutiveCorrect(0);
    }
  };

  const renderVisual = (concept: string, value: number) => {
    if (value === 0) return null;
    
    const elements = [];
    for (let i = 1; i <= value; i++) {
      let visualComponent;
      switch (concept) {
        case 'triangular': visualComponent = <TriangularVisual n={i} />; break;
        case 'square': visualComponent = <SquareVisual n={i} />; break;
        case 'cube': visualComponent = <CubeVisual n={i} />; break;
        case 'hexagonal': visualComponent = <HexagonalVisual n={i} />; break;
        case 'mixed': 
          visualComponent = (
            <div className="flex gap-4 items-center">
              <TriangularVisual n={i} />
              <SquareVisual n={i} />
              <CubeVisual n={i} />
            </div>
          );
          break;
      }
      
      elements.push(
        <div key={`seq-${i}`} className="flex flex-col items-center transform scale-75 md:scale-100 origin-center -mx-4 md:mx-0">
          {visualComponent}
        </div>
      );
      
      if (i < value) {
         elements.push(<div key={`comma-${i}`} className="text-3xl font-bold text-gray-300 self-center mb-8">,</div>);
      }
    }

    if (step.type === 'question') {
      elements.push(<div key="comma-last" className="text-3xl font-bold text-gray-300 self-center mb-8 mx-2">,</div>);
      elements.push(<div key="question-mark" className="text-5xl font-bold text-bl-indigo self-center mb-8 mx-2">?</div>);
    }

    return (
      <div className="flex flex-wrap items-center justify-center w-full">
        {elements}
      </div>
    );
  };

  if (isFinished) {
    return (
      <div className="min-h-screen bg-bl-bg text-bl-navy font-sans flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border-t-8 border-bl-indigo"
        >
          <Trophy className="w-20 h-20 text-bl-yellow mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Geometric Numbers — Mastered 🎉</h1>
          <div className="space-y-4 mb-8 text-left bg-bl-gray p-6 rounded-2xl">
            <p className="flex justify-between"><span>Accuracy:</span> <span className="font-bold text-bl-green">90%</span></p>
            <p className="flex justify-between"><span>Strongest Concept:</span> <span className="font-bold">Square Numbers</span></p>
            <p className="flex justify-between"><span>Needs Practice:</span> <span className="font-bold text-bl-coral">Hexagonal</span></p>
          </div>
          <button 
            onClick={() => setStepIndex(0)}
            className="w-full bg-bl-indigo text-white py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition"
          >
            Practice Again
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bl-bg text-bl-navy font-sans flex flex-col items-center p-4 md:p-8">
      {/* Top Progress */}
      <div className="w-full max-w-2xl mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-white shadow flex items-center justify-center font-bold text-bl-indigo">
            BL
          </div>
          <span className="font-bold opacity-70">Geometric Numbers</span>
        </div>
        <div className="font-semibold bg-white px-4 py-2 rounded-full shadow-sm text-bl-indigo">
          {stepIndex + 1} / {lessonData.length} Challenges
        </div>
      </div>

      <AnimatePresence mode="wait">
        {showReward && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="fixed top-20 bg-white shadow-lg border-2 border-bl-yellow rounded-full px-6 py-3 font-bold text-bl-navy z-50 flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-bl-yellow" />
            {showReward}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="w-full max-w-2xl flex-1 flex flex-col">
        {/* Main Card */}
        <motion.div 
          key={step.id}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-white rounded-3xl shadow-xl p-6 md:p-10 mb-8 w-full border border-gray-100"
        >
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-2xl md:text-3xl font-bold">{step.title}</h2>
            <button 
              onClick={handleAudioToggle}
              className={`p-3 rounded-full transition-colors flex items-center gap-2 ${isAudioPlaying ? 'bg-bl-indigo text-white' : 'bg-bl-gray text-bl-navy hover:bg-gray-200'}`}
            >
              <Volume2 className="w-6 h-6" />
              <span className="hidden md:inline font-semibold">{isAudioPlaying ? 'Playing...' : 'Listen'}</span>
            </button>
          </div>

          <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
            {step.text}
          </p>

          <div className="bg-bl-gray/30 rounded-2xl mb-8 flex justify-center p-4 min-h-[200px]">
            {renderVisual(step.concept, step.visualValue)}
          </div>

          {step.type === 'teach' && (
            <div className="flex justify-end mt-8">
              <button 
                onClick={handleNext}
                className="bg-bl-indigo text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition flex items-center gap-2 shadow-lg"
              >
                Let's Practice <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}

          {(step.type === 'question' || step.type === 'mastery') && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold bg-bl-gray p-4 rounded-xl">
                {step.question}
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {step.options?.map((opt, idx) => {
                  const isSelected = selectedOption === opt;
                  const isRight = isCorrect === true && isSelected;
                  const isWrong = isCorrect === false && isSelected;
                  
                  return (
                    <button
                      key={idx}
                      onClick={() => handleOptionSelect(opt)}
                      disabled={isCorrect === true}
                      className={`p-5 rounded-2xl text-lg font-bold transition-all border-2 ${
                        isRight 
                          ? 'bg-bl-green text-white border-bl-green shadow-lg scale-105' 
                          : isWrong 
                            ? 'bg-red-50 border-red-200 text-red-500' 
                            : 'bg-white border-gray-200 hover:border-bl-indigo hover:text-bl-indigo text-bl-navy'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Feedback Section */}
              <AnimatePresence>
                {isCorrect !== null && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-6 rounded-2xl ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-orange-50 border border-orange-200'}`}
                  >
                    {isCorrect ? (
                      <div>
                        <h4 className="font-bold text-green-700 text-xl mb-2 flex items-center gap-2">
                          Yes! 🎉 You spotted the pattern.
                        </h4>
                        <p className="text-green-800">{step.explanation}</p>
                        <button 
                          onClick={handleNext}
                          className="mt-4 bg-bl-green text-white px-6 py-3 rounded-full font-bold shadow-md hover:bg-green-600 transition flex items-center gap-2"
                        >
                          Next Challenge <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <h4 className="font-bold text-orange-700 text-xl mb-2">
                          {attempts > 2 ? "Let's look at it another way." : "Almost! Let's think about the rule."}
                        </h4>
                        <p className="text-orange-800">
                          {attempts === 1 && "Look at how the dots are growing."}
                          {attempts === 2 && (step.hint1 || "Try to find the difference between the numbers.")}
                          {attempts > 2 && (step.hint2 || "Watch the animation closely again.")}
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </motion.div>

        {/* AI Tutor Actions */}
        {(step.type === 'question' || step.type === 'mastery') && !isCorrect && (
          <div className="flex flex-wrap gap-3 justify-center">
            <button 
              onClick={() => setHintsUsed(h => h + 1)}
              className="flex items-center gap-2 bg-white text-bl-indigo px-5 py-3 rounded-full font-semibold shadow hover:bg-gray-50 transition border border-gray-100"
            >
              <HelpCircle className="w-5 h-5" /> Give me a hint
            </button>
            <button className="flex items-center gap-2 bg-white text-bl-navy px-5 py-3 rounded-full font-semibold shadow hover:bg-gray-50 transition border border-gray-100">
              <PlayCircle className="w-5 h-5 text-bl-coral" /> Show visually
            </button>
            <button className="flex items-center gap-2 bg-white text-bl-navy px-5 py-3 rounded-full font-semibold shadow hover:bg-gray-50 transition border border-gray-100">
              <Mic className="w-5 h-5 text-bl-indigo" /> Answer with voice
            </button>
          </div>
        )}

        {/* Hint Display */}
        {hintsUsed > 0 && !isCorrect && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 bg-bl-yellow/20 border border-bl-yellow rounded-2xl p-6 text-bl-navy"
          >
            <h4 className="font-bold text-lg mb-2 flex items-center gap-2"><Star className="w-5 h-5 text-yellow-600"/> Hint {hintsUsed}</h4>
            <p className="text-lg">{hintsUsed === 1 ? step.hint1 : step.hint2}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

export default App;
