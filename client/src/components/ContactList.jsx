import { useEffect, useState } from "react";
import axios from "axios";

const ContactList = ({ onEdit }) => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this contact?")) return;

        try {
            await axios.delete(`https://contact-management-webapp-server.onrender.com/api/contacts/${id}`);
            setContacts(contacts.filter(c => c._id !== id));
        } catch (error) {
            console.error("Delete failed", error);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const fetchContacts = async () => {
        try {
            const res = await axios.get("https://contact-management-webapp-server.onrender.com/api/contacts");
            setContacts(res.data);
        } catch (error) {
            console.error("Error fetching contacts:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <p>Loading contacts...</p>;
    }

    return (
        <div className='container'>
            <h2 className="page-title">Contacts</h2>
            {contacts.length === 0 ? (
                <p>No contacts found</p>
            ) : (
            <div className="table-wrapper">
                <table className="contact-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Phone</th>
                            <th>Email</th>
                            <th>Message</th>
                            <th>Actions</th>

                        </tr>
                    </thead>
                    <tbody>
                        {contacts.map((contact) => (
                            <tr key={contact._id}>
                                <td>{contact.name}</td>
                                <td>{contact.phone}</td>
                                <td>{contact.email}</td>
                                <td>{contact.message || "-"}</td>
                                <td>
                                    <button className="action-btn edit-btn" onClick={() => {onEdit(contact)}}>Edit</button>
                                    <button className="action-btn delete-btn" onClick={() => handleDelete(contact._id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            )}
        </div>
    );
};

export default ContactList;
