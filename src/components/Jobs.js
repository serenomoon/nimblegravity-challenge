import { useEffect, useState } from "react";
import { getJobsList, applyToJob } from "../api/api";
import "./Jobs.css";

export const Jobs = ({ candidato }) => {
  const [jobs, setJobs] = useState([]);
  const [repos, setRepos] = useState({});
  const [submitting, setSubmitting] = useState({});
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getJobsList();
        setJobs(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setCargando(false);
      }
    };

    fetchData();
  }, []);
  
  const handleRepoChange = (jobId, value) => {
    setRepos((prev) => ({
      ...prev,
      [jobId]: value,
    }));
  };

  const handleSubmit = async (jobId) => {
    const repoUrl = repos[jobId];

    if (!repoUrl) return;

    try {
      setSubmitting((prev) => ({ ...prev, [jobId]: true }));


      console.log({
        uuid: candidato.uuid,
        jobId,
        candidateId: candidato.candidateId,
        repoUrl,
      });

      const response = await applyToJob({
        uuid: candidato.uuid,
        jobId,
        candidateId: candidato.candidateId,
        repoUrl,
      });

      if (response.ok) {
        setRepos((prev) => ({ ...prev, [jobId]: "" }));
      }
    } catch (err) {
      alert(err.message);
    } finally {
      setSubmitting((prev) => ({ ...prev, [jobId]: false }));
    }
  };

  if (cargando) return <p>Cargando...</p>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="jobs">
      {jobs.map((job) => (
        <div className="jobs-component" key={job.id}>
          <h2>{job.title}</h2>

          <input
            placeholder="Ingresa tu repo de Github"
            value={repos[job.id] || ""}
            onChange={(e) => handleRepoChange(job.id, e.target.value)}
          />

          <button
            onClick={() => handleSubmit(job.id)}
            disabled={!repos[job.id] || submitting[job.id]}
          >
            {submitting[job.id] ? "Enviando..." : "Submit"}
          </button>
        </div>
      ))}
    </div>
  );
};