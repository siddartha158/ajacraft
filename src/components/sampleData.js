export const sampleData = {
  name: "YOUR NAME",
  designation: "Your Designation",
  location: "City, State, Country",
  phone: "+00 - 0000000000",
  email: "youremail@example.com",
  linkedin: "linkedin.com/in/your-profile",
  github: "github.com/your-username",

  summary:
    "Write 2 to 4 lines about yourself here: your degree, your main skills and the kind of role you are looking for.",

  programming: "Language 1, Language 2, Language 3",
  databases: "Database 1, Database 2",
  dataProcessing: "Skill 1, Skill 2, Skill 3",
  cloud: "Cloud platform or course",
  tools: "Tool 1, Tool 2",
  web: "Technology 1, Technology 2, Technology 3",
  aiml: "Skill 1, Skill 2, Skill 3",

  exp1Role: "Job Title",
  exp1Company: "Company Name",
  exp1Dates: "Mon YYYY – Present",
  exp1Points:
    "Describe what you did and the result, one point per line.\nAdd another point here.",

  exp2Role: "Job Title",
  exp2Company: "Company Name",
  exp2Dates: "Mon YYYY – Mon YYYY",
  exp2Points:
    "Describe what you did and the result, one point per line.\nAdd another point here.",

  intern1Role: "Internship Title",
  intern1Company: "Company Name",
  intern1Dates: "Mon YYYY – Mon YYYY",
  intern1Points:
    "Describe what you did and the result, one point per line.\nAdd another point here.\nAdd another point here.",

  intern2Role: "Internship Title",
  intern2Company: "Company Name",
  intern2Dates: "Mon YYYY – Mon YYYY",
  intern2Points:
    "Describe what you did and the result, one point per line.\nAdd another point here.",

  proj1Title: "Project Title — Short Description",
  proj1Points:
    "Describe the project and the technologies you used.\nAdd another point here.",

  proj2Title: "Project Title",
  proj2Points: "Describe the project and the technologies you used.",

  edu1Name: "University / College Name",
  edu1Years: "YYYY – YYYY",
  edu1Degree: "Degree in Branch  |  CGPA: 0.00",
  edu2Name: "Junior College / School Name",
  edu2Years: "YYYY – YYYY",
  edu2Degree: "Course  |  CGPA: 0.00",
  edu3Name: "",
  edu3Years: "",
  edu3Degree: "",

  certifications:
    "Certification 1 — Provider (Year)\nCertification 2 — Provider (Year)",
};

export const emptyData = Object.fromEntries(
  Object.keys(sampleData).map((key) => [key, ""])
);
