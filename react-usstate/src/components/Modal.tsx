import "./Modal.scss";

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export function Modal({ isOpen, onClose, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="modal-wrapper">
      <div className="modal">
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        {children}
      </div>
    </div>
  );
}