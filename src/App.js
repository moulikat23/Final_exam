import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./components/Home";
import About from "./components/About";
import ReduxTodo from "./components/ReduxTodo";
import CrudAxios from "./components/CrudAxios";
import PhotoGallery from "./components/PhotoGallery";
import ContactForm from "./components/ContactForm";

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-dark bg-dark p-3">
        <Link className="btn btn-light m-1" to="/">Home</Link>
        <Link className="btn btn-light m-1" to="/about">About</Link>
        <Link className="btn btn-light m-1" to="/redux">Redux</Link>
        <Link className="btn btn-light m-1" to="/crud">CRUD</Link>
        <Link className="btn btn-light m-1" to="/gallery">Gallery</Link>
        <Link className="btn btn-light m-1" to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/redux" element={<ReduxTodo />} />
        <Route path="/crud" element={<CrudAxios />} />
        <Route path="/gallery" element={<PhotoGallery />} />
        <Route path="/contact" element={<ContactForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
