// src/App.jsx

import React, { useMemo, useState } from "react";
import { patients } from "./data/patients";
import { conditionToOrgansMap } from "./data/mappings";
import PatientPanel from "./components/PatientPanel";
import BodyMap from "./components/BodyMap";

function getOrgansForPatient(patient) {
  const organsSet = new Set();

  patient.conditions.forEach((condition) => {
    const mapped = conditionToOrgansMap[condition] || [];
    mapped.forEach((orgId) => organsSet.add(orgId));
  });

  return Array.from(organsSet);
}

const App = () => {
  const [selectedPatientId, setSelectedPatientId] = useState(patients[0].id);

  const selectedPatient = useMemo(
    () => patients.find((p) => p.id === selectedPatientId),
    [selectedPatientId]
  );

  const highlightedOrgans = useMemo(
    () => getOrgansForPatient(selectedPatient),
    [selectedPatient]
  );

  return (
    <div className="app">
      <header className="header">
        <h1>Patient Condition → Organ Mapping</h1>
        <p className="subtitle">
          Select a patient to visualize which organs are affected on a single 3D
          body image.
        </p>
      </header>

      <main className="layout">
        <PatientPanel
          patients={patients}
          selectedPatient={selectedPatient}
          onChangePatient={setSelectedPatientId}
        />

        <BodyMap highlightedOrgans={highlightedOrgans} />
      </main>
    </div>
  );
};

export default App;
