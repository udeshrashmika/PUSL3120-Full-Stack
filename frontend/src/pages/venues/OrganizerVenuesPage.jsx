import VenueDirectory from "./VenueDirectory.jsx";

export default function OrganizerVenuesPage({
    previewEdit = false
}) {
    return (
        <VenueDirectory previewEdit={previewEdit} />
    );
}
