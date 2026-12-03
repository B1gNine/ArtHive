import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

const ChatButton = () => {
  const [position, setPosition] = useState({ bottom: 76, right: 28 });
  const unreadCount = useSelector((state) => state.chat.unreadCount);
  const navigate = useNavigate();

  return (
    <div
      style={{ position: 'fixed', bottom: position.bottom, right: position.right, zIndex: 999 }}
      className="cursor-pointer p-3.5 bg-stone-900 hover:bg-amber-900 text-stone-50 rounded-full shadow-lg border border-stone-700/40 transition-colors"
      onClick={() => navigate('/chat')}
      draggable
      onDragEnd={(e) => {
        setPosition({
          bottom: window.innerHeight - e.clientY - 30,
          right: window.innerWidth - e.clientX - 30,
        });
      }}
      title="Open Messages"
    >
      <MessageCircle size={24} />

      {unreadCount > 0 && (
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-600 rounded-full border-2 border-[#faf8f5]" />
      )}
    </div>
  );
};

export default ChatButton;
