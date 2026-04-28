import { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { setUnreadCount } from "../redux/chatSlice";
import "react-toastify/dist/ReactToastify.css";
import { FiArrowLeft } from "react-icons/fi";
import axios from "axios";
import { io } from "socket.io-client";

const socket = io("http://localhost:9000");

const Chat = () => {
  const user = useSelector((state) => state.user.currentUser);
  const location = useLocation();
  const navigate = useNavigate();
  const sellerId = new URLSearchParams(location.search).get("sellerId");

  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [receiver, setReceiver] = useState(sellerId || null);
  const [chatUser, setChatUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const dispatch = useDispatch();

  useEffect(() => {
    if (user?._id) {
      socket.emit("join", user._id);
    }
  }, [user]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const res = await axios.get(`http://localhost:9000/api/messages/inbox/${user._id}`);
        setConversations(res.data);

        const unreadConversations = res.data.filter(
          (conv) => conv.lastMessage?.receiver === user._id && !conv.lastMessage?.isRead
        );

        dispatch(setUnreadCount(unreadConversations.length));

        if (unreadConversations.length > 0) {
          unreadConversations.forEach((conv) => {
            toast.info(
              <div className="flex flex-col">
                <span>You have a new message from {conv.user.username}</span>
                <button
                  onClick={() => {
                    navigate(`/chat?sellerId=${conv.user._id}`);
                    toast.dismiss();
                  }}
                  className="mt-2 bg-blue-500 hover:bg-blue-600 text-white text-sm px-3 py-1 rounded"
                >
                  View Message
                </button>
              </div>,
              { autoClose: false }
            );
          });
        }
      } catch (err) {
        toast.error("Failed to load inbox.");
      }
    };

    if (user && user._id) {
      fetchConversations();
    }
  }, [user]);

  useEffect(() => {
    const fetchMessages = async () => {
      if (!user || !receiver || receiver === "inbox") return;

      try {
        const res = await axios.get(`http://localhost:9000/api/messages/${user._id}/${receiver}`);
        setMessages(res.data);

        let otherUserId = receiver;
        if (res.data.length > 0) {
          const msg = res.data[0];
          otherUserId = msg.sender === user._id ? msg.receiver : msg.sender;
        }

        const userInfo = await axios.get(`http://localhost:9000/api/${otherUserId}`);
        setChatUser(userInfo.data);

        const unread = res.data.filter(
          (msg) => msg.receiver === user._id && !msg.isRead
        );

        if (unread.length > 0) {
          await axios.put("http://localhost:9000/api/messages/markAsRead", {
            sender: receiver,
            receiver: user._id,
          });

          setMessages((prev) =>
            prev.map((msg) =>
              msg.sender === receiver && msg.receiver === user._id
                ? { ...msg, isRead: true }
                : msg
            )
          );

          dispatch(setUnreadCount(0));

          socket.emit("messageSeen", {
            senderId: receiver,
            receiverId: user._id,
          });
        }
      } catch (err) {
        try {
          const userInfo = await axios.get(`http://localhost:9000/api/users/${receiver}`);
          setChatUser(userInfo.data);
          setMessages([]);
        } catch {
          toast.error("Failed to fetch messages or user info.");
        }
      }
    };

    fetchMessages();
  }, [receiver, user]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    socket.on("receiveMessage", (data) => {
      if (data.receiverId === user._id) {
        setMessages((prev) => [
          ...prev,
          {
            sender: data.senderId,
            receiver: data.receiverId,
            text: data.text,
            isRead: false,
            _id: Date.now(),
          },
        ]);

        if (data.senderId === receiver) {
          socket.emit("messageSeen", {
            senderId: data.senderId,
            receiverId: data.receiverId,
          });
        }
      }
    });

    socket.on("markAsSeen", ({ senderId, receiverId }) => {
      if (senderId === user._id) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.receiver === receiverId ? { ...msg, isRead: true } : msg
          )
        );
      }
    });

    return () => {
      socket.off("receiveMessage");
      socket.off("markAsSeen");
    };
  }, [receiver, user]);

  const sendMessage = async () => {
    if (!newMessage.trim()) return toast.warning("Message can't be empty");
    setLoading(true)
    try {
      const res = await axios.post("http://localhost:9000/api/messages", {
        sender: user._id,
        receiver,
        text: newMessage,
      });

      setMessages((prev) => [...prev, res.data]);
      setNewMessage("");

      socket.emit("sendMessage", {
        senderId: user._id,
        receiverId: receiver,
        text: newMessage,
      });

    } catch (err) {
      toast.error("Failed to send message.");
    }
    setLoading(false)
  };

  const deleteMessage = (id) => {
    toast.info(
      <div className="flex items-center justify-between">
        <span>Delete message?</span>
        <button
          onClick={async () => {
            try {
              await axios.delete(`http://localhost:9000/api/messages/${id}`, {
                withCredentials: true,
              });
              setMessages((prev) => prev.filter((m) => m._id !== id));
              toast.dismiss();
              toast.success("Message deleted");
            } catch {
              toast.error("Failed to delete message.");
            }
          }}
          className="ml-4 bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>,
      { autoClose: false }
    );
  };

  const renderInbox = () => (
    <div className="max-w-md mx-auto mt-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Inbox</h2>
        <button
          onClick={() => navigate(-1)}
          className="text-3xl text-gray-600 hover:text-blue-500"
        >
          ×
        </button>
      </div>

      {conversations.length === 0 ? (
        <p className="text-center text-gray-400">No message</p>
      ) : (
        conversations.map((conv, i) => (
          <div
            key={i}
            onClick={() => setReceiver(conv.user._id)}
            className="flex items-center gap-4 p-4 bg-white border-b hover:bg-gray-100 cursor-pointer rounded-lg shadow-sm mb-2"
          >
            <img
              src={conv.user.profilePicture}
              alt="Profile"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <p className="font-semibold flex items-center justify-between">
                {conv.user.username}
                {conv.lastMessage?.receiver === user._id && !conv.lastMessage?.isRead && (
                  <span className="w-2 h-2 bg-blue-500 rounded-full ml-2"></span>
                )}
              </p>
              <p className="text-sm text-gray-500 truncate w-60">
                {conv.lastMessage?.text}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );

  const renderChatView = () => (
    <div className="max-w-xl mx-auto h-[80vh] flex flex-col">
      <div className="flex items-center justify-center gap-2 border-b py-4">
        {chatUser && (
          <>
            <img src={chatUser.profilePicture} alt="Profile" className="w-8 h-8 rounded-full" />
            <span className="text-lg font-semibold">{chatUser.username}</span>
          </>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {messages.length === 0 ? (
          <div className="text-center text-gray-400 mt-10">Start a conversation</div>
        ) : (
          messages.map((msg) => {
            const isLastSentByUser =
              msg.sender === user._id &&
              [...messages].reverse().find((m) => m.sender === user._id)?._id === msg._id;

            return (
              <div
                key={msg._id}
                className={`mb-2 flex flex-col ${msg.sender === user._id ? "items-end" : "items-start"}`}
                onContextMenu={(e) => {
                  e.preventDefault();
                  deleteMessage(msg._id);
                }}
                onTouchStart={(e) => {
                  const timeout = setTimeout(() => deleteMessage(msg._id), 800);
                  e.target.addEventListener("touchend", () => clearTimeout(timeout), {
                    once: true,
                  });
                }}
              >
                <div
                  className={`inline-block px-4 py-2 rounded-2xl max-w-xs ${
                    msg.sender === user._id ? "bg-blue-500 text-white" : "bg-gray-200 text-black"
                  }`}
                >
                  {msg.text}
                </div>

                {isLastSentByUser && (
                  <span className="text-xs text-gray-400 mt-1 pr-2">
                    {msg.isRead ? "seen" : "sent"}
                  </span>
                )}
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="flex items-center gap-2 p-4">
        <button
          onClick={() => setReceiver(null)}
          className="text-blue-600 text-2xl p-2 rounded hover:bg-gray-100 transition"
          title="Back to inbox"
        >
          <FiArrowLeft />
        </button>
        <input
          placeholder="Message"
          className="flex-1 border rounded-xl p-2"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl"
          disabled={loading}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Sending
            </div>
          ) : (
            "Send"
          )}
        </button>
      </div>
    </div>
  );

  return <div>{receiver ? renderChatView() : renderInbox()}</div>;
};

export default Chat;
