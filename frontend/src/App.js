
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";
import CreateTrip from "./pages/CreateTrip";
import Profile from "./pages/Profile";
import Feedback from "./pages/Feedback";
import PoliceDashboard from "./pages/PoliceDashboard";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/create-trip" element={<CreateTrip />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/police-dashboard" element={<PoliceDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;