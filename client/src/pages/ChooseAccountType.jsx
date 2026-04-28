import { useNavigate } from "react-router-dom";

const ChooseAccountType = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Join as a Buyer or Seller</h1>
      <div className="flex flex-col space-y-4 w-full max-w-sm">
        <button
          onClick={() => navigate('/sign-up')}
          className="w-full p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Sign up as Buyer
        </button>
        <button
          onClick={() => navigate('/seller')}
          className="w-full p-4 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
        >
          Apply as Seller
        </button>
      </div>
    </div>
  );
};

export default ChooseAccountType;
