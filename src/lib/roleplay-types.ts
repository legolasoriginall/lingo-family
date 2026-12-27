export type RoleplayTurn = {
  tutor: string;
  tutorFa: string;
  hint: string;
  keywords: string[];
  model: string;
  modelFa: string;
};

export type Roleplay = {
  id: string;
  titleFa: string;
  titleEn: string;
  level: "A1" | "A2" | "B1" | "B2" | "C1";
  setting: string;
  role: string;
  goal: string;
  turns: RoleplayTurn[];
  tip: string;
  link: string;
};
