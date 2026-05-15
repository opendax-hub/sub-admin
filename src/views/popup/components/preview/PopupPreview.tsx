import { IPopup } from '@/hooks/popup/types/popup';
import React, { memo } from 'react';
import { LightBoxPopup } from './LightBoxPopup';

interface PopupPreviewProps {
  popup: IPopup;
  onClose: () => void;
}

const PopupPreview: React.FC<PopupPreviewProps> = ({ popup, onClose }) => {
  return (
    <>
      {popup?.type === 'lightbox' && (
        <LightBoxPopup popup={popup} onClose={onClose} />
      )}
    </>
  );
};

export default memo(PopupPreview);
