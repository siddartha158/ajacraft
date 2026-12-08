import "./leftpanel.css";
import logo from "../assets/aja-logo1.png";

function LeftPanel({ data, handleChange, handleClear, handleDownload }) {
  const input = (name, placeholder) => (
    <input
      type="text"
      name={name}
      value={data[name]}
      placeholder={placeholder}
      onChange={handleChange}
    />
  );

  const area = (name, placeholder, tall) => (
    <textarea
      name={name}
      value={data[name]}
      placeholder={placeholder}
      className={tall ? "tall" : ""}
      onChange={handleChange}
    />
  );

  const card = (title, children) => (
    <section className="form-card">
      <h3>{title}</h3>
      {children}
    </section>
  );

  return (
    <div className="left-box">
      <div className="left-head">
        <div className="brand">
          <span className="brand-logo">
            <img src={logo} alt="AJA logo" />
          </span>
          <div>
            <h2>ajaCraft</h2>
            <span className="brand-sub">Resume Builder</span>
          </div>
        </div>

        <div className="button-row">
          <button className="btn primary" onClick={handleDownload}>
            Download PDF
          </button>
          <button className="btn" onClick={handleClear}>
            Clear all
          </button>
        </div>
      </div>

      <div className="left-body">
        <p className="hint">
          The preview shows a sample layout. Whatever you type replaces the
          sample text in that spot. Type <b>no</b> in a field to remove it from your
          resume. For Experience or Internships, type <b>no</b> in the first
          entry to remove the whole section (not an intern? type no there).
          In a project or education entry, <b>no</b> removes that entry. Fields left blank are not included in the PDF.
        </p>

        {card(
          "Contact",
          <>
            {input("name", "Full name")}
            {input("designation", "Designation (e.g. Software Engineer)")}
            {input("location", "Location")}
            {input("phone", "Phone")}
            {input("email", "Email")}
            {input("linkedin", "LinkedIn profile link (paste URL)")}
            {input("github", "GitHub profile link (paste URL)")}
          </>
        )}

        {card(
          "Professional Summary",
          <>{area("summary", "Professional Summary", true)}</>
        )}

        {card(
          "Technical Skills",
          <>
            {input("programming", "Programming")}
            {input("databases", "Databases")}
            {input("dataProcessing", "Data Processing")}
            {input("cloud", "Cloud")}
            {input("tools", "Tools")}
            {input("web", "Web Technologies")}
            {input("aiml", "AI / ML")}
          </>
        )}

        {card(
          "Experience 1",
          <>
            {input("exp1Role", "Job title (type no to hide the whole Experience section)")}
            {input("exp1Company", "Company")}
            {input("exp1Dates", "Dates (e.g. Jan 2024 – Present)")}
            {area("exp1Points", "Bullet points (one per line)", true)}
          </>
        )}

        {card(
          "Experience 2",
          <>
            {input("exp2Role", "Job title (type no to hide this entry)")}
            {input("exp2Company", "Company")}
            {input("exp2Dates", "Dates")}
            {area("exp2Points", "Bullet points (one per line)", true)}
          </>
        )}

        {card(
          "Internship 1",
          <>
            {input("intern1Role", "Internship title (type no if you have no internships)")}
            {input("intern1Company", "Company")}
            {input("intern1Dates", "Dates (e.g. Jan 2025 – Mar 2025)")}
            {area("intern1Points", "Bullet points (one per line)", true)}
          </>
        )}

        {card(
          "Internship 2",
          <>
            {input("intern2Role", "Internship title (type no to hide this entry)")}
            {input("intern2Company", "Company")}
            {input("intern2Dates", "Dates")}
            {area("intern2Points", "Bullet points (one per line)", true)}
          </>
        )}

        {card(
          "Project 1",
          <>
            {input("proj1Title", "Project title")}
            {area("proj1Points", "Bullet points (one per line)", true)}
          </>
        )}

        {card(
          "Project 2",
          <>
            {input("proj2Title", "Project title")}
            {area("proj2Points", "Bullet points (one per line)")}
          </>
        )}

        {card(
          "Education 1",
          <>
            {input("edu1Name", "Institution")}
            {input("edu1Years", "Years (e.g. 2021 – 2025)")}
            {input("edu1Degree", "Degree  |  CGPA")}
          </>
        )}

        {card(
          "Education 2",
          <>
            {input("edu2Name", "Institution")}
            {input("edu2Years", "Years")}
            {input("edu2Degree", "Degree  |  CGPA")}
          </>
        )}

        {card(
          "Education 3",
          <>
            {input("edu3Name", "Institution")}
            {input("edu3Years", "Years")}
            {input("edu3Degree", "Degree  |  CGPA")}
          </>
        )}

        {card(
          "Certifications",
          <>{area("certifications", "One certification per line", true)}</>
        )}
      </div>
    </div>
  );
}

export default LeftPanel;
