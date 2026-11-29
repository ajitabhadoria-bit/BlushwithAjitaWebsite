import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { WaButton } from './ui.jsx';

// Highest total score wins; ties go to the result listed first.
function pickResult(tool, answers, bonus) {
  const totals = Object.fromEntries(Object.keys(tool.results).map((k) => [k, 0]));
  answers.forEach((optIndex, qi) => {
    const scores = tool.questions[qi].options[optIndex]?.scores || {};
    for (const [k, v] of Object.entries(scores)) totals[k] = (totals[k] || 0) + v;
  });
  for (const [k, v] of Object.entries(bonus || {})) totals[k] = (totals[k] || 0) + v;
  return Object.keys(tool.results).reduce((best, k) => (totals[k] > totals[best] ? k : best));
}

export function ResultCard({ tool, resultKey, extra, onRetake, compact }) {
  const r = tool.results[resultKey];
  const msg = `Hi Ajita! I tried the ${tool.name} on your website. My result: ${r.title}. I'd love your advice.`;
  return (
    <div className="result-card" aria-live="polite">
      <p className="eyebrow">Your result</p>
      <h3 className="result-title">{r.title}</h3>
      <p className="result-summary">{r.summary}</p>
      {extra}
      {r.swatches && (
        <ul className="swatches" aria-label="Recommended shades">
          {r.swatches.map(([name, hex]) => (
            <li key={name}><span className="swatch" style={{ background: hex }} />{name}</li>
          ))}
        </ul>
      )}
      {!compact && r.sections && (
        <div className="result-sections">
          {r.sections.map(([h, items]) => (
            <div key={h}>
              <h4>{h}</h4>
              <ul className="ticks">{items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      )}
      {compact && r.sections && (
        <ul className="ticks">{r.sections[0][1].map((i) => <li key={i}>{i}</li>)}</ul>
      )}
      <div className="btn-row">
        <WaButton text={msg}>Ask Ajita on WhatsApp</WaButton>
        <button type="button" className="btn btn-outline" onClick={onRetake}>Retake</button>
        <Link className="btn btn-link" to="/beauty-tools">More free tools →</Link>
      </div>
      <p className="form-note">General guidance only, not medical advice. For skin concerns, please see a dermatologist.</p>
    </div>
  );
}

export default function Quiz({ tool, bonus, extra, compact = false }) {
  const [answers, setAnswers] = useState([]);
  const boxRef = useRef(null);
  const step = answers.length;
  const total = tool.questions.length;
  const done = step >= total;
  const result = useMemo(() => (done ? pickResult(tool, answers, bonus) : null), [done, tool, answers, bonus]);

  const keepInView = () => {
    const el = boxRef.current;
    if (el && el.getBoundingClientRect().top < 70) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  const choose = (i) => { setAnswers([...answers, i]); keepInView(); };
  const back = () => setAnswers(answers.slice(0, -1));
  const retake = () => { setAnswers([]); keepInView(); };

  return (
    <div className={`quiz ${compact ? 'is-compact' : ''}`} ref={boxRef}>
      {!done ? (
        <>
          <div className="quiz-progress" aria-hidden="true"><span style={{ width: `${(step / total) * 100}%` }} /></div>
          <p className="quiz-count">Question {step + 1} of {total}</p>
          <h3 className="quiz-q">{tool.questions[step].q}</h3>
          {tool.questions[step].hint && <p className="quiz-hint">{tool.questions[step].hint}</p>}
          <div className="quiz-options" role="list">
            {tool.questions[step].options.map((o, i) => (
              <button type="button" role="listitem" key={o.label} className="quiz-option" onClick={() => choose(i)}>
                {o.label}
              </button>
            ))}
          </div>
          {step > 0 && <button type="button" className="quiz-back" onClick={back}>← Back</button>}
        </>
      ) : (
        <ResultCard tool={tool} resultKey={result} extra={extra} onRetake={retake} compact={compact} />
      )}
    </div>
  );
}
