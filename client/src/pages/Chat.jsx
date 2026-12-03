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
    <div className="min-h-[calc(100vh-4.5rem)] bg-[#faf8f5] text-stone-900 py-10 px-4 pb-24 md:pb-10">
      <div className="max-w-xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-800">
              Direct Messages
            </span>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900">
              Inbox
            </h2>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="h-10 w-10 rounded-full border border-stone-200 bg-white flex items-center justify-center text-2xl text-stone-600 hover:text-stone-900 hover:border-stone-400 transition-colors cursor-pointer"
            title="Close"
          >
            ×
          </button>
        </div>

        {conversations.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center shadow-sm">
            <p className="font-serif-display text-2xl font-semibold text-stone-900 mb-1">
              No messages yet
            </p>
            <p className="text-sm text-stone-500">
              Start a conversation from any artwork page.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {conversations.map((conv, i) => (
              <div
                key={i}
                onClick={() => setReceiver(conv.user._id)}
                className="flex items-center gap-4 p-4 bg-white border border-stone-200/90 hover:border-amber-800/40 hover:shadow-md cursor-pointer rounded-2xl shadow-sm transition-all"
              >
                <img
                  src={conv.user.profilePicture}
                  alt="Profile"
                  className="w-11 h-11 rounded-full object-cover border border-stone-200"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-stone-900 flex items-center justify-between">
                    <span className="truncate">{conv.user.username}</span>
                    {conv.lastMessage?.receiver === user._id && !conv.lastMessage?.isRead && (
                      <span className="w-2.5 h-2.5 bg-amber-700 rounded-full ml-2 shrink-0"></span>
                    )}
                  </p>
                  <p className="text-sm text-stone-500 truncate">
                    {conv.lastMessage?.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderChatView = () => (
    <div className="min-h-[calc(100vh-4.5rem)] bg-[#faf8f5] text-stone-900 py-6 px-4 pb-24 md:pb-6">
      <div className="max-w-2xl mx-auto h-[80vh] flex flex-col rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4 bg-white">
          <button
            onClick={() => setReceiver(null)}
            className="text-stone-600 hover:text-stone-900 text-xl p-2 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
            title="Back to inbox"
          >
            <FiArrowLeft />
          </button>
          <div className="flex items-center gap-2.5">
            {chatUser && (
              <>
                <img
                  src={chatUser.profilePicture}
                  alt="Profile"
                  className="w-9 h-9 rounded-full object-cover border border-stone-200"
                />
                <span className="font-serif-display text-xl font-semibold text-stone-900">
                  {chatUser.username}
                </span>
              </>
            )}
          </div>
          <div className="w-9" />
        </div>

        <div className="flex-1 overflow-y-auto p-5 bg-[#faf8f5]/50 space-y-2">
          {messages.length === 0 ? (
            <div className="text-center text-stone-400 mt-16 text-sm">
              Start a conversation
            </div>
          ) : (
            messages.map((msg) => {
              const isLastSentByUser =
                msg.sender === user._id &&
                [...messages].reverse().find((m) => m.sender === user._id)?._id === msg._id;

              return (
                <div
                  key={msg._id}
                  className={`flex flex-col ${msg.sender === user._id ? "items-end" : "items-start"}`}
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
                    className={`inline-block px-4 py-2.5 rounded-2xl max-w-xs sm:max-w-sm text-sm leading-relaxed ${
                      msg.sender === user._id
                        ? "bg-stone-900 text-stone-50 rounded-br-sm"
                        : "bg-white border border-stone-200 text-stone-900 rounded-bl-sm shadow-xs"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {isLastSentByUser && (
                    <span className="text-[11px] text-stone-400 mt-1 pr-1">
                      {msg.isRead ? "seen" : "sent"}
                    </span>
                  )}
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="flex items-center gap-2.5 p-4 border-t border-stone-200 bg-white">
          <input
            placeholder="Write a message..."
            className="flex-1 rounded-full border border-stone-300 bg-[#faf8f5] px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-amber-800 focus:bg-white focus:outline-none transition-colors"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
          />
          <button
            onClick={sendMessage}
            className="bg-stone-900 hover:bg-amber-900 text-stone-50 px-5 py-2.5 rounded-full text-sm font-medium transition-colors disabled:opacity-60 cursor-pointer"
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Sending</span>
              </div>
            ) : (
              "Send"
            )}
          </button>
        </div>
      </div>
    </div>
  );

  return <div>{receiver ? renderChatView() : renderInbox()}</div>;
};

export default Chat;
