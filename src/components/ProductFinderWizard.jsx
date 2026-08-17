import { useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import Reveal from "./Reveal";
const steps = [
  { question: "How do you usually sleep?", options: ["Back", "Side", "Mixed"] },
  {
    question: "What matters most?",
    options: ["Neck support", "Cooling", "Everyday comfort"],
  },
  {
    question: "What type of support do you prefer?",
    options: ["Sculpted", "Balanced", "Contoured"],
  },
];
const recommend = (answers) => {
  if (answers[1] === "Cooling") return products[2];
  if (answers[1] === "Everyday comfort") return products[1];
  if (answers[0] === "Side" || answers[2] === "Contoured") return products[3];
  return products[0];
};
export default function ProductFinderWizard() {
  const [open, setOpen] = useState(false),
    [step, setStep] = useState(0),
    [answers, setAnswers] = useState([]);
  const result = step === 3 ? recommend(answers) : null;
  const choose = (value) =>
    setAnswers((a) => {
      const next = [...a];
      next[step] = value;
      return next;
    });
  const close = () => {
    setOpen(false);
    setStep(0);
    setAnswers([]);
  };
  return (
    <>
      <Reveal as="section" className="finder wrap">
        <div>
          <p className="eyebrow">A better match</p>
          <h2>Not sure which pillow suits you best?</h2>
          <p>Find the support that matches the way you sleep.</p>
        </div>
        <button className="button button-light" onClick={() => setOpen(true)}>
          Find Your Pillow <ArrowRight />
        </button>
      </Reveal>
      {open && (
        <div
          className="finder-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="finder-title"
        >
          <div>
            <button
              className="finder-close"
              onClick={close}
              aria-label="Close pillow finder"
            >
              <X />
            </button>
            {result ? (
              <div className="finder-result">
                <p className="eyebrow">Your recommended match</p>
                <img src={result.images[0]} alt="" />
                <h2 id="finder-title">{result.name}</h2>
                <p>
                  {result.description} Based on your answers, this offers the
                  closest match for your sleep style.
                </p>
                <strong>£{result.price}</strong>
                <Link
                  className="button button-dark"
                  onClick={close}
                  to={`/products/${result.slug}`}
                >
                  View Product <ArrowRight />
                </Link>
              </div>
            ) : (
              <>
                <p className="eyebrow">Step {step + 1} of 3</p>
                <div className="finder-progress">
                  <span style={{ width: `${((step + 1) / 3) * 100}%` }} />
                </div>
                <h2 id="finder-title">{steps[step].question}</h2>
                <div className="finder-options">
                  {steps[step].options.map((x) => (
                    <button
                      className={answers[step] === x ? "selected" : ""}
                      onClick={() => choose(x)}
                      key={x}
                    >
                      {x}
                    </button>
                  ))}
                </div>
                <div className="finder-nav">
                  <button
                    disabled={step === 0}
                    onClick={() => setStep((s) => s - 1)}
                  >
                    <ArrowLeft /> Back
                  </button>
                  <button
                    className="button button-dark"
                    disabled={!answers[step]}
                    onClick={() => setStep((s) => s + 1)}
                  >
                    Next <ArrowRight />
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
