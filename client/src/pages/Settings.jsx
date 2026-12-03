import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Profile from '../pages/Profile';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import { signOut } from '../redux/user/userSlice';

const Settings = () => {
  const [user, setUser] = useState(null);
  const dispatch = useDispatch();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    profilePicture: ''
  });

  const confirmLogout = async () => {
    try {
      await axios.post('http://localhost:9000/api/signout', {}, { withCredentials: true });
  
      localStorage.removeItem("user");
      dispatch(signOut());
  
      setUser(null);
      setFormData({
        username: '',
        email: '',
        password: '',
        profilePicture: ''
      });
  
      window.dispatchEvent(new Event("storage"));
      window.location.href = '/sign-in';
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const handleDelete = () => {
    toast.info(
      <div className="flex flex-col space-y-2">
        <p>Are you sure you want to delete your account?</p>
        <div className="flex justify-end gap-2">
          <button
            onClick={async () => {
              try {
                await axios.delete(`http://localhost:9000/api/delete/${user._id}`, { withCredentials: true });
                toast.dismiss();
                toast.success("Account deleted");
                window.location.href = '/sign-up';
              } catch (err) {
                toast.dismiss();
                toast.error("Failed to delete account.");
              }
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
          >
            Yes, Delete
          </button>
          <button
            onClick={() => toast.dismiss()}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-3 py-1 rounded text-sm"
          >
            Cancel
          </button>
        </div>
      </div>,
      { autoClose: false }
    );
  };

  return (
    <div className="flex flex-col bg-[#faf8f5] text-stone-900 justify-between min-h-screen p-6 pb-24 md:pb-12">
      <div className="mx-auto max-w-3xl w-full">
        <Profile />
      </div>

      <div className="mx-auto max-w-3xl w-full mt-8 pt-6 border-t border-stone-200 flex flex-wrap gap-3">
        <button
          onClick={() => setShowLogoutModal(true)}
          className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-medium text-stone-800 hover:border-stone-900 transition-colors cursor-pointer"
        >
          Logout
        </button>
        <button
          onClick={handleDelete}
          className="rounded-full border border-red-200 bg-red-50 px-5 py-2.5 text-sm font-medium text-red-700 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
        >
          Delete Account
        </button>
      </div>

      {showLogoutModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-stone-950/50 backdrop-blur-xs z-50 p-4">
          <div className="bg-white border border-stone-200 p-6 rounded-2xl shadow-xl text-center space-y-5 w-full max-w-sm">
            <h2 className="font-serif-display text-2xl font-semibold text-stone-900">
              Sign out of ArtHive?
            </h2>
            <div className="flex justify-center gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="rounded-full border border-stone-300 px-5 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={confirmLogout}
                className="rounded-full bg-stone-900 hover:bg-amber-900 text-white px-5 py-2 text-sm font-medium transition-colors cursor-pointer"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
