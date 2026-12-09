import { useState } from 'react';
import Header from './components/Header';
import FeedbackForm from './components/FeedbackForm';
import { uiText } from './config/formConfig';
import './App.css';

const LANG_STORAGE_KEY = 'ska_canteen_feedback_lang';

function getInitialLang() {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  return stored === 'hi' ? 'hi' : 'en';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const t = uiText[lang];

  const toggleLang = () => {
    const next = lang === 'en' ? 'hi' : 'en';
    setLang(next);
    window.localStorage.setItem(LANG_STORAGE_KEY, next);
  };

  return (
    <div className="app">
      <Header lang={lang} onToggleLang={toggleLang} />

      <main className="app-main">
        <div className="app-container">
          <p className="app-intro">{t.intro}</p>
          <p className="app-anonymous-note">{t.anonymousNote}</p>

          <FeedbackForm lang={lang} />
        </div>
      </main>

      <footer className="app-footer">
        <p>{t.footerText}</p>
      </footer>
    </div>
  );
}
