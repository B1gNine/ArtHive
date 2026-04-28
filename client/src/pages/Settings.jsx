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
    <div className="flex flex-col bg-gray-100 justify-between min-h-screen p-6 pb-20">
      <div>
        <Profile />
      </div>

      <div className="mt-auto self-start flex gap-2">
        <button
          onClick={() => setShowLogoutModal(true)}
          className="bg-yellow-500 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
        <button
          onClick={handleDelete}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Delete Account
        </button>
      </div>

      {showLogoutModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center space-y-4 w-100">
            <h2 className="text-md">Are you sure you want to logout?</h2>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded"
              >
                No
              </button>
              <button
                onClick={confirmLogout}
                className="bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded"
              >
                Yes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
