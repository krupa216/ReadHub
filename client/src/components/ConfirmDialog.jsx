export default function ConfirmDialog({ title, message, onConfirm, onCancel }) {
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) onCancel();
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick} id="confirm-dialog">
      <div className="modal" style={{ maxWidth: '400px' }}>
        <div className="confirm-dialog">
          <div className="confirm-dialog__icon">⚠️</div>
          <h3 className="confirm-dialog__title">{title || 'Are you sure?'}</h3>
          <p className="confirm-dialog__text">
            {message || 'This action cannot be undone.'}
          </p>
          <div className="confirm-dialog__actions">
            <button className="btn btn--secondary" onClick={onCancel} id="confirm-cancel">
              Cancel
            </button>
            <button className="btn btn--danger" onClick={onConfirm} id="confirm-yes">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
