import { useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import "./App.css";
import Navbar from "./components/Navbar"

function App() {
  const [view, setView] = useState("home");

  return (
    <Layout>
      <Navbar
        onViewChange={setView}
        showBack={view !== "home"}
      />
      <Dashboard view={view} setView={setView} />
    </Layout>
  );
}

export default App;
