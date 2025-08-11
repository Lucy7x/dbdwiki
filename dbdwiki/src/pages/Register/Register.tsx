import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Register.css';
import heroBg from '../../assets/images/hero-background.jpg';
import { registerUser } from '../../services/authService';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    usuario: '',
    nomeDeUsuario: '',
    email: '',
    senha: '',
    confirmarSenha: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (formData.senha !== formData.confirmarSenha) {
      setError("As senhas não coincidem!");
      return;
    }

    setIsLoading(true);
    try {
      const { usuario, nomeDeUsuario, email, senha } = formData;
      const response = await registerUser({ usuario, nomeDeUsuario, email, senha });
      setSuccess(response.message || 'Usuário registrado com sucesso! Redirecionando para o login...');
      
      // Redireciona para o login após 2 segundos
      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err: any) {
      // Captura a mensagem de erro da sua API
      const errorMessage = err.response?.data?.Message || 'Ocorreu um erro ao registrar.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="register-container" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="form-overlay"></div>
      <div className="register-box">
        <h1 className="register-title">Criar Conta</h1>
        <p className="register-subtitle">Junte-se à comunidade e desvende os segredos da Entidade.</p>
        
        <form onSubmit={handleSubmit} className="register-form">
          {/* ... Inputs do formulário ... */}
          <div className="form-group">
            <label htmlFor="usuario">Usuário</label>
            <input type="text" id="usuario" name="usuario" value={formData.usuario} onChange={handleChange} required disabled={isLoading} />
            <small>Entre 4 e 30 caracteres. Apenas letras minúsculas, números e _.</small>
          </div>
          <div className="form-group">
            <label htmlFor="nomeDeUsuario">Nome de Exibição</label>
            <input type="text" id="nomeDeUsuario" name="nomeDeUsuario" value={formData.nomeDeUsuario} onChange={handleChange} required disabled={isLoading} />
            <small>Mínimo de 3 caracteres.</small>
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required disabled={isLoading} />
            <small>Deve ser um endereço de e-mail válido.</small>
          </div>
          <div className="form-group">
            <label htmlFor="senha">Senha</label>
            <input type="password" id="senha" name="senha" value={formData.senha} onChange={handleChange} required disabled={isLoading} />
            <small>Mínimo de 6 caracteres, incluindo uma maiúscula, uma minúscula, um número e um caractere especial (@$!%*?&).</small>
          </div>
          <div className="form-group">
            <label htmlFor="confirmarSenha">Confirmar Senha</label>
            <input type="password" id="confirmarSenha" name="confirmarSenha" value={formData.confirmarSenha} onChange={handleChange} required disabled={isLoading} />
            <small>As senhas devem coincidir.</small>
          </div>

          <button type="submit" className="submit-button" disabled={isLoading}>
            {isLoading ? 'Registrando...' : 'Registrar'}
          </button>

          {/* Mensagens de feedback */}
          {error && <p className="feedback-message error">{error}</p>}
          {success && <p className="feedback-message success">{success}</p>}
        </form>
      </div>
    </div>
  );
};

export default Register;