// // App.jsx
// import React from "react";
// import InterclasseOrganizer from "./components/interclasseOrganizer";

// export default function App() {
//   return (
//     <div>
//       <InterclasseOrganizer />
//     </div>
//   );
// }

import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

const initialTeams = [
  { name: 'Nono A', points: 0, penalties: 0 },
  { name: 'Nono B', points: 0, penalties: 0 },
  { name: 'Primeiro EM A', points: 0, penalties: 0 },
  { name: 'Primeiro EM B', points: 0, penalties: 0 },
  { name: 'Segundo EM A', points: 0, penalties: 0 },
  { name: 'Segundo EM B', points: 0, penalties: 0 },
  { name: 'Terceiro EM A', points: 0, penalties: 0 },
];

const WinnerButton = ({ teamName, onClick }) => (
  <button onClick={() => onClick(teamName)} className="btn btn-winner">
    Vencedor: {teamName}
  </button>
);

const App = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [password, setPassword] = useState('');
  const [teams, setTeams] = useState(initialTeams);
  const [games, setGames] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [newGame, setNewGame] = useState({ teams: ['', ''], time: '', type: '' });

  useEffect(() => {
    const storedTeams = localStorage.getItem('teams');
    const storedGames = localStorage.getItem('games');
    const storedDarkMode = localStorage.getItem('darkMode');
    if (storedTeams) setTeams(JSON.parse(storedTeams));
    if (storedGames) setGames(JSON.parse(storedGames));
    if (storedDarkMode) setDarkMode(JSON.parse(storedDarkMode));
  }, []);

  useEffect(() => {
    localStorage.setItem('teams', JSON.stringify(teams));
    localStorage.setItem('games', JSON.stringify(games));
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [teams, games, darkMode]);

  const handleLogin = () => {
    if (password === 'admin') {
      setIsAdmin(true);
    } else {
      alert('Senha incorreta!');
    }
    setPassword('');
  };

  const handleLogout = () => {
    setIsAdmin(false);
  };

  const addGame = () => {
    if (!newGame.teams[0] || !newGame.teams[1] || !newGame.time || !newGame.type) {
      alert('Preencha todos os campos do jogo!');
      return;
    }
    if (newGame.teams[0] === newGame.teams[1]) {
      alert('Os times devem ser diferentes!');
      return;
    }
    const id = games.length > 0 ? Math.max(...games.map(g => g.id)) + 1 : 1;
    setGames([...games, { id, teams: newGame.teams, time: newGame.time, type: newGame.type, winner: null }]);
    setNewGame({ teams: ['', ''], time: '', type: '' });
  };

  const removeGame = useCallback((id) => {
    setGames(games.filter(game => game.id !== id));
  }, [games]);

  const setWinner = useCallback((id, winner) => {
    setGames(prevGames => {
      return prevGames.map(game => {
        if (game.id === id) {
          // Se já tinha vencedor diferente, remover pontos do antigo
          if (game.winner && game.winner !== winner) {
            setTeams(prevTeams => prevTeams.map(team => {
              if (team.name === game.winner) {
                return { ...team, points: Math.max(0, team.points - 1000) };
              }
              return team;
            }));
          }
          // Se novo vencedor diferente do atual, adicionar pontos
          if (game.winner !== winner) {
            setTeams(prevTeams => prevTeams.map(team => {
              if (team.name === winner) {
                return { ...team, points: team.points + 1000 };
              }
              return team;
            }));
          }
          return { ...game, winner };
        }
        return game;
      });
    });
  }, []);

  const editTeam = useCallback((name, field, value) => {
    const intValue = parseInt(value, 10);
    if (isNaN(intValue) || intValue < 0) return;
    setTeams(prevTeams =>
      prevTeams.map(team => (team.name === name ? { ...team, [field]: intValue } : team))
    );
  }, []);

  // Ordena por (pontos - penalidades) decrescente
  const sortedTeams = [...teams].sort((a, b) => (b.points - b.penalties) - (a.points - a.penalties));

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const exportToCSV = (type) => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    if (type === 'ranking') {
      csvContent += 'Nome do Time,Pontuação Geral,Penalidades\n';
      sortedTeams.forEach(team => {
        csvContent += `${team.name},${team.points},${team.penalties}\n`;
      });
    } else if (type === 'games') {
      csvContent += 'Número do Jogo,Times,Horário,Tipo,Vencedor\n';
      games.forEach(game => {
        csvContent += `${game.id},"${game.teams.join(' vs ')}",${game.time},${game.type},${game.winner || 'Não definido'}\n`;
      });
    }
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${type}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <header className="header">
        <div className="container header-container">
          <h1>Interclasse da Escola</h1>
          <div className="header-actions">
            <button onClick={toggleDarkMode} className="btn btn-toggle">
              {darkMode ? 'Tema Claro' : 'Tema Escuro'}
            </button>
            {isAdmin ? (
              <button onClick={handleLogout} className="btn btn-logout">
                Logout Admin
              </button>
            ) : (
              <div className="login-form">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Senha Admin"
                  className="input"
                />
                <button onClick={handleLogin} className="btn btn-login">
                  Login Admin
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="container main">
        <section className="section">
          <h2>Tabela de Jogos</h2>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Nº do Jogo</th>
                  <th>Times</th>
                  <th>Horário</th>
                  <th>Tipo</th>
                  {isAdmin && <th>Ações</th>}
                </tr>
              </thead>
              <tbody>
                {games.map(game => (
                  <tr key={game.id}>
                    <td>{game.id}</td>
                    <td>{game.teams.join(' vs ')}</td>
                    <td>{game.time}</td>
                    <td>{game.type}</td>
                    {isAdmin && (
                      <td className="actions">
                        {!game.winner ? (
                          <>
                            <WinnerButton teamName={game.teams[0]} onClick={(team) => setWinner(game.id, team)} />
                            <WinnerButton teamName={game.teams[1]} onClick={(team) => setWinner(game.id, team)} />
                          </>
                        ) : (
                          <span>Vencedor: {game.winner}</span>
                        )}
                        <button onClick={() => removeGame(game.id)} className="btn btn-remove">
                          Remover
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {isAdmin && (
            <div className="form-container">
              <h3>Adicionar Novo Jogo</h3>
              <div className="form-grid">
                <select
                  value={newGame.teams[0]}
                  onChange={(e) => setNewGame({ ...newGame, teams: [e.target.value, newGame.teams[1]] })}
                  className="input"
                >
                  <option value="">Selecione Time 1</option>
                  {teams.map(team => (
                    <option key={team.name} value={team.name}>
                      {team.name}
                    </option>
                  ))}
                </select>
                <select
                  value={newGame.teams[1]}
                  onChange={(e) => setNewGame({ ...newGame, teams: [newGame.teams[0], e.target.value] })}
                  className="input"
                >
                  <option value="">Selecione Time 2</option>
                  {teams.map(team => (
                    <option key={team.name} value={team.name}>
                      {team.name}
                    </option>
                  ))}
                </select>
                <input
                  type="time"
                  value={newGame.time}
                  onChange={(e) => setNewGame({ ...newGame, time: e.target.value })}
                  className="input"
                />
                <input
                  type="text"
                  placeholder="Tipo"
                  value={newGame.type}
                  onChange={(e) => setNewGame({ ...newGame, type: e.target.value })}
                  className="input"
                />
              </div>
              <button onClick={addGame} className="btn btn-add">
                Adicionar
              </button>
            </div>
          )}
          <button onClick={() => exportToCSV('games')} className="btn btn-export">
            Exportar Jogos para CSV
          </button>
        </section>

        <section className="section">
          <h2>Tabela de Times (Ranking Geral)</h2>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Nome do Time</th>
                  <th>Pontuação Geral</th>
                  <th>Penalidades</th>
                  {isAdmin && <th>Ações</th>}
                </tr>
              </thead>
              <tbody>
                {sortedTeams.map(team => (
                  <tr key={team.name}>
                    <td>{team.name}</td>
                    <td>{team.points}</td>
                    <td>{team.penalties}</td>
                    {isAdmin && (
                      <td className="actions">
                        <input
                          type="number"
                          min="0"
                          placeholder="Pontos"
                          onBlur={(e) => editTeam(team.name, 'points', e.target.value)}
                          className="input input-small"
                        />
                        <input
                          type="number"
                          min="0"
                          placeholder="Penalidades"
                          onBlur={(e) => editTeam(team.name, 'penalties', e.target.value)}
                          className="input input-small"
                        />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button onClick={() => exportToCSV('ranking')} className="btn btn-export">
            Exportar Ranking para CSV
          </button>
        </section>
      </main>
    </div>
  );
};

export default App;