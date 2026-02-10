import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
const API_BASE_URL = process.env.REACT_APP_API_URL;

function GamesPage() {
  const navigate = useNavigate();
  const [publicGames, setPublicGames] = useState([]);
  const [joinCode, setJoinCode] = useState('');

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/api/games`);

        setPublicGames(res.data);
      } catch (err) {
        console.error('Error fetching games', err);
      }
    };

    fetchGames();
  }, []);

  const handleJoinCode = async () => {
    try {
      const res = await axios.post(`${API_BASE_URL}
/api/games/join`, {
        joinCode,
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      navigate(`/games/${res.data.game._id}`);
    } catch (err) {
      alert(err.response?.data?.msg || 'Failed to join game');
    }
  };

  return (
    <div style={{ padding: '40px' }}>
      <h1>🕹️ Game Lobby</h1>

      {/* Create Game */}
      <button onClick={() => navigate('/games/create')} style={{ marginBottom: '20px' }}>
        ➕ Create Game
      </button>

      {/* Join Private Game */}
      <div>
        <h2>🔐 Join Private Game</h2>
        <input
          type="text"
          value={joinCode}
          onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
          placeholder="Enter Join Code"
        />
        <button onClick={handleJoinCode}>Join</button>
      </div>

      {/* Public Games List */}
      <div style={{ marginTop: '40px' }}>
        <h2>🌐 Public Games</h2>
        {publicGames.length === 0 ? (
          <p>No public games available.</p>
        ) : (
          publicGames.map((game) => (
            <div key={game._id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
              <p><strong>{game.gameName}</strong> by {game.createdByName}</p>
              <button onClick={() => navigate(`/games/${game._id}`)}>Join</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default GamesPage;
