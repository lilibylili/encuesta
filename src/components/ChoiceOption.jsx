const ChoiceOption = ({ questionId, option }) => {
  const inputId = `question-${questionId}-option-${option.value}`;
  const handleChange = () => {
    console.log(questionId, option.value);
  };

  return (
    <div className="choice-option">
      <input
        id={inputId}
        name={`question-${questionId}`}
        type="radio"
        value={option.value}
        onChange={handleChange}
      />
      <label htmlFor={inputId}>{option.label}</label>
    </div>
  );
};

export default ChoiceOption;
