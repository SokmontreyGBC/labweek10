export default function FormDisplay({ value, onBack }) {
    return (
        <div className="data-table-container">
            <button onClick={onBack}>Back</button>
            <table className="data-table">
                <tbody>
                    <tr>
                        <td>Email:</td>
                        <td>{value.email}</td>
                    </tr>
                    <tr>
                        <td>Full Name:</td>
                        <td>{value.fullName}</td>
                    </tr>
                    <tr>
                        <td>Address:</td>
                        <td>{value.address}</td>
                    </tr>
                    <tr>
                        <td>City:</td>
                        <td>{value.city}</td>
                    </tr>
                    <tr>
                        <td>Province:</td>
                        <td>{value.province}</td>
                    </tr>
                    <tr>
                        <td>Postal Code:</td>
                        <td>{value.postalCode}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
}
