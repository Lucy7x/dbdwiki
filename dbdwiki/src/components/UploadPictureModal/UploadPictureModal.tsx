import React, { useState, useCallback } from 'react';
import { useAuth } from '../../context/AuthContext';
import { uploadProfilePicture } from '../../services/userService';
import Modal from '../Modal/Modal';
import Cropper from 'react-easy-crop';
import type { Point, Area } from 'react-easy-crop';
import getCroppedImg from '../../utils/cropImage';
import './UploadPictureModal.css';
import { AxiosError } from 'axios';

interface UploadPictureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const UploadPictureModal: React.FC<UploadPictureModalProps> = ({ isOpen, onClose }) => {
  const { user, updateUser } = useAuth(); // 'user' will now be used
  
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onCropComplete = useCallback((_croppedArea: Area, croppedAreaPixels: Area) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.addEventListener('load', () => {
        setImageSrc(reader.result as string);
      });
    }
  };

  const handleUpload = async () => {
    if (!imageSrc || !croppedAreaPixels) {
      setError('Imagem ou área de corte não selecionada.');
      return;
    }
    setError(null);

    try {
      const croppedImageFile = await getCroppedImg(imageSrc, croppedAreaPixels);
      if (!croppedImageFile) {
        setError('Não foi possível cortar a imagem.');
        return;
      }
      
      const response = await uploadProfilePicture(croppedImageFile);
      updateUser({ profilePictureBase64: response.profilePictureBase64 });
      handleClose();
    } catch (err) {
      if (err instanceof AxiosError && err.response) {
        setError(err.response.data.Message || 'Erro ao fazer upload da imagem.');
      } else {
        setError('Ocorreu um erro inesperado.');
      }
    }
  };
  
  const handleClose = () => {
    setImageSrc(null);
    setError(null);
    setZoom(1);
    setCrop({ x: 0, y: 0 });
    onClose();
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Ajustar Foto de Perfil">
      <div className="upload-cropper-container">
        {imageSrc ? (
          <>
            <div className="cropper-wrapper">
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={1}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
                cropShape="round"
                showGrid={false}
              />
            </div>
            <div className="slider-container">
              <label>Zoom</label>
              <input
                type="range"
                value={zoom}
                min={1}
                max={3}
                step={0.1}
                aria-labelledby="Zoom"
                onChange={(e) => setZoom(Number(e.target.value))}
                className="zoom-slider"
              />
            </div>
          </>
        ) : (
          // The 'user' variable is now used here for the fallback avatar
          <div className="file-input-container">
            <label htmlFor="file-upload" className="custom-file-upload">
              <img 
                src={user?.profilePictureBase64 || `https://ui-avatars.com/api/?name=${user?.displayName}&background=1c1c1c&color=fff&size=150`} 
                alt="Selecione uma imagem" 
                className="image-preview-placeholder"
              />
              <div className="placeholder-overlay">Clique para selecionar</div>
            </label>
            <input id="file-upload" type="file" accept="image/*" onChange={handleFileChange} />
          </div>
        )}

        <div className="modal-actions">
          <button className="modal-button secondary" onClick={handleClose}>
            Cancelar
          </button>
          <button className="modal-button primary" onClick={handleUpload} disabled={!imageSrc}>
            Salvar
          </button>
        </div>
        {error && <p className="feedback-message error">{error}</p>}
      </div>
    </Modal>
  );
};

export default UploadPictureModal;