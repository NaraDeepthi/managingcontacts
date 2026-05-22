import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  status: "Active" | "Inactive";
  createdAt: string;
}

interface ContactContextType {
  contacts: Contact[];

  addContact: (
    contact: Contact
  ) => void;

  deleteContact: (
    id: string
  ) => void;

  updateContact: (
    contact: Contact
  ) => void;
}

const ContactContext =
  createContext<ContactContextType | null>(
    null
  );

export const ContactProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [contacts, setContacts] =
    useState<Contact[]>(() => {
      const stored =
        localStorage.getItem(
          "contacts"
        );

      return stored
        ? JSON.parse(stored)
        : [];
    });

  useEffect(() => {
    localStorage.setItem(
      "contacts",
      JSON.stringify(contacts)
    );
  }, [contacts]);

  const addContact = (
    contact: Contact
  ) => {
    setContacts((prev) => [
      ...prev,
      contact,
    ]);
  };

  const deleteContact = (
    id: string
  ) => {
    setContacts((prev) =>
      prev.filter(
        (contact) =>
          contact.id !== id
      )
    );
  };

  const updateContact = (
    updatedContact: Contact
  ) => {
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id ===
        updatedContact.id
          ? updatedContact
          : contact
      )
    );
  };

  return (
    <ContactContext.Provider
      value={{
        contacts,
        addContact,
        deleteContact,
        updateContact,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
};

export const useContacts =
  () => {
    const context =
      useContext(ContactContext);

    if (!context) {
      throw new Error(
        "useContacts must be used inside provider"
      );
    }

    return context;
  };