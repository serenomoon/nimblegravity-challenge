const baseURL =
  "https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net";

export const getCandidateByEmail = async (email) => {
  const response = await fetch(
    `${baseURL}/api/candidate/get-by-email?email=${email}`
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al obtener candidato");
  }

  return data;
};


export const getJobsList = async () => {
  const response = await fetch(`${baseURL}/api/jobs/get-list`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al obtener jobs");
  }

  return data;
};


export const applyToJob = async ({ uuid, jobId, candidateId, repoUrl }) => {
  const response = await fetch(
    `${baseURL}/api/candidate/apply-to-job`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        uuid,
        jobId,
        candidateId,
        repoUrl,
      }),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Error al enviar postulacion");
  }

  return data;
};