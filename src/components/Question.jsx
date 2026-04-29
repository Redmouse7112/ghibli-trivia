export default function Question({ question, onAnswer, answered, correctAnswer }) {
  return (
    <div className="question-card">
      <span className="question-type-badge">{question.badge}</span>
      <p className="question-text">{question.question}</p>

      <div className={`options-grid ${question.options.length === 2 ? 'two-options' : ''}`}>
        {question.options.map((option, i) => {
          let className = 'option-btn';

          if (answered) {
            if (option === correctAnswer) {
              className += ' correct';
            } else if (option === answered && option !== correctAnswer) {
              className += ' incorrect';
            } else {
              className += ' reveal';
            }
          }

          return (
            <button
              key={i}
              className={className}
              onClick={() => !answered && onAnswer(option)}
              disabled={!!answered}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}