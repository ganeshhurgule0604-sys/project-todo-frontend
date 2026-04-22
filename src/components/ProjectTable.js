export default function ProjectTable({ data, onEdit, onDelete }) {
    return (
        <table border="1">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
                {data.map((p) => (
                    <tr key={p.id}>
                        <td>{p.name}</td>
                        <td>{p.location}</td>
                        <td>{p.status}</td>
                        <td>
                            <button onClick={() => onEdit(p)}>Edit</button>
                            <button onClick={() => onDelete(p.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}