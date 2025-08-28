import React from 'react';
import './Login.css'; 

const Login: React.FC = () => {
  return (

    <div className='bla'>
    <div className="login-page">
      <h1 className="login-title">Login</h1>

      <div className="login-box">
        <form>
          <label htmlFor="usuario">Usuário:</label>
          <input
            type="text"
            id="usuario"
            name="usuario"
            placeholder="Digite seu nome de usuário"
          />

          <label htmlFor="senha">Senha:</label>
          <input
            type="password"
            id="senha"
            name="senha"
            placeholder="Digite sua senha"
          />

          <button type="submit">Entrar</button>
          <a className="cadastro-link" href="/">Ainda não tem uma conta? Cadastre-se</a>
        </form>
      </div>
    </div>
    </div>
  );
};

export default Login;

