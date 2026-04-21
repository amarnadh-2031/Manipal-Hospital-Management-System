// AI Symptom Checker - maps symptoms to suggested departments
export const symptomToDepartment = {
  chest: { department: "Cardiology", emoji: "❤️" },
  "chest pain": { department: "Cardiology", emoji: "❤️" },
  heart: { department: "Cardiology", emoji: "❤️" },
  palpitation: { department: "Cardiology", emoji: "❤️" },
  breath: { department: "Pulmonology", emoji: "🫁" },
  breathing: { department: "Pulmonology", emoji: "🫁" },
  cough: { department: "Pulmonology", emoji: "🫁" },
  asthma: { department: "Pulmonology", emoji: "🫁" },
  lungs: { department: "Pulmonology", emoji: "🫁" },
  headache: { department: "Neurology", emoji: "🧠" },
  migraine: { department: "Neurology", emoji: "🧠" },
  dizziness: { department: "Neurology", emoji: "🧠" },
  seizure: { department: "Neurology", emoji: "🧠" },
  stroke: { department: "Neurology", emoji: "🧠" },
  brain: { department: "Neurology", emoji: "🧠" },
  joint: { department: "Orthopedics", emoji: "🦴" },
  knee: { department: "Orthopedics", emoji: "🦴" },
  "back pain": { department: "Orthopedics", emoji: "🦴" },
  fracture: { department: "Orthopedics", emoji: "🦴" },
  bone: { department: "Orthopedics", emoji: "🦴" },
  arthritis: { department: "Orthopedics", emoji: "🦴" },
  ear: { department: "ENT", emoji: "👂" },
  nose: { department: "ENT", emoji: "👂" },
  throat: { department: "ENT", emoji: "👂" },
  hearing: { department: "ENT", emoji: "👂" },
  sinus: { department: "ENT", emoji: "👂" },
  cancer: { department: "Medical Oncology", emoji: "🧬" },
  tumor: { department: "Medical Oncology", emoji: "🧬" },
  chemotherapy: { department: "Medical Oncology", emoji: "🧬" },
  fever: { department: "General Medicine", emoji: "🏥" },
  cold: { department: "General Medicine", emoji: "🏥" },
  fatigue: { department: "General Medicine", emoji: "🏥" },
  stomach: { department: "General Medicine", emoji: "🏥" },
  general: { department: "General Medicine", emoji: "🏥" },
};

export function getDepartmentFromSymptoms(text) {
  const lower = text.toLowerCase().trim();
  if (!lower) return [];
  const matches = [];

  // Check longer phrases first (e.g. "chest pain" before "chest")
  const sortedEntries = Object.entries(symptomToDepartment).sort(
    (a, b) => b[0].length - a[0].length
  );

  for (const [symptom, dept] of sortedEntries) {
    if (lower.includes(symptom) && !matches.find((m) => m.department === dept.department)) {
      matches.push(dept);
    }
  }

  return matches.length > 0 ? matches : [{ department: "General Medicine", emoji: "🏥" }];
}
