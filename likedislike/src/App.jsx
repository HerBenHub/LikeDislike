import { useState, useEffect } from "react";
import Felhasznalok from "./components/Felhasznalok";
import axios from "axios";
import "./index.css";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const backendUrl = "https://randomuser.me/api/?results=10";
  
  const getInitialCounts = (key) => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : {};
  };
  
  const [likeCounts, setLikeCounts] = useState(() => getInitialCounts('likeCounts'));
  const [dislikeCounts, setDislikeCounts] = useState(() => getInitialCounts('dislikeCounts'));

  useEffect(() => {  
    const felhasznalokToltes = async () => {
      try {
        let results = await axios.get(backendUrl);
        setUsers(results.data.results);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
 
    felhasznalokToltes();
  }, []);

  const handleLike = (userEmail) => {
    const newLikeCounts = { ...likeCounts };
    newLikeCounts[userEmail] = (newLikeCounts[userEmail] || 0) + 1;
    setLikeCounts(newLikeCounts);
    localStorage.setItem('likeCounts', JSON.stringify(newLikeCounts));
  };

  const handleDislike = (userEmail) => {
    const newDislikeCounts = { ...dislikeCounts };
    newDislikeCounts[userEmail] = (newDislikeCounts[userEmail] || 0) + 1;
    setDislikeCounts(newDislikeCounts);
    localStorage.setItem('dislikeCounts', JSON.stringify(newDislikeCounts));
  };
 

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="title">Felhasználók listája</h1>
      </header>

      <main className="users-grid">
        {users.map((user, index) => (
          <Felhasznalok
            key={index}
            name={user.name}
            email={user.email}
            picture={user.picture}
            likeCount={likeCounts[user.email] || 0}
            dislikeCount={dislikeCounts[user.email] || 0}
            onLike={() => handleLike(user.email)}
            onDislike={() => handleDislike(user.email)}
          />
        ))}
        
      </main>
    </div>
  );
}

export default App;