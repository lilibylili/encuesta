const AdminQuestionForm = () => (
  <form className="admin-question-form">
    <p>
      <label htmlFor="admin-question-text">Texto de la pregunta</label>
      <input id="admin-question-text" type="text" />
    </p>
    <p>
      <label htmlFor="admin-question-type">Tipo de pregunta</label>
      <select id="admin-question-type">
        <option value="single">Opción única (single)</option>
        <option value="text">Texto libre (text)</option>
      </select>
    </p>
    <p>
      <label htmlFor="admin-question-options">Opciones (una por línea)</label>
      <textarea id="admin-question-options" rows="3" />
    </p>
    <p>
      <input id="admin-question-required" type="checkbox" />
      <label htmlFor="admin-question-required">Obligatoria</label>
    </p>
    <p>
      <button type="button">Agregar pregunta</button>
    </p>
  </form>
);

export default AdminQuestionForm;
