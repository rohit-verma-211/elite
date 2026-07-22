import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Careers from "./pages/Careers";
import Stocks from "./pages/Stocks";
import StockDetail from "./pages/StockDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/stocks" element={<Stocks />} />
        <Route path="/stocks/:symbol" element={<StockDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
