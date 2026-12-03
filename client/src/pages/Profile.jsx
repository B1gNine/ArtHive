import { useState, useEffect, useRef } from 'react';
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase";
import axios from 'axios';
import { toast } from 'react-toastify';
import { CircularProgressbar } from 'react-circular-progressbar';
import { updateStart, updateSuccess, updateFailure, deleteUserStart, deleteUserSuccess, deleteUserFailure, signOut } from '../redux/user/userSlice'
import 'react-circular-progressbar/dist/styles.css';
import 'react-toastify/dist/ReactToastify.css';
// import { Alert, Modal, Button } from 'flowbite-react';
// import { HiOutlineExclamationCircle } from "react-icons/hi";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    profilePicture: ''
  });
  const [imageFile, setImageFile] = useState(null);
  const [imageFileUrl, setImageFileUrl] = useState(null);
  const [imageFileUploadProgress, setImageFileUploadProgress] = useState(null);
  const [imageFileUploading, setImageFileUploading] = useState(false);
  const [updateUserSuccess, setUpdateUserSuccess] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const filePickerRef = useRef();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get('http://localhost:9000/api/user', { withCredentials: true });
        setUser(res.data);
        setFormData({
          username: res.data.username,
          email: res.data.email,
          password: '',
          profilePicture: res.data.profilePicture
        });
      } catch (error) {
        console.error('Failed to fetch user', error);
      }
    };

    fetchUser();
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImageFileUrl(URL.createObjectURL(file));
    }
  };

  useEffect(() => {
    if (imageFile) {
      uploadImage();
    }
  }, [imageFile]);

  const uploadImage = async () => {
    setImageFileUploading(true);
    const storageRef = ref(storage, `profilePictures/${imageFile.name}`);
    const uploadTask = uploadBytesResumable(storageRef, imageFile);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        setImageFileUploadProgress(progress.toFixed(0));
      },
      (error) => {
        console.error('Could not upload image', error);
        setImageFileUploadProgress(null);
        setImageFileUploading(false);
      },
      () => {
        getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
          setImageFileUrl(downloadURL);
          setFormData((prev) => ({ ...prev, profilePicture: downloadURL }));
          setImageFileUploading(false);
        });
      }
    );
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'profilePicture') {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      let imgUrl = '';
      
       // if (formData.profilePicture instanceof File) {
      //   const storageRef = ref(storage, profilePictures/${formData.profilePicture.name});
      //   await uploadBytesResumable(storageRef, formData.profilePicture);
      //   imgUrl = await getDownloadURL(storageRef);
      // }
  
      const res = await axios.put(`http://localhost:9000/api/update/${user._id}`,
        {
          username: formData.username,
          email: formData.email,
          password: formData.password,
          profilePicture: imgUrl || user.profilePicture,
        },
        { withCredentials: true }
      );
  
      setUpdateUserSuccess('Profile updated successfully!');
      toast.success('Profile updated successfully!');  
    } catch (err) {
      console.error('Update error:', err);
      if (err.response && err.response.data && err.response.data.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error('Failed to update profile.');
      }
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-6">
      {user && !showDetails && (
        <div
          className="flex items-center justify-between gap-4 p-5 border border-stone-200 rounded-2xl bg-white shadow-sm cursor-pointer hover:border-amber-800/40 hover:shadow-md transition-all"
          onClick={() => setShowDetails(true)}
        >
          <div className="flex items-center gap-4">
            <img
              src={user.profilePicture || 'https://via.placeholder.com/40'}
              alt="profile"
              className="w-14 h-14 rounded-full object-cover border border-stone-200"
            />
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
                Account
              </span>
              <p className="font-serif-display font-semibold text-2xl text-stone-900">
                {user.username || 'My Profile'}
              </p>
              <p className="text-xs text-stone-500">{user.email}</p>
            </div>
          </div>
          <span className="text-sm font-medium text-amber-800">Edit →</span>
        </div>
      )}

      {user && showDetails && (
        <div className="mt-4 p-8 border border-stone-200 rounded-2xl shadow-sm bg-white">
          <div className="text-center mb-6">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
              Account Details
            </span>
            <h2 className="font-serif-display text-3xl font-semibold text-stone-900 mt-1">
              My Profile
            </h2>
          </div>

          <div className="flex justify-center mb-6">
            <div
              onClick={() => filePickerRef.current.click()}
              className="w-36 h-36 relative cursor-pointer group"
              title="Click to change profile picture"
            >
              {imageFileUploadProgress && (
                <CircularProgressbar
                  value={imageFileUploadProgress || 0}
                  text={`${imageFileUploadProgress}%`}
                  strokeWidth={5}
                  styles={{
                    root: {
                      width: '100%',
                      height: '100%',
                      position: 'absolute',
                      top: '0',
                      left: '0',
                    },
                    path: {
                      stroke: `rgba(154, 52, 18, ${imageFileUploadProgress / 100})`,
                    },
                  }}
                />
              )}
              <img
                className={`w-full h-full object-cover rounded-full border-2 border-stone-200 group-hover:border-amber-800 transition-colors ${
                  imageFileUploadProgress && imageFileUploadProgress < 100 && 'opacity-25'
                }`}
                src={imageFileUrl || user.profilePicture}
                alt="Profile"
              />
            </div>
          </div>

          <input
            type="file"
            name="profilePicture"
            onChange={handleImageChange}
            ref={filePickerRef}
            hidden
          />

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Username
              </label>
              <input
                type="text"
                name="username"
                defaultValue={user.username}
                onChange={handleChange}
                className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
                placeholder="Username"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="email"
                defaultValue={user.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
                placeholder="Email"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                New Password
              </label>
              <input
                type="password"
                name="password"
                defaultValue={formData.password}
                onChange={handleChange}
                className="w-full rounded-xl border border-stone-300 bg-[#faf8f5] px-4 py-3 text-sm text-stone-900 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
                placeholder="Leave blank to keep current"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6">
            <button
              onClick={handleUpdate}
              className="rounded-full bg-stone-900 text-stone-50 px-6 py-2.5 text-sm font-medium hover:bg-amber-900 transition-colors cursor-pointer"
            >
              Update Profile
            </button>
            <button
              onClick={() => setShowDetails(false)}
              className="ml-auto text-sm font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
            >
              Back
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
