import { useEffect, useRef, useState } from "react";
import OrganizerLayout from "../events/OrganizerLayout.jsx";
import "./TicketTypesPage.css";

const money = new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    maximumFractionDigits: 2
});

function TicketDialog({
    action,
    row,
    remaining,
    onSave,
    close
}) {

    const ref = useRef(null);

    const [error, setError] = useState("");

    const removing = action === "Delete";

    const min = Math.max(1, row?.soldQuantity ?? 0);

    const max = remaining + (row?.totalQuantity ?? 0);

    useEffect(() => {

        const dialog = ref.current;

        dialog.showModal();

        return () => dialog.close();

    }, []);

    function submit(e) {

        e.preventDefault();

        if (removing) {

            if (row.soldQuantity > 0) {

                return setError(
                    "Tickets have already been sold."
                );

            }

            return onSave(null);

        }

        const fields = new FormData(e.currentTarget);

        const name = fields.get("name").trim();

        const price = Number(fields.get("price"));

        const totalQuantity = Number(
            fields.get("totalQuantity")
        );

        if (!name) {

            return setError("Enter a ticket name.");

        }

        if (!Number.isFinite(price) || price < 0) {

            return setError("Check the price.");

        }

        if (
            !Number.isSafeInteger(totalQuantity) ||
            totalQuantity < min ||
            totalQuantity > max
        ) {

            return setError(
                `Enter a whole number from ${min} to ${max}.`
            );

        }

        onSave({

            name,

            price,

            totalQuantity,

            description: fields.get("description").trim()

        });

    }

    return (

        <dialog

            ref={ref}

            className="tt-dialog"

            onCancel={close}

            aria-labelledby="tt-title"

        >

            <form onSubmit={submit}>

                <h2 id="tt-title">

                    {action} ticket type

                </h2>

                {removing ? (

                    <p>

                        Remove “{row.name}” from the preview?
                        Its allocation will become available again.

                    </p>

                ) : (

                    <>

                        <label>

                            Name

                            <input

                                name="name"

                                required

                                defaultValue={row?.name}

                                placeholder="Early bird"

                            />

                        </label>

                        <label>

                            Price (LKR)

                            <input

                                type="number"

                                min="0"

                                step="0.01"

                                name="price"

                                required

                                defaultValue={row?.price}

                                placeholder="0 for free entry"

                            />

                        </label>

                        <label>

                            Total quantity

                            <input

                                type="number"

                                min={min}

                                max={max}

                                step="1"

                                required

                                name="totalQuantity"

                                defaultValue={row?.totalQuantity}

                            />

                            <small>

                                {row?.soldQuantity ?? 0} sold
                                · Enter {min}–{max} tickets

                            </small>

                        </label>

                        <label>

                            Description (optional)

                            <textarea

                                name="description"

                                defaultValue={row?.description}

                                rows="3"

                            />

                        </label>

                    </>

                )}

                {error && (

                    <p role="alert">{error}</p>

                )}

                <footer>

                    <button

                        type="button"

                        className="eh-action-button"

                        onClick={close}

                    >

                        Cancel

                    </button>

                    <button

                        type="submit"

                        className={
                            removing
                                ? "tt-danger"
                                : "tt-primary"
                        }

                    >

                        {removing
                            ? "Confirm delete"
                            : "Save ticket"}

                    </button>

                </footer>

            </form>

        </dialog>

    );

}

// Ticket Inventory Management

