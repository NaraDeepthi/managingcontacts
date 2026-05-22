import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { useContacts } from "../context/ContactContext";

import "../index.css";

const AddContact = () => {
  const { addContact } =
    useContacts();

  const navigate =
    useNavigate();

  const [formData, setFormData] =
    useState({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      company: "",
      status: "Active",
    });

  const [errors, setErrors] =
    useState<any>({});

  // Validation

  const validate = () => {
    const newErrors: any = {};

    // First Name

    if (!formData.firstName.trim()) {
      newErrors.firstName =
        "First name is required";
    } else if (
      !/^[A-Za-z ]+$/.test(
        formData.firstName
      )
    ) {
      newErrors.firstName =
        "Enter valid first name";
    }

    // Last Name

    if (!formData.lastName.trim()) {
      newErrors.lastName =
        "Last name is required";
    } else if (
      !/^[A-Za-z ]+$/.test(
        formData.lastName
      )
    ) {
      newErrors.lastName =
        "Enter valid last name";
    }

    // Email

    if (!formData.email.trim()) {
      newErrors.email =
        "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        formData.email
      )
    ) {
      newErrors.email =
        "Enter valid email";
    }

    // Phone

    if (!formData.phone.trim()) {
      newErrors.phone =
        "Phone number is required";
    } else if (
      !/^[0-9]{10}$/.test(
        formData.phone
      )
    ) {
      newErrors.phone =
        "Enter valid 10 digit phone number";
    }

    // Company

    if (!formData.company.trim()) {
      newErrors.company =
        "Company name is required";
    } else if (
      !/^[A-Za-z ]+$/.test(
        formData.company
      )
    ) {
      newErrors.company =
        "Enter valid company name";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );
  };

  // Submit

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (!validate()) return;

    addContact({
      id: Date.now().toString(),

      ...formData,

      status:
        formData.status as
          | "Active"
          | "Inactive",

      createdAt:
        new Date().toISOString(),
    });

    navigate("/");
  };

  // Input Change

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {
    const { name, value } =
      e.target;

    // Phone field only numbers

    if (name === "phone") {
      const onlyNumbers =
        value.replace(/\D/g, "");

      setFormData({
        ...formData,
        [name]: onlyNumbers,
      });

      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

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
          <h1
            className="contact-name"
            style={{
              marginTop: 0,
              marginBottom:
                "30px",
            }}
          >
            Add Contact
          </h1>

          <form
            onSubmit={
              handleSubmit
            }
          >
            {/* First Name */}

            <div
              style={{
                marginBottom:
                  "20px",
              }}
            >
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={
                  formData.firstName
                }
                onChange={
                  handleChange
                }
                className="search-input"
                style={{
                  width: "100%",
                  boxSizing:
                    "border-box",
                }}
              />

              {errors.firstName && (
                <p className="error-text">
                  {
                    errors.firstName
                  }
                </p>
              )}
            </div>

            {/* Last Name */}

            <div
              style={{
                marginBottom:
                  "20px",
              }}
            >
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={
                  formData.lastName
                }
                onChange={
                  handleChange
                }
                className="search-input"
                style={{
                  width: "100%",
                  boxSizing:
                    "border-box",
                }}
              />

              {errors.lastName && (
                <p className="error-text">
                  {
                    errors.lastName
                  }
                </p>
              )}
            </div>

            {/* Email */}

            <div
              style={{
                marginBottom:
                  "20px",
              }}
            >
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={
                  formData.email
                }
                onChange={
                  handleChange
                }
                className="search-input"
                style={{
                  width: "100%",
                  boxSizing:
                    "border-box",
                }}
              />

              {errors.email && (
                <p className="error-text">
                  {
                    errors.email
                  }
                </p>
              )}
            </div>

            {/* Phone */}

            <div
              style={{
                marginBottom:
                  "20px",
              }}
            >
              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                maxLength={10}
                value={
                  formData.phone
                }
                onChange={
                  handleChange
                }
                className="search-input"
                style={{
                  width: "100%",
                  boxSizing:
                    "border-box",
                }}
              />

              {errors.phone && (
                <p className="error-text">
                  {
                    errors.phone
                  }
                </p>
              )}
            </div>

            {/* Company */}

            <div
              style={{
                marginBottom:
                  "20px",
              }}
            >
              <input
                type="text"
                name="company"
                placeholder="Company Name"
                value={
                  formData.company
                }
                onChange={
                  handleChange
                }
                className="search-input"
                style={{
                  width: "100%",
                  boxSizing:
                    "border-box",
                }}
              />

              {errors.company && (
                <p className="error-text">
                  {
                    errors.company
                  }
                </p>
              )}
            </div>

            {/* Status */}

            <div
              style={{
                marginBottom:
                  "20px",
              }}
            >
              <select
                name="status"
                value={
                  formData.status
                }
                onChange={
                  handleChange
                }
                className="filter-select"
                style={{
                  width: "100%",
                  boxSizing:
                    "border-box",
                }}
              >
                <option>
                  Active
                </option>

                <option>
                  Inactive
                </option>
              </select>
            </div>

            {/* Button */}

            <button
              type="submit"
              className="delete-btn"
              style={{
                width: "100%",
                padding:
                  "16px",
                fontSize: "16px",
              }}
            >
              Save Contact
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddContact;