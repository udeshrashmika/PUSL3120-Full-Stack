import { useEffect, useRef, useState } from "react";
import "./AdminEditUserDialog.css";

export default function AdminEditUserDialog({ user, onSave, onClose }) {
    const dialogRef = useRef(null);
    const [error, setError] = useState("");
    const protectedAdmin = user.id === "5";

    useEffect(() => {
        const dialog = dialogRef.current;

        if (dialog && !dialog.open) {
            dialog.showModal();
        }

        return () => {
            if (dialog?.open) {
                dialog.close();
            }
        };
    }, []);

    function handleSubmit(event) {
        event.preventDefault();

        const values = Object.fromEntries(
            new FormData(event.currentTarget)
        );

        if (!values.fullName.trim()) {
            setError("Full name is required.");
            return;
        }

        const result = onSave({
            ...user,
            ...values,
            fullName: values.fullName.trim(),
            email: values.email.trim().toLowerCase()
        });

        if (result) {
            setError(result);
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="admin-edit-dialog"
            aria-labelledby="admin-edit-title"
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
        >
            <div className="admin-edit-heading">
                <h2 id="admin-edit-title">Edit user</h2>

                <button
                    className="admin-edit-close"
                    type="button"
                    aria-label="Close edit user"
                    onClick={onClose}
                >
                    &times;
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                <label htmlFor="editFullName">Full name</label>
                <input
                    id="editFullName"
                    name="fullName"
                    defaultValue={user.fullName}
                    required
                />

                <label htmlFor="editEmail">Email address</label>
                <input
                    id="editEmail"
                    name="email"
                    type="email"
                    defaultValue={user.email}
                    required
                />

                <label htmlFor="editRole">Role</label>
                <select
                    id="editRole"
                    name="role"
                    defaultValue={user.role}
                    disabled={protectedAdmin}
                >
                    <option value="Attendee">Attendee</option>
                    <option value="Organizer">Organizer</option>
                    <option value="Admin">Admin</option>
                </select>

                <label htmlFor="editStatus">Status</label>
                <select
                    id="editStatus"
                    name="status"
                    defaultValue={user.status}
                    disabled={protectedAdmin}
                >
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                </select>

                {error && (
                    <p className="admin-edit-error" role="alert">
                        {error}
                    </p>
                )}

                <div className="admin-edit-actions">
                    <button
                        className="admin-edit-cancel"
                        type="button"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        className="admin-edit-save"
                        type="submit"
                    >
                        Save
                    </button>
                </div>
            </form>
        </dialog>
    );
}
