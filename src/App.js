import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Menu from "./pages/menu";
import Details from "./pages/details";
import Film from "./pages/film";
import Single from "./pages/single";
import Weather from "./pages/weather";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Menu/>}></Route>
          <Route path="/details/:id" element={<Details/>}></Route>
          <Route path="/film" element={<Film/>}></Route>
          <Route path="/single/:id" element={<Single/>}></Route>
          <Route path="/weather" element={<Weather/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
