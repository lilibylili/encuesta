const ChoiceOption = ({ questionId, option, checked, onAnswer }) => {
  const inputId = `question-${questionId}-option-${option.value}`;
  return (
    <div className="choice-option">
      <input
        id={inputId}
        name={`question-${questionId}`}
        type="radio"
        value={option.value}
        checked={checked}
        onChange={() => onAnswer(questionId, option.value)}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
