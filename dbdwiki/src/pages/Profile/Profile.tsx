import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useDbdData } from '../../context/DbdDataContext'; // Importe o hook de dados do jogo
import './Profile.css';
import type { CharacterBuild, ProfileComment } from '../../types/auth';
import Modal from '../../components/Modal/Modal';
import EditProfileModal from '../../components/EditProfileModal/EditProfileModal';
import ChangePasswordModal from '../../components/ChangePasswordModal/ChangePasswordModal';
import UploadPictureModal from '../../components/UploadPictureModal/UploadPictureModal';
import EditFavoritesModal from '../../components/EditFavoritesModal/EditFavoritesModal';
import { deactivateAccount } from '../../services/userService';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const { killers, survivors, allPerks, isLoading: isDbdDataLoading } = useDbdData();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isDeactivateModalOpen, setIsDeactivateModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);

  if (!user || isDbdDataLoading) {
    return <div>Carregando perfil...</div>;
  }

  const joinDate = new Date(user.createdAt).toLocaleDateString('pt-BR', {
    day: '2-digit', month: 'long', year: 'numeric'
  });

  const handleDeactivateConfirm = async () => {
    try {
      await deactivateAccount();
      alert("Conta desativada com sucesso.");
      logout();
    } catch (error) {
      alert("Ocorreu um erro ao desativar a conta.");
      console.error(error);
    }
    setIsDeactivateModalOpen(false);
  };
  
  // Função para encontrar o ícone de um personagem
  const getCharacterIcon = (characterName: string, type: 'killer' | 'survivor') => {
    const characterList = type === 'killer' ? killers : survivors;
    const character = characterList.find(c => (type === 'killer' ? (c as any).killerName : c.name) === characterName);
    return character?.iconURL;
  };

  // Função para encontrar o ícone de uma perk
  const getPerkIcon = (perkName: string) => {
    return allPerks.find(p => p.name === perkName)?.iconURL;
  };

  return (
    <div className="profile-page-container">
      <header className="profile-header">
        <div className="profile-header-content">
          <div className="profile-picture-wrapper" onClick={() => setIsUploadModalOpen(true)}>
            <img 
              src={user.profilePictureBase64 || `https://ui-avatars.com/api/?name=${user.displayName}&background=ff0000&color=fff&size=128`} 
              alt={user.displayName}
              className="profile-main-picture"
            />
            <div className="profile-picture-overlay">Alterar</div>
          </div>
          <div className="profile-header-info">
            <h1>{user.displayName}</h1>
            <h2>@{user.username}</h2>
            <p>Membro desde {joinDate}</p>
          </div>
        </div>
      </header>

      <div className="profile-body">
        <aside className="profile-sidebar">
          <h3>Ações</h3>
          <button onClick={() => setIsEditModalOpen(true)} className="sidebar-button">Editar Perfil</button>
          <button onClick={() => setIsPasswordModalOpen(true)} className="sidebar-button">Alterar Senha</button>
          <button onClick={() => setIsDeactivateModalOpen(true)} className="sidebar-button danger">
            Desativar Conta
          </button>
        </aside>
        
        <main className="profile-main-content">
          <section className="profile-section">
            <h3>Biografia</h3>
            <p className="bio-text">{user.bio || 'Este usuário ainda não escreveu uma biografia.'}</p>
          </section>

          <section className="profile-section">
            <div className="section-header">
                <h3>Builds Favoritas de Assassino</h3>
                <button onClick={() => setIsFavoritesModalOpen(true)} className="edit-button">Editar</button>
            </div>
            <div className="builds-grid">
              {user.favoriteKillers && user.favoriteKillers.length > 0 ? (
                user.favoriteKillers.map((build: CharacterBuild, index: number) => (
                  <div key={index} className="build-card killer-build">
                    <div className="build-card-character">
                        <img src={getCharacterIcon(build.characterName, 'killer')} alt={build.characterName} />
                        <h4>{build.characterName}</h4>
                    </div>
                    <div className="perks-container">
                      {Array.from({ length: 4 }).map((_, i) => {
                        const perkName = build.perks[i];
                        const perkIconUrl = perkName ? getPerkIcon(perkName) : null;
                        return (
                          <div key={i} className="perk-display-slot">
                            {perkIconUrl ? <img src={perkIconUrl} alt={perkName} title={perkName} /> : <div className="empty-perk-slot"></div>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              ) : ( <p>Nenhuma build de assassino favorita adicionada.</p> )}
            </div>
          </section>

          <section className="profile-section">
            <div className="section-header">
                <h3>Builds Favoritas de Sobrevivente</h3>
                <button onClick={() => setIsFavoritesModalOpen(true)} className="edit-button">Editar</button>
            </div>
            <div className="builds-grid">
              {user.favoriteSurvivors && user.favoriteSurvivors.length > 0 ? (
                user.favoriteSurvivors.map((build: CharacterBuild, index: number) => (
                  <div key={index} className="build-card survivor-build">
                     <div className="build-card-character">
                        <img src={getCharacterIcon(build.characterName, 'survivor')} alt={build.characterName} />
                        <h4>{build.characterName}</h4>
                    </div>
                    <div className="perks-container">
                      {Array.from({ length: 4 }).map((_, i) => {
                        const perkName = build.perks[i];
                        const perkIconUrl = perkName ? getPerkIcon(perkName) : null;
                        return (
                          <div key={i} className="perk-display-slot">
                            {perkIconUrl ? <img src={perkIconUrl} alt={perkName} title={perkName} /> : <div className="empty-perk-slot"></div>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))
              ) : ( <p>Nenhuma build de sobrevivente favorita adicionada.</p> )}
            </div>
          </section>

          <section className="profile-section">
            <h3>Comentários ({user.comments.length})</h3>
            <div className="comments-list">
              {user.comments && user.comments.length > 0 ? (
                user.comments.map((comment: ProfileComment) => (
                  <div key={comment.commenterId + comment.createdAt} className="comment-item">
                    <div className="comment-header">
                      <strong>{comment.commenterDisplayName}</strong>
                      <span className="comment-date">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="comment-text">{comment.text}</p>
                    <button className="reply-button">Responder</button>
                  </div>
                ))
              ) : (
                <p>Ainda não há comentários neste perfil.</p>
              )}
            </div>
          </section>
        </main>
      </div>

      <UploadPictureModal 
        isOpen={isUploadModalOpen} 
        onClose={() => setIsUploadModalOpen(false)} 
      />
      
      <EditFavoritesModal
        isOpen={isFavoritesModalOpen}
        onClose={() => setIsFavoritesModalOpen(false)}
      />

      <EditProfileModal 
        isOpen={isEditModalOpen} 
        onClose={() => setIsEditModalOpen(false)} 
      />
      
      <ChangePasswordModal 
        isOpen={isPasswordModalOpen} 
        onClose={() => setIsPasswordModalOpen(false)} 
      />

      <Modal 
        isOpen={isDeactivateModalOpen} 
        onClose={() => setIsDeactivateModalOpen(false)} 
        title="Desativar Conta"
      >
        <p>Você tem certeza de que deseja desativar sua conta?</p>
        <p><strong>Esta ação não pode ser desfeita.</strong></p>
        <div className="modal-actions">
          <button className="modal-button secondary" onClick={() => setIsDeactivateModalOpen(false)}>
            Cancelar
          </button>
          <button className="modal-button danger" onClick={handleDeactivateConfirm}>
            Sim, desativar
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Profile;