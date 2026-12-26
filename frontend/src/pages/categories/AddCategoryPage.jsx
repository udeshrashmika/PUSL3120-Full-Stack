import "./AddCategoryPage.css";

export default function AddCategoryPage() {
    return (
        <main className="add-category-page">
            <section className="add-category-card">
                <h1>Add Category</h1>

                <form onSubmit={(event) => event.preventDefault()}>
                    <label htmlFor="categoryName">
                        Category Name
                    </label>

                    <input
                        id="categoryName"
                        name="name"
                        type="text"
                        placeholder="Enter category name"
                        required
                    />

                    <label htmlFor="categoryDescription">
                        Description
                    </label>

                    <textarea
                        id="categoryDescription"
                        name="description"
                        placeholder="Enter category description"
                        rows={4}
                    />

                    <button type="submit" disabled>
                        Create Category
                    </button>

                    <p>
                        Category creation is not connected yet.
                    </p>
                </form>
            </section>
        </main>
    );
}
