import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Inbox = () => {
  const [threads, setThreads] = useState([]);
  const user = useSelector((state) => state.user.currentUser);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchInbox = async () => {
      try {
        const res = await axios.get(`http://localhost:9000/api/messages/${user._id}`);
        setThreads(res.data);
      } catch (err) {
        console.log("Error fetching inbox", err);
      }
    };
    if (user) fetchInbox();
  }, [user]);

  if (threads.length === 0) {
    return <div className="text-center mt-10 text-gray-500 text-xl">No message</div>;
  }

  return (
    <div className="max-w-lg mx-auto p-4">
      {threads.map((msg, i) => {
        const otherUser = msg.sender._id === user._id ? msg.receiver : msg.sender;
        return (
          <div
            key={i}
            onClick={() => navigate(`/chat?sellerId=${otherUser._id}`)}
            className="flex items-center justify-between p-3 border-b hover:bg-gray-100 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <img src={otherUser.profilePicture} alt="" className="w-10 h-10 rounded-full" />
              <div>
                <h4 className="font-semibold">{otherUser.username}</h4>
                <p className="text-gray-500 text-sm truncate w-40">{msg.text}</p>
              </div>
            </div>
            <span className="text-xs text-gray-400">{new Date(msg.createdAt).toLocaleTimeString()}</span>
          </div>
        );
      })}
    </div>
  );
};

export default Inbox;
