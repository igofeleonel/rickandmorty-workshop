import Home from "../pages/home/Home";
import Characters from "../pages/characters/Characters";
import Locations from "../pages/locations/Locations";
import { Routes, Route } from "react-router";

export default function Router() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/characters" element={<Characters />} />
      <Route path="/locations" element={<Locations />} />
    </Routes>
  );
}
