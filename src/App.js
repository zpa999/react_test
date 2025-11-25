import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-blue-600">Home Page</h1>
      <p className="mt-2 text-gray-600">Welcome to the React CRA app with Tailwind CSS!</p>
    </div>
  );
}

function About() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold text-green-600">About Page</h1>
      <p className="mt-2 text-gray-600">This is the about page.</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <nav className="bg-white shadow p-4">
          <ul className="flex space-x-4">
            <li>
              <Link to="/" className="text-blue-500 hover:text-blue-700 font-semibold">Home</Link>
            </li>
            <li>
              <Link to="/about" className="text-blue-500 hover:text-blue-700 font-semibold">About</Link>
            </li>
          </ul>
        </nav>

        <div className="container mx-auto mt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
