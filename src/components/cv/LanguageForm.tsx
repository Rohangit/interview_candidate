import React, { useState } from 'react';
import { PlusIcon, TrashIcon, SaveIcon } from 'lucide-react';
interface Language {
  id: number;
  name: string;
  rating: number;
}
const LanguageForm = () => {
  const [languages, setLanguages] = useState<Language[]>([{
    id: 1,
    name: 'English',
    rating: 8
  }, {
    id: 2,
    name: 'French',
    rating: 5
  }]);
  const [newLanguage, setNewLanguage] = useState<Omit<Language, 'id'>>({
    name: '',
    rating: 5
  });
  // Mock list of available languages for auto-complete
  const availableLanguages = ['English', 'French', 'Spanish', 'German', 'Italian', 'Portuguese', 'Russian', 'Japanese', 'Chinese', 'Korean', 'Arabic', 'Hindi', 'Bengali', 'Urdu', 'Swahili', 'Dutch', 'Swedish', 'Norwegian', 'Finnish', 'Danish', 'Greek', 'Turkish', 'Polish', 'Czech', 'Hungarian'];
  const [filteredLanguages, setFilteredLanguages] = useState<string[]>([]);
  const handleAddLanguage = () => {
    if (newLanguage.name) {
      const id = languages.length ? Math.max(...languages.map(l => l.id)) + 1 : 1;
      setLanguages([...languages, {
        id,
        ...newLanguage
      }]);
      setNewLanguage({
        name: '',
        rating: 5
      });
      setFilteredLanguages([]);
    }
  };
  const handleRemoveLanguage = (id: number) => {
    setLanguages(languages.filter(language => language.id !== id));
  };
  const handleLanguageNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNewLanguage(prev => ({
      ...prev,
      name: value
    }));
    if (value.length > 0) {
      const filtered = availableLanguages.filter(language => language.toLowerCase().includes(value.toLowerCase()));
      setFilteredLanguages(filtered);
    } else {
      setFilteredLanguages([]);
    }
  };
  const handleSelectLanguage = (language: string) => {
    setNewLanguage(prev => ({
      ...prev,
      name: language
    }));
    setFilteredLanguages([]);
  };
  const handleRatingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewLanguage(prev => ({
      ...prev,
      rating: parseInt(e.target.value)
    }));
  };
  const handleSaveAll = () => {
    // Handle saving all languages
    console.log('Saving languages:', languages);
  };
  return <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">
        Language Proficiency
      </h3>
      {/* List of languages */}
      {languages.length > 0 && <div className="space-y-4 mb-8">
          <h4 className="text-sm font-medium text-gray-700">Added Languages</h4>
          {languages.map(language => <div key={language.id} className="flex items-center justify-between p-4 border rounded-md bg-gray-50">
              <div className="flex-1">
                <div className="font-medium">{language.name}</div>
                <div className="mt-2">
                  <div className="flex items-center">
                    <div className="text-sm text-gray-600 mr-2">
                      Proficiency: {language.rating}/10
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5 max-w-xs">
                      <div className="bg-indigo-600 h-2.5 rounded-full" style={{
                  width: `${language.rating * 10}%`
                }}></div>
                    </div>
                  </div>
                </div>
              </div>
              <button type="button" onClick={() => handleRemoveLanguage(language.id)} className="text-red-500 hover:text-red-700 ml-4">
                <TrashIcon size={18} />
              </button>
            </div>)}
        </div>}
      {/* Add new language form */}
      <div className="border rounded-md p-4 bg-gray-50">
        <h4 className="text-sm font-medium text-gray-700 mb-4">
          Add New Language
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <label htmlFor="languageName" className="block text-sm font-medium text-gray-700">
              Language Name
            </label>
            <input type="text" name="languageName" id="languageName" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" value={newLanguage.name} onChange={handleLanguageNameChange} placeholder="e.g. English" autoComplete="off" />
            {filteredLanguages.length > 0 && <div className="absolute z-10 mt-1 w-full bg-white shadow-lg rounded-md border border-gray-200 max-h-60 overflow-auto">
                {filteredLanguages.map((language, index) => <div key={index} className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectLanguage(language)}>
                    {language}
                  </div>)}
              </div>}
          </div>
          <div>
            <label htmlFor="rating" className="block text-sm font-medium text-gray-700">
              Proficiency (1-10): {newLanguage.rating}
            </label>
            <input type="range" name="rating" id="rating" min="1" max="10" className="mt-1 block w-full" value={newLanguage.rating} onChange={handleRatingChange} />
          </div>
        </div>
        <div className="mt-4">
          <button type="button" onClick={handleAddLanguage} className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
            <PlusIcon size={16} className="mr-2" />
            Add Language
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
export default LanguageForm;