
export default function ConfirmDialog({
    title,
    message,
    onConfirm,
    onCancel,
    loading,
}) {
    return (
        <div className="modal-overlay">
            <div className="confirm-dialog">
                <h3>{title}</h3>
                <p>{message}</p>

                <div className="modal-actions">
                    <button
                        className="secondary-button"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </button>

                    <button
                        className="danger-button"
                        onClick={onConfirm}
                        disabled={loading}
                    >
                        {loading ? "Deleting..." : "Delete"}
                    </button>
                </div>
            </div>
        </div>
    );
}
