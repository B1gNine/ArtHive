import { useState } from 'react';
import { useSelector } from "react-redux";
import { useNavigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

const ChatButton = () => {
  const [position, setPosition] = useState({ bottom: 70, right: 30 });
  const unreadCount = useSelector((state) => state.chat.unreadCount);
  const navigate = useNavigate();

  return (
    <div
      style={{ position: 'fixed', bottom: position.bottom, right: position.right, zIndex: 999 }}
      className="cursor-pointer p-3 bg-blue-600 rounded-full shadow-lg relative"
      onClick={() => navigate("/chat")}
      draggable
      onDragEnd={(e) => {
        setPosition({
          bottom: window.innerHeight - e.clientY - 30,
          right: window.innerWidth - e.clientX - 30
        });
      }}
    >
      <MessageCircle color="white" size={28} />
      
      {unreadCount > 0 && (
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"></div>
      )}
    </div>
  );
};

export default ChatButton;
