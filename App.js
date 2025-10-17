// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import StudentForm from './StudentForm';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/studentform" element={<StudentForm />} />
      </Routes>
    </Router>
  );
}
