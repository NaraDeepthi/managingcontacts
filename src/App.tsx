import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";

import AddContact from "./pages/AddContact";

import EditContact from "./pages/EditContact";

import { ContactProvider } from "./context/ContactContext";

import ContactDetails from "./pages/ContactDetails";

function App() {
  return (
    <ContactProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/add"
            element={<AddContact />}
          />

          <Route
            path="/edit/:id"
            element={<EditContact />}
          />
          <Route
  path="/contact/:id"
  element={<ContactDetails />}
/>
        </Routes>
      </BrowserRouter>
    </ContactProvider>
  );
}

export default App;