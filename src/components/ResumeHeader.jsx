import { has, toLink } from "./helpers";
import {
  PinIcon,
  PhoneIcon,
  LinkedinIcon,
  GithubIcon,
  MailIcon,
} from "./Icons";

function ResumeHeader({ view }) {
  return (
    <div className="r-header">
      {(has(view.name) || has(view.designation)) && (
        <div className="r-namebox">
          {has(view.name) && <h1 className="r-name">{view.name}</h1>}
          {has(view.designation) && (
            <div className="r-designation">{view.designation}</div>
          )}
        </div>
      )}

      <div className="r-contact">
        {has(view.location) && (
          <div>
            <PinIcon /> <span>{view.location}</span>
          </div>
        )}

        {has(view.phone) && (
          <div>
            <PhoneIcon /> <span>{view.phone}</span>
          </div>
        )}

        {(has(view.linkedin) || has(view.github)) && (
          <div>
            {has(view.linkedin) && (
              <>
                <LinkedinIcon />{" "}
                <a
                  href={toLink(view.linkedin)}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </>
            )}
            {has(view.linkedin) && has(view.github) && (
              <span className="gap">&nbsp;&nbsp;&nbsp;</span>
            )}
            {has(view.github) && (
              <>
                <GithubIcon />{" "}
                <a
                  href={toLink(view.github)}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </>
            )}
          </div>
        )}

        {has(view.email) && (
          <div>
            <MailIcon />{" "}
            <a href={"mailto:" + view.email.trim()}>{view.email}</a>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeHeader;
