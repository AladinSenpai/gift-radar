import { useState, useEffect } from "react";
import { QUIZ_STEPS, executeAlgorithm } from "./data";
import TrendingSection from "./components/TrendingSection";
import QuizWizard from "./components/QuizWizard";
import Results from "./components/Results";
import Modal from "./components/Modal";

const INITIAL_ANSWERS = { '1a': null, '1b': null, '2': null, '3': null, '4': [], '5': null, '6': null };
const LOADER_TEXTS = [
  "Analyzing recipient's profile...",
  "Filtering out previously given gifts...",
  "Curating top trending 2026 products..."
];

export default function App() {
  const [view, setView] = useState('home'); // home | quiz | loader | results
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);
  const [matches, setMatches] = useState([]);
  const [loaderText, setLoaderText] = useState(LOADER_TEXTS[0]);
  const [modal, setModal] = useState(null); // { type } or { product }

  function resetApp() {
    setView('home');
    setStepIndex(0);
    setAnswers(INITIAL_ANSWERS);
    setMatches([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startQuiz() {
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function selectOption(stepId, value) {
    const newAnswers = { ...answers, [stepId]: value };
    setAnswers(newAnswers);
    // Auto-advance for single-select
    if (QUIZ_STEPS[stepIndex].type === 'single') {
      setTimeout(() => {
        setStepIndex(i => i + 1);
      }, 300);
    }
  }

  function toggleTag(tag) {
    const arr = [...answers['4']];
    const idx = arr.indexOf(tag);
    if (idx > -1) arr.splice(idx, 1);
    else arr.push(tag);
    setAnswers({ ...answers, '4': arr });
  }

  function setBudget(amount) {
    setAnswers({ ...answers, '6': amount });
  }

  function onBudgetInput(e) {
    const val = parseInt(e.target.value, 10);
    setAnswers({ ...answers, '6': isNaN(val) ? null : val });
  }

  function prevStep() {
    if (stepIndex > 0) {
      setStepIndex(i => i - 1);
    } else {
      resetApp();
    }
  }

  function nextStep() {
    const stepDef = QUIZ_STEPS[stepIndex];
    const val = answers[stepDef.id];
    if (stepDef.type === 'multi-groups' && val.length === 0) {
      alert("Please select at least one interest.");
      return;
    }
    if (val === null) return;
    setStepIndex(i => i + 1);
  }

  function submitQuiz() {
    if (!answers['6']) {
      alert("Please enter a budget.");
      return;
    }
    setView('loader');
    setLoaderText(LOADER_TEXTS[0]);

    let tIdx = 0;
    const tInterval = setInterval(() => {
      tIdx++;
      if (tIdx < LOADER_TEXTS.length) setLoaderText(LOADER_TEXTS[tIdx]);
    }, 700);

    setTimeout(() => {
      clearInterval(tInterval);
      const results = executeAlgorithm(answers);
      setMatches(results);
      setView('results');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2100);
  }

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="logo" onClick={resetApp} style={{ cursor: 'pointer' }}>
            <i className="fa-solid fa-radar"></i>
            <span>Gift Radar</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="container">

          {/* HOME */}
          {view === 'home' && (
            <div id="view-home">
              <div className="hero">
                <h1>Find the <span>Perfect Gift</span><br />in Seconds</h1>
                <p>Answer a few quick questions and our smart engine will curate the ideal recommendations tailored exactly to them.</p>
                <button className="btn btn-primary" style={{ fontSize: '1.125rem', padding: '16px 32px' }} onClick={startQuiz}>
                  <i className="fa-solid fa-wand-magic-sparkles"></i> Launch Smart Radar
                </button>
              </div>
              <TrendingSection />
            </div>
          )}

          {/* QUIZ */}
          {view === 'quiz' && (
            <QuizWizard
              stepIndex={stepIndex}
              answers={answers}
              onSelect={selectOption}
              onToggleTag={toggleTag}
              onBudget={setBudget}
              onBudgetInput={onBudgetInput}
              onPrev={prevStep}
              onNext={nextStep}
              onSubmit={submitQuiz}
            />
          )}

          {/* LOADER */}
          {view === 'loader' && (
            <div className="loader-view">
              <div className="spinner"></div>
              <div className="loader-text">{loaderText}</div>
            </div>
          )}

          {/* RESULTS */}
          {view === 'results' && matches.length > 0 && (
            <Results
              matches={matches}
              budget={answers['6']}
              onOpenSpecs={product => setModal({ product })}
              onReset={resetApp}
            />
          )}

        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-links">
            {['about','contact','privacy','terms','disclosure'].map(t => (
              <a key={t} onClick={() => setModal({ type: t })} style={{ cursor: 'pointer' }}>
                {t.charAt(0).toUpperCase() + t.slice(1).replace(/([A-Z])/g, ' $1')}
              </a>
            ))}
          </div>
          <p className="footer-copy">© 2026 Gift Radar. Crafted with precision for seamless gifting.</p>
        </div>
      </footer>

      {modal && (
        <Modal
          type={modal.type}
          product={modal.product}
          onClose={() => setModal(null)}
        />
      )}
    </>
  );
}
