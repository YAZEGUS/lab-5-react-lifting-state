import { useState } from 'react';
import LanguageSelector from './LanguageSelector';
import MessageDisplay from './MessageDisplay';
import Header from './Header';

function LanguageDashboard() {
  const [language, setLanguage] = useState('ua');

  // 2. Callback-функція для зміни стану
  const handleLanguageChange = (langCode) => {
    setLanguage(langCode);
  };

  return (
    <div className="dashboard">
      <Header title="Лабораторна робота 5" />
      
      <div className="content-wrapper">
        {/* Передаємо стан і функцію зміни*/}
        <LanguageSelector 
          currentLanguage={language} 
          onLanguageChange={handleLanguageChange} 
        />
        
        <div className="divider"></div>

        {/* Передаємо стан для відображення */}
        <MessageDisplay language={language} />
      </div>
    </div>
  );
}

export default LanguageDashboard;