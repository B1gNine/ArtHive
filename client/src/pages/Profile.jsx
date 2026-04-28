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
    <div className="max-w-xl mx-auto mt-10 p-4">
      {user && !showDetails && (
        <div
          className="flex items-center gap-4 p-4 border rounded-lg shadow-md cursor-pointer hover:bg-gray-100"
          onClick={() => setShowDetails(true)}
        >
          <img
            src={user.profilePicture || 'https://via.placeholder.com/40'}
            alt="profile"
            className="w-14 h-14 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-2xl">My Profile</p>
          </div>
        </div>
      )}

      {user && showDetails && (
        <div className="mt-4 p-6 border rounded-lg shadow-md bg-white">
          <h2 className="text-center text-3xl font-bold mb-4">My Profile</h2>

          <div className='flex justify-center mb-4'>
            <div onClick={() => filePickerRef.current.click()} className="w-52 h-52 relative">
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
                      stroke: `rgb(62, 152, 199, ${imageFileUploadProgress / 100})`,
                    },
                  }}
                />
              )}
              <img
                className={`w-full h-full object-cover rounded-full ${imageFileUploadProgress && imageFileUploadProgress < 100 && 'opacity-25'}`}
                src={imageFileUrl || user.profilePicture}
                alt="Profile"
              />
            </div>
          </div>

          <input type="file" name="profilePicture" onChange={handleImageChange} ref={filePickerRef} hidden />
          <input type="text" name="username" defaultValue={user.username} onChange={handleChange} className="w-full p-2 border mb-4 mt-4 rounded" placeholder="Username" />
          <input type="email" name="email" defaultValue={user.email} onChange={handleChange} className="w-full p-2 border mb-4 rounded" placeholder="Email" />
          <input type="password" name="password" defaultValue={formData.password} onChange={handleChange} className="w-full p-2 border mb-4 rounded" placeholder="New Password" />
          
          <div className="flex gap-2 flex-wrap">
            <button onClick={handleUpdate} className="bg-blue-500 text-white px-4 py-2 rounded">Update Profile</button>
            <button onClick={() => setShowDetails(false)} className="text-gray-500 underline ml-auto">Back</button>
          </div>
        </div>
      )}
      {/* {updateUserSuccess && <Alert className='mt-5 text-green-500'>{updateUserSuccess}</Alert>} */}

      {/* <Modal show={showModal} onClose={() => setShowModal(false)} popup size="md">
        <Modal.Header />
        <Modal.Body>
          <div className="text-center">
            <HiOutlineExclamationCircle className="h-14 w-14 text-gray-400 mb-4 mx-auto" />
            <h3 className="mb-5 text-lg text-gray-500">Are you sure you want to delete your account?</h3>
            <div className="flex justify-center gap-4">
              <Button onClick={handleDelete}>Yes, I am Sure!!</Button>
              <Button onClick={() => setShowModal(false)}>No, Cancel</Button>
            </div>
          </div>
        </Modal.Body>
      </Modal> */}
    </div>
  );
};

export default Profile;
