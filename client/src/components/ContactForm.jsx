import { useState, useEffect } from "react";
import axios from "axios";

const ContactForm = ({ onSuccess, editData }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editData) {
      setFormData({
        name: editData.name || "",
        email: editData.email || "",
        phone: editData.phone || "",
        message: editData.message || "",
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editData) {
        await axios.put(
          `https://contact-management-webapp-server.onrender.com/api/contacts/${editData._id}`,
          formData
        );
      } else {
        await axios.post(
          "https://contact-management-webapp-server.onrender.com/api/contacts",
          formData
        );
      }

      onSuccess();
    } catch (error) {
      console.error("Save failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2 className="page-title">
        {editData ? "Edit Contact" : "Add Contact"}
      </h2>

      <input
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
        required
      />

      <textarea
        name="message"
        placeholder="Message (optional)"
        value={formData.message}
        onChange={handleChange}
      />

      <button type="submit" disabled={loading}>
        {loading
          ? "Saving..."
          : editData
          ? "Update Contact"
          : "Save Contact"}
      </button>
    </form>
  );
};

export default ContactForm;
