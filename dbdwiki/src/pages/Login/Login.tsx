import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Login.css';
import heroBg from '../../assets/images/hero-background.jpg';
import { useAuth } from '../../context/AuthContext';
import { loginUser } from '../../services/authService';

const Login: React.FC = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

   const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      const response = await loginUser(formData);
      await login(response.token); // Usa a nova função de login do contexto
      navigate('/'); 
    } catch (err: any) {
      const errorMessage = err.response?.data?.Message || 'Usuário ou senha inválidos.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-container" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="form-overlay"></div>
      <div className="login-box">
        <h1 className="login-title">Acessar Conta</h1>
        <p className="login-subtitle">A Entidade aguarda seu retorno.</p>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">Usuário</label>
            <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} required disabled={isLoading} />
          </div>
          <div className="form-group">
            <label htmlFor="password">Senha</label>
            <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required disabled={isLoading} />
          </div>
          <button type="submit" className="submit-button" disabled={isLoading}>
            {isLoading ? 'Entrando...' : 'Entrar'}
          </button>
          {error && <p className="feedback-message error">{error}</p>}
        </form>
        <div className="alternate-action">
          <p>Não tem uma conta? <NavLink to="/register">Registre-se aqui</NavLink>.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;