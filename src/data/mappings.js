// src/data/mappings.js

export const ORGANS = {
  BRAIN: "brain",
  HEART: "heart",
  LUNGS: "lungs",
  LIVER: "liver",
  STOMACH: "stomach",
  INTESTINE: "intestine",
};

// Example condition → organ mapping (adjust as you like)
export const conditionToOrgansMap = {
  "sharp abdominal pain": [ORGANS.STOMACH, ORGANS.INTESTINE],
  vomiting: [ORGANS.STOMACH],
  "chest pain": [ORGANS.HEART],
  "shortness of breath": [ORGANS.LUNGS],
  diabetes: [ORGANS.LIVER],       // or pancreas if you add it
  headache: [ORGANS.BRAIN],
  fatigue: [ORGANS.HEART, ORGANS.LUNGS],
};
