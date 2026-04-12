import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import Docs from "@/pages/Docs";
import Resources from "@/pages/Resources";
import Navbar from "@/components/Navbar";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/resources" element={<Resources />} />
      </Routes>
    </Router>
  );
}
