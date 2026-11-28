const RegisterForm = () => (
  <form className="register-form">
    <p>
      <label htmlFor="register-name">Nombre</label>
      <input id="register-name" name="name" type="text" />
    </p>
    <p>
      <label htmlFor="register-email">Correo</label>
      <input
        id="register-email"
        name="email"
        type="email"
        aria-describedby="email-hint"
      />
    </p>
    <p id="email-hint">Usa tu correo institucional.</p>
    <p>
      <label htmlFor="register-career">Carrera</label>
      <input id="register-career" name="career" type="text" />
    </p>
    <p>
      <button type="button">Comenzar encuesta</button>
    </p>
  </form>
);

export default RegisterForm;
