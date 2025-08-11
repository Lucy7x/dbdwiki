import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { updateDisplayName, updateBio } from '../../services/userService';
import Modal from '../Modal/Modal';
import type { UserProfile } from '../../types/auth';
import './EditProfileModal.css';
import { AxiosError } from 'axios';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({ isOpen, onClose }) => {
  const { user, updateUser } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Popula o formulário com os dados do usuário quando o modal abre
  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName);
      setBio(user.bio);
    }
  }, [user, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    try {
      // Compara com os dados do usuário para evitar chamadas desnecessárias à API
      if (displayName !== user?.displayName) {
        await updateDisplayName(displayName);
      }
      if (bio !== user?.bio) {
        await updateBio(bio);
      }
      
      const updatedData: Partial<UserProfile> = { displayName, bio };
      updateUser(updatedData); // Atualiza o estado global
      setSuccess('Perfil atualizado com sucesso!');

      // Fecha o modal após um curto período para o usuário ver a mensagem de sucesso
      setTimeout(() => {
        onClose();
        setSuccess(null); // Limpa a mensagem ao fechar
      }, 1500);

    } catch (err) {
      // Tratamento de erro seguro e específico
      if (err instanceof AxiosError && err.response) {
        setError(err.response.data.Message || 'Erro ao atualizar o perfil.');
      } else {
        setError('Ocorreu um erro inesperado.');
      }
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Editar Perfil">
      <form onSubmit={handleSubmit}>
        <div className="form-group-modal">
          <label htmlFor="displayName">Nome de Exibição</label>
          <input
            type="text"
            id="displayName"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        </div>
        <div className="form-group-modal">
          <label htmlFor="bio">Biografia</label>
          <textarea
            id="bio"
            rows={5}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>

        <div className="modal-actions">
          <button type="button" className="modal-button secondary" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="modal-button primary">
            Salvar
          </button>
        </div>

        {/* Mensagens de feedback para o usuário */}
        {error && <p className="feedback-message error">{error}</p>}
        {success && <p className="feedback-message success">{success}</p>}
      </form>
    </Modal>
  );
};

export default EditProfileModal;