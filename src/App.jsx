import { Routes, Route } from 'react-router-dom';

import Teen from './pages/Teen.jsx';
import Company from './pages/Company.jsx';
import Footer from './components/Footer';
import Navbar from './components/Navbar.jsx';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Teen />} />
        <Route path="/company" element={<Company />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
