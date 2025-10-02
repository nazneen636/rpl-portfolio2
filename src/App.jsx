import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Root from "./components/common/Root";
import Home from "./pages/Home";
import About from "./pages/About";
import Service from "./pages/Service";
import Porfolio from "./pages/Porfolio";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Root />}>
          <Route index element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/portfolio" element={<Porfolio />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
