import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Details from "./pages/Details";
import CreateAccount from "./pages/CreateAccount";
import Login from "./pages/Login";
import AccountSettings from "./pages/AccountSettings";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <div className="mobile-frame">

          <Routes>

            {/* Home Screen */}
            <Route
              path="/"
              element={<Home />}
            />

            {/* Create Account Screen */}
            <Route
              path="/create-account"
              element={<CreateAccount />}
            />

            {/* Login Screen */}
            <Route
              path="/login"
              element={<Login />}
            />

            {/* Account Settings Screen */}
            <Route
              path="/account-settings"
              element={<AccountSettings />}
            />

            {/* Details Screen */}
            <Route
              path="/details"
              element={<Details />}
            />

          </Routes>

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;