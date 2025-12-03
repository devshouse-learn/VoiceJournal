import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useJournal } from '../context/JournalContext';
import { useAuth } from '../context/AuthContext';
import { Send, Bot, User } from 'lucide-react';
import './AIChat.css';

const AIChat = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { entries } = useJournal();
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      text: t('welcomeMessage'),
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userMessage) => {
    const messageLower = userMessage.toLowerCase();
    
    // Respuestas contextuales basadas en el journal
    if (messageLower.includes('cómo me siento') || messageLower.includes('how do i feel') || 
        messageLower.includes('mis emociones') || messageLower.includes('my emotions')) {
      const recentEmotions = entries.slice(0, 5).map(e => e.emotion);
      const mostCommon = recentEmotions.length > 0 
        ? recentEmotions.sort((a,b) => 
            recentEmotions.filter(v => v===a).length - recentEmotions.filter(v => v===b).length
          ).pop()
        : 'neutral';
      
      return `Basándome en tus últimas entradas, veo que has estado sintiéndote mayormente ${t(mostCommon)}. ${
        mostCommon === 'happy' ? '¡Me alegra ver que estás bien! 😊' :
        mostCommon === 'sad' ? 'Recuerda que está bien sentirse así a veces. Estoy aquí para ti. 💙' :
        mostCommon === 'anxious' ? 'La ansiedad puede ser difícil. ¿Has probado con ejercicios de respiración? 🌸' :
        '¿Te gustaría hablar más sobre cómo te sientes?'
      }`;
    }

    if (messageLower.includes('cuántas entradas') || messageLower.includes('how many entries')) {
      return `Has creado ${entries.length} ${entries.length === 1 ? 'entrada' : 'entradas'} en tu diario. ${
        entries.length > 10 ? '¡Excelente consistencia! 🎉' : '¡Sigue así! Cada reflexión cuenta. ✨'
      }`;
    }

    if (messageLower.includes('temas') || messageLower.includes('topics') || messageLower.includes('sobre qué escribo')) {
      const topics = entries.map(e => e.topic);
      const topicCounts = topics.reduce((acc, topic) => {
        acc[topic] = (acc[topic] || 0) + 1;
        return acc;
      }, {});
      const mostCommonTopic = Object.keys(topicCounts).sort((a,b) => topicCounts[b] - topicCounts[a])[0];
      
      if (mostCommonTopic) {
        return `Parece que escribes mucho sobre ${t(mostCommonTopic)}. Esto muestra lo importante que es para ti. ¿Hay algo específico que quieras explorar sobre este tema?`;
      }
      return 'Aún no tienes suficientes entradas para analizar tus temas principales. ¡Sigue escribiendo!';
    }

    if (messageLower.includes('consejo') || messageLower.includes('advice') || messageLower.includes('ayuda')) {
      return `Aquí hay algunos consejos para aprovechar mejor tu diario:
      
📝 Escribe regularmente, aunque sean solo unos minutos al día
🎯 Sé honesto contigo mismo
💭 Reflexiona sobre tus emociones sin juzgarlas
🌟 Celebra tus pequeños logros
🔄 Revisa entradas anteriores para ver tu crecimiento

¿Hay algo específico en lo que te pueda ayudar?`;
    }

    if (messageLower.includes('gracias') || messageLower.includes('thank')) {
      return '¡De nada! Estoy aquí siempre que me necesites. Tu bienestar es importante. 💜';
    }

    if (messageLower.includes('hola') || messageLower.includes('hi') || messageLower.includes('hello')) {
      return `¡Hola ${user?.name}! 👋 ¿Cómo estás hoy? ¿En qué puedo ayudarte?`;
    }

    // Respuestas por defecto
    const defaultResponses = [
      'Esa es una reflexión interesante. ¿Podrías contarme más sobre eso?',
      'Entiendo. ¿Cómo te hace sentir esta situación?',
      'Gracias por compartir eso conmigo. Estoy aquí para escucharte.',
      'Es valioso que reflexiones sobre esto. ¿Qué piensas hacer al respecto?',
      'Me parece que esto es importante para ti. ¿Te gustaría explorar más este tema?',
      'Aprecio tu confianza. ¿Hay algo más que quieras compartir?'
    ];

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simular tiempo de respuesta de IA
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));

    const aiResponse = {
      id: Date.now() + 1,
      type: 'ai',
      text: generateAIResponse(input),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, aiResponse]);
    setIsTyping(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="ai-chat">
      <div className="chat-header">
        <div className="chat-header-content">
          <Bot size={24} />
          <div>
            <h3>Asistente de IA</h3>
            <p>Habla conmigo con confianza</p>
          </div>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map(message => (
          <div key={message.id} className={`message ${message.type}`}>
            <div className="message-avatar">
              {message.type === 'ai' ? <Bot size={20} /> : <User size={20} />}
            </div>
            <div className="message-content">
              <p>{message.text}</p>
              <span className="message-time">
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="message ai">
            <div className="message-avatar">
              <Bot size={20} />
            </div>
            <div className="message-content">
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

      <div className="chat-input">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={t('chatPlaceholder')}
          rows="1"
        />
        <button 
          onClick={handleSend} 
          disabled={!input.trim() || isTyping}
          className="send-button"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
};

export default AIChat;
