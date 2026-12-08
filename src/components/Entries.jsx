import { has } from "./helpers";

function Entries({ list }) {
  return list.map((item, i) => (
    <div className="r-block" key={i}>
      {(has(item.role) || has(item.dates)) && (
        <div className="r-row">
          {has(item.role) && <b className="r-title">{item.role}</b>}
          {has(item.dates) && <i className="r-date">{item.dates}</i>}
        </div>
      )}
      {has(item.company) && <div className="r-company">{item.company}</div>}
      {item.points.length > 0 && (
        <ul className="r-list">
          {item.points.map((p, j) => (
            <li key={j}>{p}</li>
          ))}
        </ul>
      )}
    </div>
  ));
}

export default Entries;
