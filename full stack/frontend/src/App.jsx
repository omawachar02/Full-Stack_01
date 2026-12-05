import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [jokes, setJokes] = useState([]);
  const [error, setError] = useState(null);
  let statusCode;

  useEffect(() => {
    axios.get("/api/jokes")
      .then((res) => {
        setJokes(res.data);
      })
      .catch((error) => {
        setError(error);
        statusCode = 500;
        console.log('Error fetching:', error);
      })
  }, []);

  return (
    <>
      {
        error ? (
          <>
            <h2>{statusCode}</h2>
            <h1>Error fetched : {error.message}</h1>
          </>
        ) : (
          <>
            <h1>Hello, This is Full-Stack</h1>
            <h2>Jokes: {jokes.length}</h2>

            {
              <div className="container">
                {
                  jokes.map((joke) => (
                    <div className="card" key={joke.id}>
                      <h2>{joke.title}</h2>
                      <br />
                      <p>{joke.content}</p>
                    </div>
                  ))}
              </div>
            }
          </>
        )
      }
    </>
  )
}

export default App
