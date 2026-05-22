import { Link } from "react-router-dom";

import type { Contact } from "../types/contact";

interface Props {
  contacts: Contact[];

  onDelete: (id: string) => void;
}

const ContactTable = ({
  contacts,
  onDelete,
}: Props) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full bg-white rounded shadow">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-3">
              Name
            </th>

            <th>Email</th>

            <th>Phone</th>

            <th>Company</th>

            <th>Status</th>

            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {contacts.map((contact) => (
            <tr
              key={contact.id}
              className="border-t text-center"
            >
              <td className="p-3">
                {contact.firstName}{" "}
                {contact.lastName}
              </td>

              <td>{contact.email}</td>

              <td>{contact.phone}</td>

              <td>{contact.company}</td>

              <td>{contact.status}</td>

              <td className="space-x-2">
                <Link
                  to={`/contact/${contact.id}`}
                  className="text-blue-600"
                >
                  View
                </Link>

                <button
                  onClick={() =>
                    onDelete(contact.id)
                  }
                  className="text-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ContactTable;