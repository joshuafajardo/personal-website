import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'; //important for bootstrap!
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Home';
import { NoMatch } from './NoMatch';
import Prosthetic from './projects/prosthetic';
import AtomicBot from './projects/atomicbot';

function App() {
  return (
    <React.Fragment>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/prosthetic-simulator" element={<Prosthetic />} />
          <Route path="/chess-bot" element={<AtomicBot />} />
          <Route path="*" element={<NoMatch />} />
        </Routes>
      </Router>
    </React.Fragment>
  );
}

export default App;
