import React from 'react';
import { MicIcon, CodeIcon, UsersIcon, PuzzleIcon, GlobeIcon, ChevronRightIcon } from 'lucide-react';
interface PracticeModeSelectionProps {
  onSelectMode: (mode: string) => void;
}
const PracticeModeSelection: React.FC<PracticeModeSelectionProps> = ({
  onSelectMode
}) => {
  const practiceTypes = [{
    id: 'speaking',
    title: 'Speaking Interview Practice',
    description: 'Practice your verbal communication skills, articulation, and confidence in answering common interview questions.',
    icon: <MicIcon size={32} className="text-indigo-600" />,
    color: 'bg-indigo-50 border-indigo-200',
    hoverColor: 'hover:bg-indigo-100'
  }, {
    id: 'technical',
    title: 'Technical Interview Practice',
    description: 'Prepare for coding challenges, system design questions, and technical knowledge assessments.',
    icon: <CodeIcon size={32} className="text-blue-600" />,
    color: 'bg-blue-50 border-blue-200',
    hoverColor: 'hover:bg-blue-100'
  }, {
    id: 'teamwork',
    title: 'Teamwork Practice',
    description: 'Develop responses to questions about collaboration, conflict resolution, and working in team environments.',
    icon: <UsersIcon size={32} className="text-green-600" />,
    color: 'bg-green-50 border-green-200',
    hoverColor: 'hover:bg-green-100'
  }, {
    id: 'problem-solving',
    title: 'Problem Solving Practice',
    description: 'Enhance your analytical thinking and approach to solving complex problems during interviews.',
    icon: <PuzzleIcon size={32} className="text-amber-600" />,
    color: 'bg-amber-50 border-amber-200',
    hoverColor: 'hover:bg-amber-100'
  }, {
    id: 'country',
    title: 'Country Knowledge Practice',
    description: 'Prepare for questions about cultural fit, local regulations, and country-specific work environments.',
    icon: <GlobeIcon size={32} className="text-purple-600" />,
    color: 'bg-purple-50 border-purple-200',
    hoverColor: 'hover:bg-purple-100'
  }];
  return <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-medium text-gray-900 mb-6">
        Select a Practice Mode
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {practiceTypes.map(type => <div key={type.id} onClick={() => onSelectMode(type.title)} className={`border rounded-lg p-6 ${type.color} ${type.hoverColor} cursor-pointer transition-colors duration-200 flex flex-col h-full`}>
            <div className="flex items-start justify-between">
              <div className="p-2 rounded-full bg-white shadow-sm">
                {type.icon}
              </div>
              <ChevronRightIcon size={20} className="text-gray-400" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              {type.title}
            </h3>
            <p className="mt-2 text-sm text-gray-600 flex-grow">
              {type.description}
            </p>
            <button className="mt-4 w-full py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500" onClick={e => {
          e.stopPropagation();
          onSelectMode(type.title);
        }}>
              Start Practice
            </button>
          </div>)}
      </div>
    </div>;
};
export default PracticeModeSelection;