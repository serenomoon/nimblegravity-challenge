import { Jobs } from "./components/Jobs";
import { useEffect, useState } from "react";
import { getCandidateByEmail } from "./api/api";
import "./App.css";

function App() {
  const [candidato, setCandidato] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getCandidateByEmail(
          "saulofernandezibar@gmail.com"
        );
        setCandidato(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="App">
      <h1>Nimble Challenge</h1>

      {loading && <div>Cargando candidato...</div>}

      {!loading && error && <div>{error}</div>}

      {!loading && !error && candidato && (
        <>
          <Jobs candidato={candidato} />
          <div>
            Made by {candidato.firstName} {candidato.lastName}
          </div>
        </>
      )}
    </div>
  );
}

export default App;