import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./pages/Home";
import Generation from "./pages/Generation";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gen/:number" element={<Generation />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}