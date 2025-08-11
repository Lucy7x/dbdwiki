import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DbdDataProvider } from './context/DbdDataContext'; // Importe o novo provider
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Register from './pages/Register/Register';
import Login from './pages/Login/Login';
import Profile from './pages/Profile/Profile';
import Killers from './pages/Killers/Killers'; 
import KillerDetail from './pages/KillerDetail/KillerDetail';
import Survivors from './pages/Survivors/Survivors';
import SurvivorDetail from './pages/SurvivorDetail/SurvivorDetail';
import Perks from './pages/Perks/Perks';



import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DbdDataProvider> {/* Envolva a aplicação com o DbdDataProvider */}
        <Router>
          <Header />
          <main>
            <Routes>
              {/* Rotas Públicas */}
              <Route path="/" element={<Home />} />
              <Route path="/register" element={<Register />} />
              <Route path="/login" element={<Login />} />
               <Route path="/killers" element={<Killers />} />
                 <Route path="/killer/:killerName" element={<KillerDetail />} />
               <Route path="/survivors" element={<Survivors />} />
               <Route path="/survivor/:survivorName" element={<SurvivorDetail />} />
                <Route path="/perks" element={<Perks />} />
            


              {/* Rotas Protegidas */}
              <Route element={<ProtectedRoute />}>
                <Route path="/profile" element={<Profile />} />
              </Route>
              
            </Routes>
          </main>
          <Footer />
        </Router>
      </DbdDataProvider>
    </AuthProvider>
  );
};

export default App;