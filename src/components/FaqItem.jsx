import {useState} from 'react';

export default function FaqItem({question, answer}) {
  const [isOpen, setIsOpen] = useState(false);

  function handleToggle() {
    setIsOpen(!isOpen);
  }

  return (
    <li className="faq-item">
      <button type="button" className="faq-question" onClick={handleToggle} aria-expanded={isOpen}>
        <span>{question}</span>
        <span className="faq-icon" aria-hidden="true">{isOpen ? '-' : '+'}</span>
      </button>
      {isOpen && <p className="faq-answer">{answer}</p>}
    </li>
  );
}