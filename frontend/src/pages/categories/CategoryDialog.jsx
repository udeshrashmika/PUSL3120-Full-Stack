import { useEffect, useRef, useState } from "react";
import { validateCategory } from "./categoryValidation.mjs";

export default function CategoryDialog({ category, others, onSave, onClose }) {
    const dialogRef = useRef(null);
    const [name, setName] = useState(category?.name ?? "");
    const [description, setDescription] = useState(category?.description ?? "");
    const [errors, setErrors] = useState({});

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog.open) dialog.showModal();
    }, []);

    function handleSubmit(event) {
        event.preventDefault();
        const found = validateCategory({ name, description }, others);
        setErrors(found);
        if (Object.keys(found).length === 0) {
            onSave({ name: name.trim(), description: description.trim() });
        }
    }

    return (
        <dialog ref={dialogRef} className="category-dialog" onClose={onClose}
            aria-labelledby="category-dialog-title">
            <form onSubmit={handleSubmit} noValidate>
                <h2 id="category-dialog-title">{category ? "Edit category" : "Add category"}</h2>

                <label htmlFor="category-name">Category name</label>
                <input id="category-name" value={name} autoFocus
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby="category-name-error"
                    onChange={(event) => setName(event.target.value)} />
                <p id="category-name-error" role="alert">{errors.name}</p>

                <label htmlFor="category-description">Description (optional)</label>
                <textarea id="category-description" rows="3" value={description}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby="category-description-error"
                    onChange={(event) => setDescription(event.target.value)} />
                <p id="category-description-error" role="alert">{errors.description}</p>

                <div className="category-dialog-actions">
                    <button type="button" onClick={onClose}>Cancel</button>
                    <button type="submit" className="category-save">Save</button>
                </div>
            </form>
        </dialog>
    );
}
