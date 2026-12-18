import { useState, useEffect } from 'react';
import { ref, onValue, set, remove } from 'firebase/database';
import { db } from '../firebase.js';

export default function FaqItem({ id, question, answer, user }) {
  const [isOpen, setIsOpen] = useState(false);
  const [helpfulVotes, setHelpfulVotes] = useState({});

  useEffect(() => {
    const votesRef = ref(db, `faqVotes/${id}`);
    const unsubscribe = onValue(votesRef, (snapshot) => {
      setHelpfulVotes(snapshot.val() || {});
    });
    return unsubscribe;
  }, [id]);

  const helpfulCount = Object.keys(helpfulVotes).length;
  let hasVoted = false;
  if (user && helpfulVotes[user.uid]) {
    hasVoted = true;
  }

  function handleToggle() {
    setIsOpen(!isOpen);
  }

  function handleHelpfulClick() {
    const voteRef = ref(db, `faqVotes/${id}/${user.uid}`);
    if (hasVoted) {
      remove(voteRef);
    } else {
      set(voteRef, true);
    }
  }

  return (
    <li className="faq-item">
      <button type="button" className="faq-question" onClick={handleToggle} aria-expanded={isOpen}>
        <span>{question}</span>
        <span className="faq-icon" aria-hidden="true">{isOpen ? '-' : '+'}</span>
      </button>
      {isOpen && (
        <div className="faq-answer">
          <p>{answer}</p>
          <p className="faq-helpful">
            {helpfulCount} {helpfulCount === 1 ? 'person' : 'people'} found this helpful.
            {user && (
              <button type="button" className="faq-helpful-button" onClick={handleHelpfulClick} aria-pressed={hasVoted}>
                {hasVoted ? 'Undo' : 'This helped'}
              </button>
            )}
          </p>
        </div>
      )}
    </li>
  );
}