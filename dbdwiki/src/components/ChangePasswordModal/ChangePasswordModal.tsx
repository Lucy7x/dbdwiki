import React, { useState } from 'react';
import { updatePassword } from '../../services/userService';
import Modal from '../Modal/Modal';
import '../EditProfileModal/EditProfileModal.css';
import { AxiosError } from 'axios'; // Importe o tipo de erro

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ isOpen, onClose }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Limpa o formulário quando o modal é aberto/fechado
  useState(() => {
    if (!isOpen) {
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
        setError(null);
        setSuccess(null);
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (newPassword !== confirmPassword) {
      setError('A nova senha e a confirmação não coincidem.');
      return;
    }

    try {
      const data = { senhaAtual: currentPassword, novaSenha: newPassword };
      await updatePassword(data);
      setSuccess('Senha alterada com sucesso!');
      setTimeout(onClose, 1500);
    } catch (err) { // Tratamento de erro seguro
      if (err instanceof AxiosError && err.response) {
        setError(err.response.data.Message || 'Erro ao alterar a senha.');
      } else {
        setError('Ocorreu um erro inesperado.');
      }
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Alterar Senha">
      <form onSubmit={handleSubmit}>
        <div className="form-group-modal">
          <label htmlFor="currentPassword">Senha Atual</label>
          <input type="password" id="currentPassword" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
        </div>
        <div className="form-group-modal">
          <label htmlFor="newPassword">Nova Senha</label>
          <input type="password" id="newPassword" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        </div>
        <div className="form-group-modal">
          <label htmlFor="confirmPassword">Confirmar Nova Senha</label>
          <input type="password" id="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        </div>
        <div className="modal-actions">
          <button type="button" className="modal-button secondary" onClick={onClose}>Cancelar</button>
          <button type="submit" className="modal-button primary">Alterar</button>
        </div>
        {error && <p className="feedback-message error">{error}</p>}
        {success && <p className="feedback-message success">{success}</p>}
      </form>
    </Modal>
  );
};

export default ChangePasswordModal;