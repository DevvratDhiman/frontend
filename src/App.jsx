// import { useState } from 'react'
// import './App.css'

// import EventList from './Components/eventlist'

// function App() {
//     return<EventList />
// }

// export default App;


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';

import EventList from './Components/eventlist';
import EventUpdate from './Components/eventupdate'; 
import EventDetails from './Components/EventDetails';
import RegisterForm from "./Components/RegisterForm";
import Signup from "./Components/Signup";
import Login from "./Components/Login";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<EventList />} />   
        <Route path="/events" element={<EventList />} /> 
        <Route path="/events/update/:id" element={<EventUpdate />} /> 
        <Route path="/events/:id" element={<EventDetails />} /> 
          <Route path="/events/register/:id" element={<RegisterForm />} />
           <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
