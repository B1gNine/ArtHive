import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Collection from './pages/Collection';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import UploadArt from './pages/UploadArt';
import Dashboard from './pages/Dashboard';
import Seller from './pages/Seller';
import Admin from './components/Admin';
import Profile from './pages/Profile';
import CategoryArtworks from './pages/CategoryArtworks';
import Chat from './pages/Chat';
import ChatButton from './pages/ChatButton';
import Inbox from './pages/Inbox';
import Settings from './pages/Settings';
import ForgotPassword from './pages/ForgotPassword';
import ChooseAccountType from './pages/ChooseAccountType';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/contact" element={<Contact />} />
            <Route path='/sign-in' element={<SignIn />} />
            <Route path='/sign-up' element={<SignUp />} />
            <Route path='/upload' element={<UploadArt />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/seller' element={<Seller />} />
            <Route path='/admin' element={<Admin />} />
            <Route path='/profile' element={<Profile />} />
            <Route path='/collections/:category' element={<CategoryArtworks />} />
            <Route path='/chat' element={<Chat />} />
            <Route path='/chat-button' element={<ChatButton />} />
            <Route path='/inbox' element={<Inbox />} />
            <Route path='/settings' element={<Settings />} />
            <Route path='/forgot-password' element={<ForgotPassword />} />
            <Route path="/choose-account" element={<ChooseAccountType />} />
          </Routes>
        </main>
        <ToastContainer position="top-left" autoClose={3000} hideProgressBar />
      </div>
    </Router>
  );
}

export default App;