type CartFlyoutProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function CartFlyout({ isOpen, onClose }: CartFlyoutProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div>
      <h2>CartFlyout</h2>
      <button type="button" onClick={onClose}>
        Close
      </button>
    </div>
  );
}
