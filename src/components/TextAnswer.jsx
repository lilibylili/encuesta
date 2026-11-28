const TextAnswer = ({ questionId }) => {
  const textareaId = `question-${questionId}-text`;
  return (
    <div className="text-answer">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows="3"
      />
    </div>
  );
};

export default TextAnswer;
