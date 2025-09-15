import React, { useEffect, useState, useRef } from 'react';
import Webcam from 'react-webcam';
import { MicIcon, VideoIcon, VideoOffIcon, MicOffIcon, ArrowLeftIcon } from 'lucide-react';
import PracticeModeSelection from '../components/practice/PracticeModeSelection';
const Practice = () => {
  const [selectedMode, setSelectedMode] = useState<string | null>(null);
  const webcamRef = useRef<Webcam>(null);
  const [isWebcamEnabled, setIsWebcamEnabled] = useState(true);
  const [isMicEnabled, setIsMicEnabled] = useState(true);
  const [aiMessage, setAiMessage] = useState("Hello! I'm your AI interview assistant. I'm here to help you practice for your interviews. Let's get started!");
  // Audio visualization animation
  const [audioLevel, setAudioLevel] = useState(0);
  // Simulate changing audio levels for the AI visualization
  useEffect(() => {
    const interval = setInterval(() => {
      if (aiMessage) {
        setAudioLevel(Math.random() * 50 + 10);
      } else {
        setAudioLevel(0);
      }
    }, 100);
    return () => clearInterval(interval);
  }, [aiMessage]);
  const toggleWebcam = () => {
    setIsWebcamEnabled(!isWebcamEnabled);
  };
  const toggleMic = () => {
    setIsMicEnabled(!isMicEnabled);
  };
  const handleSelectMode = (mode: string) => {
    setSelectedMode(mode);
  };
  const handleBackToModes = () => {
    setSelectedMode(null);
  };
  return <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">
        Interview Practice
      </h1>
      {selectedMode ? <>
          <div className="flex items-center mb-4">
            <button onClick={handleBackToModes} className="flex items-center text-indigo-600 hover:text-indigo-800 transition-colors">
              <ArrowLeftIcon size={16} className="mr-1" />
              Back to Practice Modes
            </button>
            <span className="ml-4 text-lg font-medium text-gray-700">
              {selectedMode}
            </span>
          </div>
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Webcam Preview */}
                <div className="bg-gray-900 rounded-lg overflow-hidden aspect-video flex items-center justify-center">
                  {isWebcamEnabled ? <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" className="w-full h-full object-cover" /> : <div className="text-white text-center p-4">
                      <VideoOffIcon size={48} className="mx-auto mb-2" />
                      <p>Camera is turned off</p>
                    </div>}
                </div>
                {/* AI Voice Agent View */}
                <div className="bg-gray-100 rounded-lg p-6 flex flex-col">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    AI Interview Assistant
                  </h3>
                  <div className="flex-1 mb-4">
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <p className="text-gray-800">{aiMessage}</p>
                    </div>
                  </div>
                  {/* Audio Visualization */}
                  <div className="h-16 bg-gray-200 rounded-lg overflow-hidden mb-4">
                    <div className="h-full w-full flex items-center justify-center">
                      {[...Array(20)].map((_, i) => <div key={i} className="w-1 mx-0.5 bg-indigo-500 rounded-full" style={{
                    height: `${Math.sin(i / 3) * audioLevel + 10}%`,
                    transition: 'height 0.1s ease-in-out'
                  }} />)}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    {isMicEnabled ? 'Microphone is active' : 'Microphone is muted'}
                  </div>
                </div>
              </div>
              {/* Controls */}
              <div className="mt-6 flex justify-center space-x-4">
                <button onClick={toggleWebcam} className={`p-3 rounded-full ${isWebcamEnabled ? 'bg-indigo-600 text-white' : 'bg-gray-300 text-gray-700'}`}>
                  {isWebcamEnabled ? <VideoIcon size={24} /> : <VideoOffIcon size={24} />}
                </button>
                <button onClick={toggleMic} className={`p-3 rounded-full ${isMicEnabled ? 'bg-indigo-600 text-white' : 'bg-gray-300 text-gray-700'}`}>
                  {isMicEnabled ? <MicIcon size={24} /> : <MicOffIcon size={24} />}
                </button>
              </div>
            </div>
          </div>
        </> : <PracticeModeSelection onSelectMode={handleSelectMode} />}
    </div>;
};
export default Practice;