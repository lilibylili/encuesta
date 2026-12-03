const TextAnswer = ({ questionId }) => {
  const textareaId = `question-${questionId}-text`;
  const handleChange = (event) => {
    console.log(questionId, event.target.value);
  };

  return (
    <div className="text-answer">
      <label htmlFor={textareaId}>Tu respuesta</label>
      <textarea
        id={textareaId}
        name={`question-${questionId}`}
        rows="3"
        onChange={handleChange}
      />
    </div>
  );
};

export default TextAnswer;
