import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { BlogProvider } from './context/BlogContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Create from './pages/Create';
import Edit from './pages/Edit';
import Auth from './pages/Auth';
import { useContext } from 'react';
import { BlogContext } from './context/BlogContext';

function App() {
  return (
    <BlogProvider>
    <Router>
        <div className={`min-h-screen ${useContext(BlogContext).darkMode ? 'dark bg-gray-900' : 'bg-gray-100'}`}>
          <Navbar />
          <main className="container mx-auto p-4">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/create" element={<Create />} />
              <Route path="/edit/:id" element={<Edit />} />
              <Route path="/login" element={<Auth />} />
              <Route path="/post/:id" element={<Post />} />
            </Routes>
          </main>
        </div>
      </Router>
    </BlogProvider>
  );
}

export default App;