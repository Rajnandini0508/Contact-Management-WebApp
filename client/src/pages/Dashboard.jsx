import { useState } from "react";
import Home from "./Home";
import ContactList from "../components/ContactList";
import ContactForm from "../components/ContactForm";

const Dashboard = ({ view, setView }) => {
  const [editContact, setEditContact] = useState(null);

  if (view === "home") {
    return (
      <Home
        onAdd={() => setView("add")}
        onViewAll={() => setView("list")}
      />
    );
  }

  if (view === "list") {
    return (
      <ContactList
        onEdit={(contact) => {
          setEditContact(contact);
          setView("add");
        }}
      />
    );
  }

  if (view === "add") {
    return (
      <ContactForm
        editData={editContact}
        onSuccess={() => {
          setEditContact(null);
          setView("list");
        }}
      />
    );
  }

  return null;
};

export default Dashboard;
