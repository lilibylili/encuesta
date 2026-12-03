const TextAnswer = ({ questionId, value, onAnswer }) => {
  const textareaId = `question-${questionId}-text`;
  return (
    <div className="text-answer">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows="3"
        value={value}
        onChange={(event) => onAnswer(questionId, event.target.value)}
      />
    </div>
  );
};

export default TextAnswer;
