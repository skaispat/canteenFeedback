import { useState } from 'react';
import Header from './components/Header';
import FeedbackForm from './components/FeedbackForm';
import ReviewsView from './components/ReviewsView';
import { uiText } from './config/formConfig';
import './App.css';

const LANG_STORAGE_KEY = 'ska_canteen_feedback_lang';

function getInitialLang() {
  if (typeof window === 'undefined') return 'hi';
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  return stored === 'en' ? 'en' : 'hi';
}

export default function App() {
  const [lang, setLang] = useState(getInitialLang);
  const [showReviews, setShowReviews] = useState(false);
  const t = uiText[lang];

  const toggleLang = () => {
    const next = lang === 'en' ? 'hi' : 'en';
    setLang(next);
    window.localStorage.setItem(LANG_STORAGE_KEY, next);
  };

  return (
    <div className="app">
      <Header
        lang={lang}
        onToggleLang={toggleLang}
        showReviews={showReviews}
        onToggleReviews={() => setShowReviews((prev) => !prev)}
      />

      <main className="app-main">
        <div className="app-container">
          {showReviews ? (
            <ReviewsView lang={lang} onBack={() => setShowReviews(false)} />
          ) : (
            <>
              <p className="app-intro">{t.intro}</p>
              <p className="app-anonymous-note">{t.anonymousNote}</p>

              <FeedbackForm lang={lang} />
            </>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>{t.footerText}</p>
      </footer>
    </div>
  );
}
