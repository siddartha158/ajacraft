import "./resume.css";
import { has } from "./helpers";
import ResumeHeader from "./ResumeHeader";
import Entries from "./Entries";

function ResumePreview({
  view,
  skills,
  experiences,
  internships,
  projects,
  education,
  certs,
}) {
  return (
    <div className="right-box">
      <div className="resume-page">
        <ResumeHeader view={view} />

        {has(view.summary) && (
          <>
            <h2 className="r-heading">Professional Summary</h2>
            <p className="r-text">{view.summary}</p>
          </>
        )}

        {skills.length > 0 && (
          <>
            <h2 className="r-heading">Technical Skills -</h2>
            <ul className="r-list">
              {skills.map(([label, value]) => (
                <li key={label}>
                  <b>{label}:</b> {value}
                </li>
              ))}
            </ul>
          </>
        )}

        {experiences.length > 0 && (
          <>
            <h2 className="r-heading">Experience -</h2>
            <Entries list={experiences} />
          </>
        )}

        {internships.length > 0 && (
          <>
            <h2 className="r-heading">Internships -</h2>
            <Entries list={internships} />
          </>
        )}

        {projects.length > 0 && (
          <>
            <h2 className="r-heading">Projects -</h2>
            {projects.map((item, i) => (
              <div className="r-block tight" key={i}>
                {has(item.title) && <b className="r-title">{item.title}</b>}
                {item.points.length > 0 && (
                  <ul className="r-list">
                    {item.points.map((p, j) => (
                      <li key={j}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </>
        )}

        {education.length > 0 && (
          <>
            <h2 className="r-heading">Education -</h2>
            {education.map((item, i) => (
              <div className="r-edu" key={i}>
                {(has(item.name) || has(item.years)) && (
                  <div className="r-row">
                    {has(item.name) && <b className="r-title">{item.name}</b>}
                    {has(item.years) && <i className="r-date">{item.years}</i>}
                  </div>
                )}
                {has(item.degree) && (
                  <div className="r-text">{item.degree}</div>
                )}
              </div>
            ))}
          </>
        )}

        {certs.length > 0 && (
          <>
            <h2 className="r-heading">Certifications -</h2>
            <p className="r-text r-certs">{certs.join("   |   ")}</p>
          </>
        )}
      </div>
    </div>
  );
}

export default ResumePreview;
