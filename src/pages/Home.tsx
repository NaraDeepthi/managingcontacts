import { useState } from "react";

import { Link } from "react-router-dom";

import { useContacts } from "../context/ContactContext";

import "../index.css";

const Home = () => {
  const {
    contacts,
    deleteContact,
  } = useContacts();

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("All");

  const filteredContacts =
    contacts.filter((contact) => {
      const fullName =
        `${contact.firstName} ${contact.lastName}`.toLowerCase();

      const matchesSearch =
        fullName.includes(
          search.toLowerCase()
        ) ||
        contact.email
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesFilter =
        filter === "All" ||
        contact.status === filter;

      return (
        matchesSearch &&
        matchesFilter
      );
    });

  const activeContacts =
    contacts.filter(
      (c) => c.status === "Active"
    ).length;

  const inactiveContacts =
    contacts.filter(
      (c) => c.status === "Inactive"
    ).length;

  return (
    <div className="page">
      {/* Navbar */}

      <div className="navbar">
        <div>
          <h1 className="logo">
            Contact Manager
          </h1>

          <p className="subtitle">
            Manage your professional contacts
          </p>
        </div>

        <Link
          to="/add"
          className="add-btn"
        >
          + Add Contact
        </Link>
      </div>

      <div className="container">
        {/* Stats */}

        <div className="stats-grid">
          <div className="stat-card purple">
            <h2>
              Total Contacts
            </h2>

            <p>
              {contacts.length}
            </p>
          </div>

          <div className="stat-card green">
            <h2>
              Active Contacts
            </h2>

            <p>
              {activeContacts}
            </p>
          </div>

          <div className="stat-card red">
            <h2>
              Inactive Contacts
            </h2>

            <p>
              {inactiveContacts}
            </p>
          </div>
        </div>

        {/* Search */}

        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="search-input"
          />

          <select
            value={filter}
            onChange={(e) =>
              setFilter(
                e.target.value
              )
            }
            className="filter-select"
          >
            <option>
              All
            </option>

            <option>
              Active
            </option>

            <option>
              Inactive
            </option>
          </select>
        </div>

        {/* Empty State */}

        {filteredContacts.length ===
        0 ? (
          <div
            className="contact-card"
            style={{
              textAlign: "center",
              padding: "60px",
            }}
          >
            <h1>
              No Contacts Found
            </h1>

            <p className="contact-info">
              Add contacts to see
              them here
            </p>
          </div>
        ) : (
          <div className="contacts-grid">
            {filteredContacts.map(
              (contact) => (
                <Link
                  to={`/contact/${contact.id}`}
                  key={contact.id}
                  style={{
                    textDecoration:
                      "none",
                  }}
                >
                  <div className="contact-card">
                    {/* Avatar */}

                    <div className="avatar">
                      {
                        contact
                          .firstName[0]
                      }
                    </div>

                    {/* Name */}

                    <h2 className="contact-name">
                      {
                        contact.firstName
                      }{" "}
                      {
                        contact.lastName
                      }
                    </h2>

                    {/* Details */}

                    <p className="contact-info">
                      📧{" "}
                      {
                        contact.email
                      }
                    </p>

                    <p className="contact-info">
                      📱{" "}
                      {
                        contact.phone
                      }
                    </p>

                    <p className="contact-info">
                      🏢{" "}
                      {
                        contact.company
                      }
                    </p>

                    {/* Footer */}

                    <div className="card-footer">
                      <span
                        className={`badge ${
                          contact.status ===
                          "Active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        {
                          contact.status
                        }
                      </span>

                      <div
                        style={{
                          display:
                            "flex",
                          gap: "10px",
                        }}
                      >
                        {/* Edit */}

                        <Link
                          to={`/edit/${contact.id}`}
                          className="add-btn"
                          onClick={(
                            e
                          ) =>
                            e.stopPropagation()
                          }
                          style={{
                            padding:
                              "10px 16px",
                            fontSize:
                              "14px",
                          }}
                        >
                          Edit
                        </Link>

                        {/* Delete */}

                        <button
                          onClick={(
                            e
                          ) => {
                            e.preventDefault();

                            const confirmDelete =
                              window.confirm(
                                "Are you sure you want to delete this contact?"
                              );

                            if (
                              confirmDelete
                            ) {
                              deleteContact(
                                contact.id
                              );
                            }
                          }}
                          className="delete-btn"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;