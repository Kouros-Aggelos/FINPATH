import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [isAuthed, setIsAuthed] = useState(false);

  return isAuthed ? (
    <Dashboard onLogout={() => setIsAuthed(false)} />
  ) : (
    <Login onLoginSuccess={() => setIsAuthed(true)} />
  );
}
