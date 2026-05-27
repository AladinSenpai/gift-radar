import { QUIZ_STEPS } from "../data";

export default function QuizWizard({ stepIndex, answers, onSelect, onToggleTag, onBudget, onBudgetInput, onPrev, onNext, onSubmit }) {
  const stepDef = QUIZ_STEPS[stepIndex];
  const val = answers[stepDef.id];
  const progress = ((stepIndex + 1) / 6) * 100;

  const showNext = stepDef.type === 'multi-groups';
  const showSubmit = stepDef.type === 'budget';

  return (
    <div className="quiz-container card quiz-card">
      <div className="quiz-progress">
        <span className="progress-text">Step {stepIndex + 1} of 6</span>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="quiz-question">{stepDef.title}</div>
      <div className="quiz-hint">{stepDef.hint}</div>

      {/* Single select */}
      {stepDef.type === 'single' && (() => {
        let options = stepDef.options;
        if (stepDef.id === '1b') options = options[answers['1a']] || [];
        return (
          <div className={`grid-options${stepDef.cols === 2 ? ' cols-2' : ''}`}>
            {options.map(opt => {
              const isSelected = val === opt.id;
              return (
                <div
                  key={opt.id}
                  className={`option-card${isSelected ? ' selected' : ''}`}
                  onClick={() => onSelect(stepDef.id, opt.id)}
                >
                  {opt.icon
                    ? <i className={`fa-solid ${opt.icon}`}></i>
                    : <i className="fa-solid fa-check" style={{ opacity: isSelected ? 1 : 0 }}></i>
                  }
                  <span>{opt.label}</span>
                  {opt.sub && <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 4 }}>{opt.sub}</div>}
                </div>
              );
            })}
          </div>
        );
      })()}

      {/* Multi-select groups */}
      {stepDef.type === 'multi-groups' && stepDef.groups.map(g => (
        <div key={g.title} className="tag-group">
          <div className="tag-group-title">{g.title}</div>
          <div className="tags-container">
            {g.tags.map(tag => (
              <button
                key={tag}
                className={`tag-pill${val.includes(tag) ? ' selected' : ''}`}
                onClick={() => onToggleTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      ))}

      {/* Budget */}
      {stepDef.type === 'budget' && (
        <>
          <div className="budget-presets">
            {[25, 50, 100, 200].map(amt => (
              <button
                key={amt}
                className={`btn${val === amt ? ' btn-primary' : ' btn-secondary'}`}
                onClick={() => onBudget(amt)}
              >
                ${amt}
              </button>
            ))}
          </div>
          <div className="budget-input-wrapper">
            <i className="fa-solid fa-dollar-sign"></i>
            <input
              type="number"
              id="budget-input"
              className="budget-input"
              placeholder="Custom amount"
              value={val || ''}
              onChange={onBudgetInput}
            />
          </div>
        </>
      )}

      <div className="quiz-actions">
        <button className="btn btn-ghost" onClick={onPrev}>
          <i className="fa-solid fa-arrow-left"></i> Back
        </button>
        {showNext && (
          <button className="btn btn-primary" onClick={onNext}>
            Continue <i className="fa-solid fa-arrow-right"></i>
          </button>
        )}
        {showSubmit && (
          <button className="btn btn-primary" onClick={onSubmit}>
            Find Matches <i className="fa-solid fa-magnifying-glass"></i>
          </button>
        )}
      </div>
    </div>
  );
}