function Inventory({
    event,
    readTickets,
    saveTickets
}) {

    const [rows, setRows] = useState(
        () => readTickets(event)
    );

    const [search, setSearch] = useState("");

    const [dialog, setDialog] = useState(null);

    const [message, setMessage] = useState("");

    const allocated = rows.reduce(

        (sum, row) => sum + row.totalQuantity,

        0

    );

    const sold = rows.reduce(

        (sum, row) => sum + row.soldQuantity,

        0

    );

    const remaining = event.capacity - allocated;

    const filtered = rows.filter((row) =>

        row.name.toLowerCase().includes(
            search.trim().toLowerCase()
        )

    );

    function save(fields) {

        const { row, action } = dialog;

        let next;

        if (action === "Create") {

            next = [

                ...rows,

                {
                    ...fields,
                    _id: crypto.randomUUID(),
                    soldQuantity: 0
                }

            ];

        } else if (action === "Edit") {

            next = rows.map((item) =>

                item._id === row._id

                    ? { ...item, ...fields }

                    : item

            );

        } else {

            next = rows.filter(

                (item) => item._id !== row._id

            );

        }

        try {

            saveTickets(event, next);

            setRows(next);

            setSearch("");

            setMessage(
                fields
                    ? "Ticket saved in this tab."
                    : "Ticket removed from this preview."
            );

        } catch {

            setMessage(
                "Could not save. Check browser storage permissions and try again."
            );

        }

        setDialog(null);

    }

    return (

        <>

            {/* Inventory Summary */}

            <div className="tt-metrics">

                {Object.entries({

                    Allocated: allocated,

                    Sold: sold,

                    Available: allocated - sold,

                    Unallocated: remaining

                }).map(([label, value]) => (

                    <div key={label}>

                        {label}

                        <strong>{value}</strong>

                    </div>

                ))}

            </div>

            {/* Ticket Management */}

            <section className="eh-management-panel">

                <div className="eh-management-header">

                    <div className="tt-line">

                        <h2>Ticket types</h2>

                        <button

                            className="tt-primary"

                            disabled={remaining < 1}

                            onClick={() =>
                                setDialog({
                                    action: "Create"
                                })
                            }

                        >

                            + Create ticket

                        </button>

                    </div>

                    <p>

                        {allocated} of {event.capacity} places allocated.

                        {remaining < 1 &&
                            " Reduce an allocation to add a type."}

                    </p>

                    <div className="eh-management-toolbar">

                        <label className="eh-management-search">

                            <input

                                type="search"

                                aria-label="Search ticket types"

                                placeholder="Search ticket types"

                                value={search}

                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }

                            />

                        </label>

                        <span className="eh-record-count">

                            {filtered.length} results

                        </span>

                    </div>

                    <p role="status">{message}</p>

                </div>

                {/* Ticket Table */}

                {filtered.length ? (

                    <div className="eh-table-wrapper">

                        <table

                            className="eh-events-table"

                            aria-label="Ticket types"

                        >

                            <thead>

                                <tr>

                                    {[
                                        "Name",
                                        "Price",
                                        "Sold / Total",
                                        "Available",
                                        "Actions"
                                    ].map((label) => (

                                        <th key={label}>

                                            {label}

                                        </th>

                                    ))}

                                </tr>

                            </thead>

                            <tbody>

                                {filtered.map((row) => {

                                    const left =
                                        row.totalQuantity -
                                        row.soldQuantity;

                                    return (

                                        <tr key={row._id}>

                                            <td>

                                                <strong>

                                                    {row.name}

                                                </strong>

                                                <small>

                                                    {row.description}

                                                </small>

                                            </td>

                                            <td data-label="Price">

                                                {row.price

                                                    ? money.format(row.price)

                                                    : "Free"}

                                            </td>

                                            <td data-label="Sold / Total">

                                                {row.soldQuantity}
                                                {" / "}
                                                {row.totalQuantity}

                                            </td>

                                            <td data-label="Available">

                                                <span
                                                    className={`eh-status-badge ${
                                                        left
                                                            ? "eh-published"
                                                            : "eh-unpublished"
                                                    }`}
                                                >

                                                    {left || "Sold out"}

                                                </span>

                                            </td>

                                            <td>

                                                <div className="eh-table-actions">

                                                    <button

                                                        className="eh-action-button"

                                                        onClick={() =>
                                                            setDialog({
                                                                action: "Edit",
                                                                row
                                                            })
                                                        }

                                                    >

                                                        Edit

                                                    </button>

                                                    <button

                                                        className="eh-action-button"

                                                        disabled={
                                                            row.soldQuantity > 0
                                                        }

                                                        onClick={() =>
                                                            setDialog({
                                                                action: "Delete",
                                                                row
                                                            })
                                                        }

                                                    >

                                                        Delete

                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    );

                                })}

                            </tbody>

                        </table>

                    </div>

                ) : (

                    <div className="eh-management-empty">

                        {rows.length

                            ? "No matching tickets."

                            : "Create your first ticket type."}

                    </div>

                )}

                <p className="tt-note">

                    Tickets with sales cannot be deleted.

                </p>

            </section>

            {dialog && (

                <TicketDialog

                    {...dialog}

                    remaining={remaining}

                    close={() => setDialog(null)}

                    onSave={save}

                />

            )}

        </>

    );

}

// Main Ticket Types Page

export default function TicketTypesPage({
    events,
    readTickets,
    saveTickets
}) {

    const [id, setId] = useState(

        String(events[0]?.id ?? "")

    );

    const selected = events.find(

        (event) => String(event.id) === id

    );

    return (

        <OrganizerLayout>

            <div className="tt-page">

                <div className="eh-organizer-heading">

                    <div>

                        <h1>Ticket types</h1>

                        <p>

                            Preview only · Sample tickets are saved in this tab.

                        </p>

                    </div>

                    {selected && (

                        <label className="tt-select">

                            Event

                            <select

                                value={id}

                                onChange={(event) =>
                                    setId(event.target.value)
                                }

                            >

                                {events.map((event) => (

                                    <option

                                        key={event.id}

                                        value={event.id}

                                    >

                                        {event.title}

                                    </option>

                                ))}

                            </select>

                        </label>

                    )}

                </div>

                {selected ? (

                    <Inventory

                        key={id}

                        event={selected}

                        readTickets={readTickets}

                        saveTickets={saveTickets}

                    />

                ) : (

                    <div className="eh-management-empty">

                        <p>

                            Create an event in My events first.

                        </p>

                        <button

                            className="tt-primary"

                            type="button"

                            onClick={() =>
                                window.location.assign(
                                    "/organizer/events/create"
                                )
                            }

                        >

                            + Create event

                        </button>

                    </div>

                )}

            </div>

        </OrganizerLayout>

    );

}