"use client";

import { useId, useState } from "react";

function Question({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="faq-item" data-open={open}>
      <h3>
        <button type="button" id={`${id}-question`} aria-expanded={open} aria-controls={`${id}-answer`} onClick={() => setOpen(!open)}>
          {question}<span aria-hidden="true">+</span>
        </button>
      </h3>
      <div className="faq-answer" id={`${id}-answer`} role="region" aria-labelledby={`${id}-question`} aria-hidden={!open} inert={!open}>
        <div><p>{answer}</p></div>
      </div>
    </div>
  );
}

export default function Faq({ questions }: { questions: string[][] }) {
  return <div className="faq">{questions.map(([question, answer]) => <Question key={question} question={question} answer={answer} />)}</div>;
}
