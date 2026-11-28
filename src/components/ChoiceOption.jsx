const ChoiceOption = ({ questionId, option }) => {
  const inputId = `question-${questionId}-option-${option.value}`;
  return (
    <div className="choice-option">
      <input
        id={inputId}
        name={`question-${questionId}`}
        type="radio"
        value={option.value}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
