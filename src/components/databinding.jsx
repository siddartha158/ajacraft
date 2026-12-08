import { useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { sampleData, emptyData } from "./sampleData";
import { lines, has, isNo } from "./helpers";
import LeftPanel from "./LeftPanel";
import ResumePreview from "./ResumePreview";
import "./databinding.css";

function Databinding() {
  const [data, setData] = useState(emptyData);

  const [printing, setPrinting] = useState(false);

  useEffect(() => {
    const before = () => flushSync(() => setPrinting(true));
    const after = () => setPrinting(false);
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  const getValue = (key) => {
    const v = data[key];
    if (isNo(v)) return "";
    if (has(v)) return v;
    return printing ? "" : sampleData[key];
  };

  const view = Object.fromEntries(
    Object.keys(sampleData).map((key) => [key, getValue(key)])
  );

  const blockHidden = (keys) => keys.some((key) => isNo(data[key]));

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleClear = () => setData(emptyData);
  const handleDownload = () => window.print();

  const getEntries = (prefix) => {
    const fieldsOf = (n) => [
      `${prefix}${n}Role`,
      `${prefix}${n}Company`,
      `${prefix}${n}Dates`,
      `${prefix}${n}Points`,
    ];

    if (blockHidden(fieldsOf(1))) return [];

    return [1, 2]
      .filter((n) => !blockHidden(fieldsOf(n)))
      .map((n) => ({
        role: view[`${prefix}${n}Role`],
        company: view[`${prefix}${n}Company`],
        dates: view[`${prefix}${n}Dates`],
        points: lines(view[`${prefix}${n}Points`]),
      }))
      .filter(
        (i) => has(i.role) || has(i.company) || has(i.dates) || i.points.length
      );
  };

  const experiences = getEntries("exp");
  const internships = getEntries("intern");

  const projects = [1, 2]
    .filter((n) => !blockHidden([`proj${n}Title`, `proj${n}Points`]))
    .map((n) => ({
      title: view[`proj${n}Title`],
      points: lines(view[`proj${n}Points`]),
    }))
    .filter((p) => has(p.title) || p.points.length);

  const education = [1, 2, 3]
    .filter(
      (n) =>
        !blockHidden([`edu${n}Name`, `edu${n}Years`, `edu${n}Degree`])
    )
    .map((n) => ({
      name: view[`edu${n}Name`],
      years: view[`edu${n}Years`],
      degree: view[`edu${n}Degree`],
    }))
    .filter((e) => has(e.name) || has(e.years) || has(e.degree));

  const skills = [
    ["Programming", view.programming],
    ["Databases", view.databases],
    ["Data Processing", view.dataProcessing],
    ["Cloud", view.cloud],
    ["Tools", view.tools],
    ["Web Technologies", view.web],
    ["AI / ML", view.aiml],
  ].filter(([, value]) => has(value));

  const certs = lines(view.certifications);

  return (
    <div className="container">
      <LeftPanel
        data={data}
        handleChange={handleChange}
        handleClear={handleClear}
        handleDownload={handleDownload}
      />

      <ResumePreview
        view={view}
        skills={skills}
        experiences={experiences}
        internships={internships}
        projects={projects}
        education={education}
        certs={certs}
      />
    </div>
  );
}

export default Databinding;
