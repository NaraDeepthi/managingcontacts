import { useParams } from "react-router-dom";

import { Link } from "react-router-dom";

import { useContacts } from "../context/ContactContext";

import "../index.css";

const ContactDetails = () => {
  const { id } = useParams();

  const { contacts } =
    useContacts();

  const contact =
    contacts.find(
      (c) => c.id === id
    );

  if (!contact) {
    return (
      <div className="page">
        <div className="container">
          <h1>
            Contact Not Found
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div
          className="contact-card"
          style={{
            maxWidth: "700px",
            margin: "auto",
          }}
        >
          <div className="avatar">
            {
              contact.firstName[0]
            }
          </div>

          <h1 className="contact-name">
            {
              contact.firstName
            }{" "}
            {
              contact.lastName
            }
          </h1>

          <p className="contact-info">
            📧 {contact.email}
          </p>

          <p className="contact-info">
            📱 {contact.phone}
          </p>

          <p className="contact-info">
            🏢{" "}
            {contact.company}
          </p>

          <p className="contact-info">
            📅 Added On:{" "}
            {new Date(
              contact.createdAt
            ).toLocaleDateString()}
          </p>

          <div
            className={`badge ${
              contact.status ===
              "Active"
                ? "active"
                : "inactive"
            }`}
            style={{
              marginTop: "20px",
              width: "fit-content",
            }}
          >
            {contact.status}
          </div>

          <Link
            to="/"
            className="add-btn"
            style={{
              display:
                "inline-block",
              marginTop: "30px",
            }}
          >
            ← Back
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;