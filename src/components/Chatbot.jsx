import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './Chatbot.css';

const PRESETS = [
  { text: '📦 View Welding Machines', match: 'product' },
  { text: '📞 Sales Contact', match: 'contact' },
  { text: '📍 Store Location', match: 'location' },
  { text: '🚚 Shipping & Delivery', match: 'delivery' },
  { text: '🛡️ Brand Partners', match: 'brands' }
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! Welcome to Ess Square Enterprises. I'm your SaiWeld AI assistant. How can I help you today?",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  // Handle open event from Hero button
  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };
    window.addEventListener('open-chatbot', handleOpen);
    return () => window.removeEventListener('open-chatbot', handleOpen);
  }, []);

  // Scroll to bottom
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSend = (text) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Trigger typing simulation
    setIsTyping(true);

    setTimeout(() => {
      const responseText = getResponse(text);
      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: responseText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 850);
  };

  const getResponse = (input) => {
    const clean = input.toLowerCase();

    if (clean.includes('product') || clean.includes('machine') || clean.includes('arc') || clean.includes('mig') || clean.includes('tig') || clean.includes('welding') || clean.includes('power')) {
      return "We offer high-performance welding machines & accessories:\n\n• **SAIWELD ARC 400G IGBT** (Heavy Duty)\n• **SAI WELD MIG 400 IJ** (Precision MIG)\n• **ARC 630 I IGBT TYPE** (High Capacity)\n• **SAI WELD ARC 200** (Compact/Portable)\n• **MIG Torches & Spares** (Liners, Tips, Diffusers)\n\nFeel free to explore our range on the [Products Page](/products)!";
    }

    if (clean.includes('contact') || clean.includes('phone') || clean.includes('number') || clean.includes('whatsapp') || clean.includes('call') || clean.includes('email') || clean.includes('reach')) {
      return "You can reach **Ess Square Enterprises** directly via:\n\n• 📞 **Phone / WhatsApp**: +91 94470 53315\n• ✉️ **Email**: esssquare@esssquare.com\n\nOur sales desk is open Monday to Saturday, 9:30 AM – 6:00 PM.";
    }

    if (clean.includes('location') || clean.includes('where') || clean.includes('shop') || clean.includes('place') || clean.includes('ernakulam') || clean.includes('kochi') || clean.includes('address')) {
      return "We are based in **Ernakulam (Kochi), Kerala, India**.\n\nFrom here, we deliver and service welding equipments all across Kerala. You can view our map on our [Contact Page](/contact) or call us to get driving directions.";
    }

    if (clean.includes('delivery') || clean.includes('ship') || clean.includes('send') || clean.includes('district') || clean.includes('kerala')) {
      return "Yes, we provide **Pan-Kerala Delivery**! We deliver to all 14 districts (Trivandrum, Kollam, Ernakulam, Kozhikode, Kannur, etc.) via trusted logistics partners to ensure safe transit of heavy welding gear.";
    }

    if (clean.includes('brand') || clean.includes('partner') || clean.includes('ador') || clean.includes('endura') || clean.includes('unbrako') || clean.includes('koreweld') || clean.includes('schifler')) {
      return "We are authorized dealers for leading industrial brands:\n\n• **SaiWeld** (Welding Machines)\n• **Ador** & **Koreweld** (Electrodes & Wires)\n• **Endura** (Hi-Tech Industrial V-Belts)\n• **Schifler** (Magnetic Drill Machines & Bits)\n• **Unbrako** (High Tensile Bolts)";
    }

    if (clean.includes('price') || clean.includes('cost') || clean.includes('quote') || clean.includes('buy') || clean.includes('order') || clean.includes('how much')) {
      return "For bulk discounts, formal quotes, or direct orders, please call our executive at **+91 94470 53315** or write to us on our [Contact Page](/contact) with your product details. We guarantee competitive pricing!";
    }

    if (clean.includes('belt') || clean.includes('v-belt')) {
      return "We supply premium **Endura Hi-Tech Industrial V-Belts** suitable for all major machinery. Let us know the specification or dimensions you need, or get in touch for size compatibility!";
    }

    if (clean.includes('hello') || clean.includes('hi') || clean.includes('hey') || clean.includes('greetings')) {
      return "Hello! Hope you're having a great day. How can Ess Square Enterprises help you today? Ask me about our welding machines, location, or direct sales contact numbers.";
    }

    return "Thank you for reaching out! I want to make sure you get the best assistance. For detailed enquiries, stock checks, or pricing details, please call us at **+91 94470 53315** or leave an enquiry on our [Contact Page](/contact). You can also click the quick buttons below to find answers.";
  };

  // Helper to parse markdown links like [Products Page](/products) into React Router Links
  const renderMessageText = (text) => {
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    const parts = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(text)) !== null) {
      // Add plain text before link
      if (match.index > lastIndex) {
        parts.push(text.substring(lastIndex, match.index));
      }

      const label = match[1];
      const url = match[2];

      if (url.startsWith('/')) {
        parts.push(
          <Link key={match.index} to={url} onClick={() => setIsOpen(false)} className="chat-inline-link">
            {label}
          </Link>
        );
      } else {
        parts.push(
          <a key={match.index} href={url} target="_blank" rel="noopener noreferrer" className="chat-inline-link">
            {label}
          </a>
        );
      }

      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    // Split text by newlines and render
    const fullContent = parts.length > 0 ? parts : [text];
    return fullContent.map((element, idx) => {
      if (typeof element === 'string') {
        return element.split('\n').map((line, lineIdx) => (
          <span key={`${idx}-${lineIdx}`}>
            {line}
            {lineIdx < element.split('\n').length - 1 && <br />}
          </span>
        ));
      }
      return element;
    });
  };

  return (
    <div className="chatbot-wrapper">
      {/* Floating Trigger Button */}
      <button 
        className={`chatbot-trigger ${isOpen ? 'active' : ''}`} 
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open Chatbot"
        id="chatbot-trigger-btn"
      >
        {isOpen ? (
          <svg className="trigger-icon" viewBox="0 0 24 24" width="24" height="24">
            <path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
          </svg>
        ) : (
          <svg className="trigger-icon" viewBox="0 0 24 24" width="24" height="24">
            <path fill="currentColor" d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z"/>
          </svg>
        )}
      </button>

      {/* Chat Window */}
      <div className={`chatbot-window ${isOpen ? 'open' : ''}`} id="chatbot-window">
        {/* Header */}
        <div className="chatbot-header">
          <div className="bot-info">
            <div className="bot-avatar">⚡</div>
            <div>
              <h3>SaiWeld Assistant</h3>
              <div className="bot-status">
                <span className="status-dot"></span>
                Active Support
              </div>
            </div>
          </div>
          <button className="chat-close" onClick={() => setIsOpen(false)} aria-label="Close Chat">
            ✕
          </button>
        </div>

        {/* Message Panel */}
        <div className="chatbot-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`chat-message ${msg.sender}`}>
              <div className="message-bubble">
                <div className="message-text">{renderMessageText(msg.text)}</div>
                <span className="message-time">{msg.time}</span>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="chat-message bot">
              <div className="message-bubble typing-bubble">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts */}
        <div className="chatbot-presets">
          {PRESETS.map((preset, idx) => (
            <button 
              key={idx} 
              className="preset-chip" 
              onClick={() => handleSend(preset.match)}
            >
              {preset.text}
            </button>
          ))}
        </div>

        {/* Input Form */}
        <form 
          className="chatbot-input" 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputText);
          }}
        >
          <input
            type="text"
            placeholder="Type your message here..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            id="chatbot-input-field"
          />
          <button type="submit" className="chat-send-btn" disabled={!inputText.trim()} id="chatbot-send-btn">
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path fill="currentColor" d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
