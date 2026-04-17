export interface LocationData {
  City: string;
  State: string;
}

export interface ExperienceItem {
  id: string;
  Title: string;
  LineItems: string[];
  Positions: string[];
  TimeLine: string;
  Location: LocationData;
  Description: string;
  Company: string;
  SkillsUsed: string[];
}

export interface KeySkill {
  id: string;
  Name: string;
  Proficiency: string | null;
}

export interface Certification {
  id: string;
  Title: string;
  Provider: string | null;
  TimeLine: string | null;
  Link: string | null;
}

export interface Award {
  id: string;
  TimeLine: string;
  Title: string;
  Description: string;
}

export interface WorkExperienceItem {
  id: string;
  Position: string;
  Company: string;
  StartDate: string;
  EndDate: string;
}

export interface ContactItem {
  id: string;
  Items: string[];
  Type: string;
}

export interface Language {
  id: string;
  Name: string;
  Proficiency: string;
}

export interface EducationItem {
  id: string;
  Title: string;
  Institue: string;
  Timeline: string;
  Description: string;
}

export interface ResumeResponse {
  experiences: ExperienceItem[];
  keySkills: KeySkill[];
  certifications: Certification[];
  awards: Award[];
  workExperience: WorkExperienceItem[];
  contacts: ContactItem[];
  languages: Language[];
  education: EducationItem[];
}
