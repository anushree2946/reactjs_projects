import React from 'react';
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter, Routes, Route, Router } from "react-router-dom";

function App() {

  return(
    <>
      <Router>
      <Navbar/>
        <Routes>
          <Route path="/" element={<News key="general" pageSize={9} country="in" /> }/>
        </Routes>
      </Router>
    </>
  );
  
}
export default App;