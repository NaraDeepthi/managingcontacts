import { useState } from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import { useContacts } from "../context/ContactContext";

import "../App.css";

const EditContact = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const {
    contacts,
    updateContact,
  } = useContacts();

  const existingContact =
    contacts.find(
      (contact) =>
        contact.id === id
    );

  if (!existingContact) {
    return (
      <h1>
        Contact Not Found
      </h1>
    );
  }

  const [formData, setFormData] =
    useState(existingContact);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    updateContact(formData);

    navigate("/");
  };

  return (
    <div className="add-page">
      <div className="form-card">
        <h1 className="form-title">
          Edit Contact
        </h1>

        <form
          onSubmit={handleSubmit}
          className="contact-form"
        >
          <input
            type="text"
            name="firstName"
            value={
              formData.firstName
            }
            onChange={handleChange}
            className="form-input"
          />

          <input
            type="text"
            name="lastName"
            value={
              formData.lastName
            }
            onChange={handleChange}
            className="form-input"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-input"
          />

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="form-input"
          />

          <input
            type="text"
            name="company"
            value={
              formData.company
            }
            onChange={handleChange}
            className="form-input"
          />

          <select
            name="status"
            value={
              formData.status
            }
            onChange={handleChange}
            className="form-input"
          >
            <option value="Active">
              Active
            </option>

            <option value="Inactive">
              Inactive
            </option>
          </select>

          <button
            type="submit"
            className="save-btn"
          >
            Update Contact
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditContact;