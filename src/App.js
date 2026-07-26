import './App.css';


import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from './Pages/home';
import ChatLog from './Pages/ChatLog';
import Profile from './Pages/Profile';
import ProtectedRoute from './Pages/ProtectRoute';

function App() {
  return (
    <Router>
      <div className="App">
        <div className="container">
          <div className="main">

            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/chat" element={
                <ProtectedRoute>
                  <ChatLog />
                </ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute>
                <Profile />
                </ProtectedRoute>
              } />

              
            </Routes>

          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;