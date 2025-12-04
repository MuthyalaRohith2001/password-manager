import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Manager from "./components/Manager";
import Footer from "./components/Footer";

function App() {
  return (
    <>
    <Navbar></Navbar>
     <Manager></Manager>
     <Footer></Footer>
    </>
  );
}

export default App;
