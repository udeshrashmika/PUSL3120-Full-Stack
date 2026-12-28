import { useState } from "react";
import AdminLayout from "../admin/AdminLayout.jsx";
import CategoryDialog from "./CategoryDialog.jsx";
import "./AdminCategoriesPage.css";

// Demo data until the Category API is connected.
const initialCategories = [
    { id: 1, name: "Music", events: 1 },
    { id: 2, name: "Technology", events: 1 },
    { id: 3, name: "Food & Culture", events: 1 },
    { id: 4, name: "Business", events: 0 },
    { id: 5, name: "Sports", events: 0 },
    { id: 6, name: "Arts & Entertainment", events: 0 }
];

export default function AdminCategoriesPage() {
    const [categories, setCategories] = useState(initialCategories);
    const [search, setSearch] = useState("");
    const [message, setMessage] = useState("");
    // null = closed, {} = add, a category = edit
    const [editing, setEditing] = useState(null);

    const term = search.trim().toLowerCase();
    const visible = categories.filter(({ name }) =>
        name.toLowerCase().includes(term)
    );

    function handleRemove(category) {
        if (category.events > 0) {
            setMessage(`"${category.name}" has linked events and cannot be removed.`);
            return;
        }
        if (window.confirm(`Remove the "${category.name}" category?`)) {
            setCategories(categories.filter(({ id }) => id !== category.id));
            setMessage(`"${category.name}" removed (demo only).`);
        }
    }

    function handleSave(values) {
        if (editing.id) {
            setCategories(categories.map((item) =>
                item.id === editing.id ? { ...item, ...values } : item
            ));
        } else {
            setCategories([...categories, { id: Date.now(), events: 0, ...values }]);
        }
        setMessage(`"${values.name}" saved (demo only).`);
        setEditing(null);
    }

    return (
        <AdminLayout active="Categories">
            <div className="category-heading">
                <div>
                    <h1>Event categories</h1>
                    <p>Organize event discovery categories.</p>
                </div>
                <button type="button" className="category-add" onClick={() => setEditing({})}>
                    + Add category
                </button>
            </div>

            <section className="category-card">
                <div className="category-toolbar">
                    <h2>Categories</h2>
                    <p>Manage categories available to event organizers.</p>
                    <div className="category-search">
                        <input
                            type="search"
                            aria-label="Search categories"
                            placeholder="Search categories"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                        />
                        <span>{visible.length} records</span>
                    </div>
                    <p className="category-message" role="status">{message}</p>
                </div>

                <div className="category-scroll">
                    <table className="category-table">
                        <thead>
                            <tr><th>Category</th><th>Events</th><th>Actions</th></tr>
                        </thead>
                        <tbody>
                            {visible.map((category) => (
                                <tr key={category.id}>
                                    <td><strong>{category.name}</strong></td>
                                    <td>{category.events}</td>
                                    <td>
                                        <button type="button" onClick={() => setEditing(category)}>Edit</button>
                                        <button
                                            type="button"
                                            className="category-remove"
                                            onClick={() => handleRemove(category)}
                                        >
                                            Remove
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {visible.length === 0 && (
                                <tr><td colSpan="3">No categories found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {editing && (
                <CategoryDialog
                    category={editing.id ? editing : null}
                    others={categories.filter(({ id }) => id !== editing.id)}
                    onSave={handleSave}
                    onClose={() => setEditing(null)}
                />
            )}
        </AdminLayout>
    );
}
