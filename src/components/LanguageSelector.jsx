function LanguageSelector({ currentLanguage, onLanguageChange }) {
    const languages = [
      { code: 'ua', label: '🇺🇦 Українська' },
      { code: 'en', label: '🇺🇸 English' },
      { code: 'de', label: '🇩🇪 Deutsch' },
      { code: 'jp', label: '🇯🇵 日本語' }
    ];
  
    return (
      <div className="selector-container">
        <label>Оберіть мову інтерфейсу:</label>
        <div className="button-group">
          {languages.map((lang) => (
            <button
              key={lang.code}
              // Якщо код мови збігається з поточним -> робимо кнопку активною
              className={currentLanguage === lang.code ? 'active' : ''}
              onClick={() => onLanguageChange(lang.code)}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
    );
  }
  
  export default LanguageSelector;