import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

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
        console.log('Error fetching inbox', err);
      }
    };
    if (user) fetchInbox();
  }, [user]);

  return (
    <div className="min-h-screen bg-[#faf8f5] text-stone-900 py-12 px-4 pb-24 md:pb-12">
      <div className="max-w-xl mx-auto">
        <div className="mb-6">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
            Messages
          </span>
          <h1 className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900">
            Inbox
          </h1>
        </div>

        {threads.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center shadow-sm">
            <p className="font-serif-display text-2xl font-semibold text-stone-900 mb-1">
              No messages yet
            </p>
            <p className="text-sm text-stone-500">
              Your conversations with artists and collectors will appear here.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-stone-200 bg-white shadow-sm divide-y divide-stone-100 overflow-hidden">
            {threads.map((msg, i) => {
              const otherUser = msg.sender._id === user._id ? msg.receiver : msg.sender;
              return (
                <div
                  key={i}
                  onClick={() => navigate(`/chat?sellerId=${otherUser._id}`)}
                  className="flex items-center justify-between p-4 hover:bg-[#faf8f5] cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <img
                      src={otherUser.profilePicture}
                      alt={otherUser.username}
                      className="w-11 h-11 rounded-full object-cover border border-stone-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="font-semibold text-stone-900 truncate">
                        {otherUser.username}
                      </h4>
                      <p className="text-stone-500 text-sm truncate">{msg.text}</p>
                    </div>
                  </div>
                  <span className="text-xs text-stone-400 shrink-0 ml-3">
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Inbox;
