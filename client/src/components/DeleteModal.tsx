import { Modal } from "antd";

export default function DeleteModal({
  is_modal_open,
  onSubmit,
  handleClose,
}: {
  id: number;
  is_modal_open: boolean;
  onSubmit: () => void;
  handleClose: () => void
}) {
  return (
    <Modal
      title="Delete Vehicle"
      closable
      open={is_modal_open}
      onOk={() => {
        onSubmit();
      }}
      onCancel={handleClose}
    >
      <p>Are you sure you want to remove this vehicle?</p>
    </Modal>
  );
}
