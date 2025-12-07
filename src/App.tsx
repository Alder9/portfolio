import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { InfiniteGrid } from './components/InfiniteGrid';
import { Home } from './components/Home';
import { Header } from './components/Header';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<InfiniteGrid />} />
      </Routes>
    </Router>
  );
}

export default App;
