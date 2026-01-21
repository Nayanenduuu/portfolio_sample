import React from "react";
import Contact from "./Components/Contact";
import Experience from "./Components/Experience";
import HeaderLeft from "./Components/HeaderLeft";
import Home from "./Components/Home";
import Project from "./Components/Project";

function App() {
  return (
    <>
      <div className="flex min-h-screen w-full subpixel-antialiased">
        <HeaderLeft/>
        <main className="flex-[3]">
          <Home/>
          <Experience/>
          <Project/>
          <Contact/>
        </main>
      </div>
    </>
  );
}

export default App;