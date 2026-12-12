import "../src/Pages/HomePage/Homepage.css";
const ModalComponent = ({ show, onClose, title, children }) => {
  if (!show) return null;

  return (
    <div
      className="modal fade show"
      style={{
        display: "block",
        backgroundColor: "rgba(0,0,0,0.5)",
        transition: "1s",
      }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-header modelHeaderContainer w-100">
            <h5 className="modal-title">{title}</h5>
            <button
              type="button"
              className="btn-close closeButton"
              onClick={onClose}
            ></button>
          </div>
          <div className="modal-body">{children}</div>
          <div className="modal-footer">
            <button
              type="button"
              className="btn closeButtonRed "
              onClick={onClose}
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalComponent;
