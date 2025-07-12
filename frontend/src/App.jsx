import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ItemDetail from "./pages/ItemDetail";

function App() {
  return (
    <Router>
      <Routes>
        {/* Dynamic route to view item detail by ID */}
        <Route path="/item/:id" element={<ItemDetail />} />
        
        {/* Optional: fallback route */}
        <Route path="*" element={<div className="p-8 text-center">404 - Page Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;
