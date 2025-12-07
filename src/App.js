import React, { useState, useEffect } from 'react';
import { database } from './firebase';
import { ref, push, set, onValue } from 'firebase/database';

function App() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  // Cargar mensajes
  useEffect(() => {
    if (database) {
      const messagesRef = ref(database, 'messages');
      
      const unsubscribe = onValue(messagesRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const messagesArray = Object.values(data)
            .sort((a, b) => b.timestamp - a.timestamp);
          setMessages(messagesArray);
        } else {
          setMessages([]);
        }
      });

      return () => unsubscribe();
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!text.trim()) {
      setMessage('Escribe algo');
      return;
    }

    setLoading(true);
    setMessage('');

    try {
      const messagesRef = ref(database, 'messages');
      const newMessageRef = push(messagesRef);
      
      const messageData = {
        id: newMessageRef.key,
        text: text.trim(),
        timestamp: Date.now(),
        date: new Date().toISOString()
      };
      
      await set(newMessageRef, messageData);
      
      setText('');
      setMessage('Guardado correctamente');
      
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error al guardar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Proyecto I - Firebase</h1>
      
      <div>
        <h2>Agregar Texto</h2>
        <form onSubmit={handleSubmit}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escribe aquí..."
            rows="4"
            style={{ width: '100%' }}
            disabled={loading}
          />
          <br />
          
          {message && <p>{message}</p>}
          
          <button 
            type="submit" 
            disabled={loading || !text.trim()}
          >
            {loading ? 'Guardando...' : 'Guardar'}
          </button>
        </form>
      </div>

      <div>
        <h2>Textos ({messages.length})</h2>
        
        {messages.length === 0 ? (
          <p>No hay textos.</p>
        ) : (
          <ul>
            {messages.map((msg) => (
              <li key={msg.id}>
                <p>{msg.text}</p>
                <small>{new Date(msg.timestamp).toLocaleString()}</small>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;