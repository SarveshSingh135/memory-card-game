import React, { useState } from "react";

function App() {

  //1-12 cards  slot ke liye
  const [cards, setCards] = useState([...Array(12)].map((_, i) => i + 1));
  const [showCards, setShowCards] = useState(false);
  const [target, setTarget] = useState(null);
  const [level, setLevel] = useState(0);
  const [message, setMessage] = useState("");
  const[showTarget, setshowTarget] = useState(false);

    const suits = ["♠", "♥", "♦", "♣"];

    const shuffleCards =(array) => {
      const newArray = [...array];

      for (let i = newArray.length - 1;i> 0; i--){
        const j = Math.floor(Math.random() *(i + 1));
        [newArray[i], newArray[j]]= [newArray[j], newArray[i]];
      }
      return newArray;
    };

  const startGame = () => {
    setShowCards(true);
    setMessage("");
    setshowTarget(false);

    const shuffled = shuffleCards(cards);
    setCards(shuffled);

    //random choose karna hai
    const randomIndex = Math.floor(Math.random() * shuffled.length);
    const randomCard = shuffled[randomIndex];
    setTarget(randomCard);

    //3 sec.baad hide hojayega apne aap
    setTimeout(() => {
      setShowCards(false);
      setshowTarget(true);

    }, 3000);
  };

  const checkCard = (num) => {
    if (!showTarget) return;

    if (num === target) {
      setLevel(level + 1); 
      setMessage("Correct 🎉 Level Up");
    } else {
      setLevel(level > 0 ? level-1 : 0);//agr  card correct nhi hua to  Level 1 km hoga
      setMessage("Wrong ❌ Level Down");
    }

    setshowTarget(false);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Memory Game</h1>
      <h2>Level: {level}</h2>

      <button onClick={startGame} 
      style={{ padding: "10px 20px", marginBottom:"20px" }}>
        Start
      </button>

      {/* Target Zoom hoga */}
      {showTarget && target !== null && (
        <div style={{
          margin: "20px auto",
          height:"120px",
          width:"80px",
          backgroundColor:"white",
          borderRadius: "10px",
          border: "2px solid black",
          display: "flex",
          flexDirection: "column",
          padding:"5px",
          boxShadow:"3px 3px 8px rgba(0,0,0,0.4)"
        }}>
          <div style={{fontWeight: "bold"}}>
          {target}
        </div>
        <div style={{ fontSize: "28px",textAlign:"right"}}>
          {suits[target % 4]}
        </div>
        <div style={{ fontWeight:"bold", textAlign: "right"}}>
          {target}
          </div>
        </div>
      )}

{/* Cards Grid */}
<div style={{ 
  marginTop: "20px",
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "10px"
}}>
  {cards.map((num) => (
          <div
            key={num}
            onClick={() => checkCard(num)}
            style={{
              height: "110px",
              width: "70px",
              backgroundColor:showCards ? "white" : "#1e1e1e",
              borderRadius: "10px",
              border: "2px solid black",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "5px",
              cursor: "pointer",
              boxShadow: "2px 2px 5px rgba(0,0,0,0.3)",
              color: showCards ? (num % 2 === 0 ? "red" : "black") :"white"
            }}
          >
            {showCards ? (
              <>
              <div style={{fontWeight: "bold"}}>{num}</div>
              <div style={{ fontSize: "24px", textAlign:"center"}}>
                {suits[num % 4]}
              </div>
              <div style={{fontWeight: "bold", textAlign:"right"}}>
                {num}
              </div>
              </>
            ) : (
              <div 
                style={{
                  flex:1,
                  backgroundColor: "#333",
                  borderRadius:"6px"
                }}>
              </div>
              )}
          </div>
        ))}
        </div>
      <h3 style={{ marginTop: "20px" }}>{message}</h3>
    </div>
  );
}
export default App;
