import React, { useState } from 'react';
import { PlusIcon, TrashIcon, SaveIcon } from 'lucide-react';
interface Skill {
  id: number;
  name: string;
  rating: number;
}
const SkillsForm = () => {
  const [skills, setSkills] = useState<Skill[]>([{
    id: 1,
    name: 'Laravel 9',
    rating: 8
  }, {
    id: 2,
    name: 'React',
    rating: 7
  }, {
    id: 3,
    name: 'Node.js',
    rating: 6
  }]);
  const [newSkill, setNewSkill] = useState<Omit<Skill, 'id'>>({
    name: '',
    rating: 5
  });
  // Mock list of available skills for auto-complete
  const availableSkills = ['JavaScript', 'TypeScript', 'React', 'Angular', 'Vue.js', 'Node.js', 'Express', 'Laravel', 'Django', 'Flask', 'Python', 'Java', 'C#', 'PHP', 'Ruby on Rails', 'SQL', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes', 'Git', 'CI/CD', 'HTML', 'CSS', 'Sass', 'Tailwind CSS', 'Bootstrap', 'Material UI'];
  const [filteredSkills, setFilteredSkills] = useState<string[]>([]);
  const handleAddSkill = () => {
    if (newSkill.name) {
      const id = skills.length ? Math.max(...skills.map(s => s.id)) + 1 : 1;
      setSkills([...skills, {
        id,
        ...newSkill
      }]);
      setNewSkill({
        name: '',
        rating: 5
      });
      setFilteredSkills([]);
    }
  };
  const handleRemoveSkill = (id: number) => {
    setSkills(skills.filter(skill => skill.id !== id));
  };
  const handleSkillNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewSkill(prev => ({
      ...prev,
      name: value
    }));
    if (value.length > 0) {
      const filtered = availableSkills.filter(skill => skill.toLowerCase().includes(value.toLowerCase()));
      setFilteredSkills(filtered);
    } else {
      setFilteredSkills([]);
    }
  };
  const handleSelectSkill = (skill: string) => {
    setNewSkill(prev => ({
      ...prev,
      name: skill
    }));
    setFilteredSkills([]);
  };
  const handleRatingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewSkill(prev => ({
      ...prev,
      rating: parseInt(e.target.value)
    }));
  };
  const handleSaveAll = () => {
    // Handle saving all skills
    console.log('Saving skills:', skills);
  };
  return <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Professional Skills</h3>
      {/* List of skills */}
      {skills.length > 0 && <div className="space-y-4 mb-8">
          <h4 className="text-sm font-medium text-gray-700">Added Skills</h4>
          {skills.map(skill => <div key={skill.id} className="flex items-center justify-between p-4 border rounded-md bg-gray-50">
              <div className="flex-1">
                <div className="font-medium">{skill.name}</div>
                <div className="mt-2">
                  <div className="flex items-center">
                    <div className="text-sm text-gray-600 mr-2">
                      Rating: {skill.rating}/10
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 max-w-xs">
                      <div className="bg-indigo-600 h-2.5 rounded-full" style={{
                  width: `${skill.rating * 10}%`
                }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <button type="button" onClick={() => handleRemoveSkill(skill.id)} className="text-red-500 hover:text-red-700 ml-4">
                <TrashIcon size={18} />
              </button>
            </div>)}
        </div>}
      {/* Add new skill form */}
      <div className="border rounded-md p-4 bg-gray-50">
        <h4 className="text-sm font-medium text-gray-700 mb-4">
          Add New Skill
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <label htmlFor="skillName" className="block text-sm font-medium text-gray-700">
              Skill Name
            </label>
            <input type="text" name="skillName" id="skillName" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={newSkill.name} onChange={handleSkillNameChange} placeholder="e.g. JavaScript" autoComplete="off" />
            {filteredSkills.length > 0 && <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md border border-gray-200 max-h-60 overflow-auto">
                {filteredSkills.map((skill, index) => <div key={index} className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectSkill(skill)}>
                    {skill}
                  </div>)}
              </div>}
          </div>
          <div>
            <label htmlFor="rating" className="block text-sm font-medium text-gray-700">
              Rating (1-10): {newSkill.rating}
            </label>
            <input type="range" name="rating" id="rating" min="1" max="10" className="mt-1 block w-full" value={newSkill.rating} onChange={handleRatingChange} />
          </div>
        </div>
        <div className="mt-4">
          <button type="button" onClick={handleAddSkill} className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            <PlusIcon size={16} className="mr-2" />
            Add Skill
          </button>
        </div>
      </div>
      <div className="flex justify-end">
        <button type="button" onClick={handleSaveAll} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          <SaveIcon size={18} className="mr-2" />
          Save All
        </button>
      </div>
    </div>;
};
export default SkillsForm;