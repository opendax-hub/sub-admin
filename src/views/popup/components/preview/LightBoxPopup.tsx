import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';
import './Popup.scss'; // Assuming you have a CSS file for styling
import { IPopup } from '@/hooks/popup/types/popup';

interface LightBoxPopupProps {
  popup?: IPopup;
  onClose: (doNotShowAgain?: boolean) => void;
}

export const LightBoxPopup: React.FC<LightBoxPopupProps> = ({ popup, onClose }) => {
  const [doNotShow, setDoNotShow] = useState(false);

  const handleClose = () => {
    onClose(doNotShow);
  };

  return (
    <div className="popup-backdrop d-flex justify-content-center align-items-center">
      {/* Overlay */}
      <div className="popup-overlay" onClick={handleClose} />

      {/* Modal */}
      <div className="popup-container card shadow-lg border-0 position-relative">
        {/* Close button */}
        <button
          type="button"
          className="custom-close-button"
          aria-label="Close"
          onClick={handleClose}
        >
          <FiX size={20} />
        </button>

        {/* Image (optional) */}
        {popup?.imageUrl && (
          <img
            src={popup.imageUrl}
            alt={popup.title ?? 'Popup'}
            className="card-img-top rounded-top"
          />
        )}

        <div className="card-body">
          {/* Title (optional) */}
          <h5 className="card-title">{popup?.title}</h5>

          {/* Body (optional) */}
          {popup?.body?.length ? (
            <p
              className="card-text"
              dangerouslySetInnerHTML={{ __html: popup.body as string }}
            />
          ) : null}

          {/* "Don’t show again" checkbox */}
          <div className="form-check my-3">
            <input
              type="checkbox"
              id="hideAgainCheckbox"
              className="form-check-input"
              checked={doNotShow}
              onChange={(e) => setDoNotShow(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="hideAgainCheckbox">
              Don’t show this again
            </label>
          </div>

          {/* Action button (optional) */}
          <div className="text-end">
            <button
              className="btn btn-primary"
              onClick={handleClose}
              disabled={!popup?.buttonText}
            >
              {popup?.buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
