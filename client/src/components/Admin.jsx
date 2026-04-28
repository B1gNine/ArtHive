import { useEffect, useState } from 'react';
import axios from 'axios';

const Panel = () => {
  const [applications, setApplications] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [buyers, setBuyers] = useState([]);

  useEffect(() => {
    fetchUsers();
    fetchApplications();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:9000/api/admin/users');
      const sellerList = response.data.filter(user => user.isSeller);
      const buyerList = response.data.filter(user => !user.isSeller);
      setSellers(sellerList);
      setBuyers(buyerList);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchApplications = async () => {
    try {
      const response = await axios.get('http://localhost:9000/api/admin/seller-applications');
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const deleteSellerPost = async (postId) => {
    try {
      await axios.delete(`http://localhost:9000/api/admin/delete-post/${postId}`);
      alert('Post deleted successfully');
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  const updateApplicationStatus = async (id, status) => {
    try {
      await axios.patch(`http://localhost:9000/api/admin/seller-application/${id}`, { status });
      setApplications((prev) => prev.map(app => app._id === id ? { ...app, status } : app));
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  return (
    <div className="min-h-screen p-8">
      <h2 className="text-3xl mb-6">Applications</h2>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">First Name</th>
            <th className="border p-2">Last Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Address</th>
            <th className="border p-2">Handle</th>
            <th className="border p-2">Artistic Field</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id} className="border">
              <td className="border p-2">{app.firstName}</td>
              <td className="border p-2">{app.lastName}</td>
              <td className="border p-2">{app.email}</td>
              <td className="border p-2">{app.phone}</td>
              <td className="border p-2">{app.streetAddress} {app.city} {app.state} {app.postalCode} {app.country}</td>
              <td className="border p-2">{app.socialMedia}</td>
              <td className="border p-2">{app.artisticField || app.otherField}</td>
              <td className="border p-2 font-bold">{app.status}</td>
              <td className="border p-2">
                {app.status === 'Pending' && (
                  <>
                    <button onClick={() => updateApplicationStatus(app._id, 'Accepted')} className="mr-2 p-2 bg-green-500 text-white rounded">Accept</button>
                    <button onClick={() => updateApplicationStatus(app._id, 'Declined')} className="p-2 bg-red-500 text-white rounded">Decline</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="text-3xl my-4">Sellers</h3>
      <table className="w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">First Name</th>
            <th className="border p-2">Last Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">Handle</th>
            <th className="border p-2">Artistic Field</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {sellers.map(seller => (
            <tr key={seller._id} className="border">
              <td className="border p-2">{seller.firstName}</td>
              <td className="border p-2">{seller.lastName}</td>
              <td className="border p-2">{seller.email}</td>
              <td className="border p-2">{seller.phone}</td>
              <td className="border p-2">{seller.handle}</td>
              <td className="border p-2">{seller.artisticField}</td>
              <td className="border p-2">
                <button onClick={() => deleteSellerPost(seller.postId)} className="p-2 bg-red-500 text-white rounded">Delete Post</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="text-3xl my-4">Buyers</h3>
      <table className="w-full border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
          </tr>
        </thead>
        <tbody>
          {buyers.map(buyer => (
            <tr key={buyer._id} className="border">
              <td className="border p-2">{buyer.firstName || "N/A"} {buyer.lastName || ""}</td>
              <td className="border p-2">{buyer.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Panel;