import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TextAreaInput from './components/TextAreaInput';
import OutputDisplay from './components/OutputDisplay';
import ToneSelector from './components/ToneSelector';
import Dropdown from './components/Dropdown';
import Button from './components/Button';
import { Tone, Role, Audience, Length } from './types';
import { ROLES, AUDIENCES, LENGTHS } from './constants';
import { rewriteText, detectTone } from './services/geminiService';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDetectingTone, setIsDetectingTone] = useState(false);
  const [detectedTone, setDetectedTone] = useState('');
  
  // Configuration States with new defaults
  const [selectedTone, setSelectedTone] = useState<Tone>(Tone.FRIENDLY);
  const [selectedRole, setSelectedRole] = useState<Role>(Role.EXPERT);
  const [selectedAudience, setSelectedAudience] = useState<Audience>(Audience.GENERAL_PUBLIC);
  const [selectedLength, setSelectedLength] = useState<Length>(Length.SAME_LENGTH);

  useEffect(() => {
    // Debounce tone detection
    if (inputText.trim().length < 20) {
      setDetectedTone('');
      return;
    }

    setIsDetectingTone(true);
    const timerId = setTimeout(() => {
      detectTone(inputText).then(tone => {
        setDetectedTone(tone);
        setIsDetectingTone(false);
      });
    }, 500);

    return () => {
      clearTimeout(timerId);
      setIsDetectingTone(false);
    };
  }, [inputText]);

  const handleRewrite = async () => {
    if (!inputText.trim() || isLoading) {
      return;
    }

    setIsLoading(true);
    setOutputText('');

    try {
      const result = await rewriteText(
        inputText,
        selectedTone,
        selectedRole,
        selectedAudience,
        selectedLength
      );
      setOutputText(result);
    } catch (error) {
      console.error("Failed to rewrite text:", error);
      setOutputText("Sorry, an error occurred while rewriting your text. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setDetectedTone('');
    setSelectedTone(Tone.FRIENDLY);
    setSelectedRole(Role.EXPERT);
    setSelectedAudience(Audience.GENERAL_PUBLIC);
    setSelectedLength(Length.SAME_LENGTH);
  };

  const isRewriteDisabled = !inputText.trim() || isLoading;

  return (
    <div className="bg-black h-screen text-white antialiased flex flex-col">
      <main className="container mx-auto px-4 pt-8 md:pt-12 pb-6 flex-grow flex flex-col">
        <Header />

        <div className="mt-10 max-w-7xl mx-auto flex flex-col gap-8 w-full flex-grow">
          {/* IO Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow min-h-0">
            <TextAreaInput
              id="input-text"
              label="Your Text"
              value={inputText}
              onChange={setInputText}
              placeholder="Start writing or paste your text here..."
              characterCount={inputText.length}
              detectedTone={detectedTone}
              isDetectingTone={isDetectingTone}
            />
            <OutputDisplay text={outputText} isLoading={isLoading} />
          </div>

          {/* Controls */}
          <div className="bg-[#1c1c1e] border border-neutral-800 rounded-2xl p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <ToneSelector
                selectedTone={selectedTone}
                onToneChange={setSelectedTone}
              />
              <Dropdown
                id="role-selector"
                label="Adopt a Role"
                value={selectedRole}
                onChange={(value) => setSelectedRole(value as Role)}
                options={ROLES}
              />
              <Dropdown
                id="audience-selector"
                label="Target Audience"
                value={selectedAudience}
                onChange={(value) => setSelectedAudience(value as Audience)}
                options={AUDIENCES}
              />
              <Dropdown
                id="length-selector"
                label="Adjust Length"
                value={selectedLength}
                onChange={(value) => setSelectedLength(value as Length)}
                options={LENGTHS}
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-center items-center gap-4 mt-2">
            <Button
              onClick={handleRewrite}
              isLoading={isLoading}
              disabled={isRewriteDisabled}
              variant="primary"
              className="w-full max-w-xs text-lg"
            >
              Rewrite
            </Button>
            <Button
              onClick={handleClear}
              isLoading={false}
              disabled={isLoading}
              variant="secondary"
              className="w-32"
            >
              Clear
            </Button>
          </div>
        </div>
      </main>
      <footer className="w-full text-center py-4 px-4 flex-shrink-0">
        <p className="text-neutral-500 text-sm">
          ©2025 <a href="https://discord.gg/Ef4JST9S2E" target="_blank" rel="noopener noreferrer" className="hover:text-white transition underline">The Half Idea</a>. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default App;
