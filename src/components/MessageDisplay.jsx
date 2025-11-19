function MessageDisplay({ language }) {
    // "База даних" перекладів
    const translations = {
      ua: {
        greeting: "Привіт, Світе!",
        description: "Це приклад того, як React керує станом компонентів.",
        quote: "Знання — це сила."
      },
      en: {
        greeting: "Hello, World!",
        description: "This is an example of how React manages component state.",
        quote: "Knowledge is power."
      },
      de: {
        greeting: "Hallo, Welt!",
        description: "Dies ist ein Beispiel dafür, wie React den Komponentenstatus verwaltet.",
        quote: "Wissen ist Macht."
      },
      jp: {
        greeting: "こんにちは世界！",
        description: "これは、Reactがコンポーネントの状態を管理する方法の例です。",
        quote: "知識は力なり。"
      }
    };
  
    // Отримуємо контент для поточної мови
    const content = translations[language];
  
    return (
      <div className="message-card">
        <h2>{content.greeting}</h2>
        <p className="description">{content.description}</p>
        <div className="quote-box">
          <em>{content.quote}</em>
        </div>
      </div>
    );
  }
  
  export default MessageDisplay;