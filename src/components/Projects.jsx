import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, MapPin, X } from "lucide-react";

const projects = [
  {
    title: "Ethanol plant",
    city: "Bathinda",
    state: "Punjab",
    sector: "Ethanol plants",
    photo: "bathinda",
    enhanced: true,
  },
  {
    title: "Paper mill",
    city: "Saharanpur",
    state: "Uttar Pradesh",
    sector: "Manufacturing",
    photo: "saharanpur",
  },
  {
    title: "Shopping mall",
    city: "Ghaziabad",
    state: "Uttar Pradesh",
    sector: "Buildings",
    photo: "ghaziabad",
  },
  {
    title: "Distillery",
    city: "Raipur",
    state: "Chhattisgarh",
    sector: "Distilleries",
    photo: "raipur",
    enhanced: true,
  },
  {
    title: "Haldiram’s plant",
    city: "Noida",
    state: "Uttar Pradesh",
    sector: "Manufacturing",
    photo: "noida",
    enhanced: true,
  },
  {
    title: "Residential apartments",
    city: "Greater Noida",
    state: "Uttar Pradesh",
    sector: "Buildings",
    photo: "greater-noida",
    enhanced: true,
  },
  {
    title: "Distillery",
    city: "Jabalpur",
    state: "Madhya Pradesh",
    sector: "Distilleries",
    photo: "jabalpur",
    enhanced: true,
  },
  {
    title: "Ethanol plant",
    city: "Malda",
    state: "West Bengal",
    sector: "Ethanol plants",
    photo: "malda",
    enhanced: true,
  },
  {
    title: "Distillery",
    city: "Sangrur",
    state: "Punjab",
    sector: "Distilleries",
    photo: "sangrur",
  },
  {
    title: "Distillery",
    city: "Mau",
    state: "Uttar Pradesh",
    sector: "Distilleries",
    photo: "mau",
    enhanced: true,
  },
  {
    title: "Distillery",
    city: "Bareilly",
    state: "Uttar Pradesh",
    sector: "Distilleries",
    photo: "bareilly",
    illustrative: true,
  },
];
const filters = [
  "Featured",
  "All projects",
  "Distilleries",
  "Ethanol plants",
  "Manufacturing",
  "Buildings",
];
const process = "Distillery or ethanol plant";
const industry = "Industrial or process facility";
const considerations = {
  "Ethanol plant": [
    process,
    "Ethanol mixes with water and can break down conventional foam. A protection plan needs to account for fuel compatibility, spill containment and access around storage tanks.",
  ],
  "Paper mill": [
    industry,
    "Paper reels and bales can sustain deep-seated fires. Storage height, aisle spacing and water demand all influence sprinkler and hydrant design.",
  ],
  "Shopping mall": [
    "Commercial building or mall",
    "In crowded buildings, early warning and clear exits are critical. Fit-outs can change sprinkler coverage, detector positions and the routes people use to evacuate.",
  ],
  Distillery: [
    process,
    "Alcohol vapours can travel beyond the point of a leak. A design review should cover ventilation, ignition sources and fire service access to transfer and storage areas.",
  ],
  "Haldiram’s plant": [
    industry,
    "Food production puts hot processes near packaging and storage. Oil, steam and dust affect which detection and suppression methods are suitable for each area.",
  ],
  "Residential apartments": [
    "Residential project",
    "Upper floors depend on reliable water pressure and clear access for responders. Wet riser design, pump performance and escape routes need to be considered together.",
  ],
};

function Location({ project }) {
  return (
    <span className="location">
      <MapPin />
      {project.city}, {project.state}
    </span>
  );
}
function ProjectPhoto({ project, detail = false }) {
  const path = "/assets/projects/" + project.photo;
  const thumbnail = path + ".webp?v=3";
  const large = path + "-large.webp?v=3";
  if (!detail)
    return (
      <picture>
        <source media="(min-width: 1440px)" srcSet={large} />
        <img
          src={thumbnail}
          srcSet={`${thumbnail} 1x, ${large} 2x`}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </picture>
    );
  return (
    <img
      className="project-image"
      alt={
        project.illustrative
          ? "Illustrative view of an industrial facility"
          : project.title +
            " in " +
            project.city +
            (project.enhanced ? " (AI-enhanced)" : "")
      }
      src={large}
      fetchPriority="high"
    />
  );
}
function ProjectDetails({ items, start, close, request }) {
  const dialog = useRef(null);
  const [index, select] = useState(start);
  const project = items[index];
  const [facility, description] = considerations[project.title];
  const step = (delta) => {
    select((i) => (i + delta + items.length) % items.length);
    dialog.current.scrollTop = 0;
  };
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      onClose={close}
      aria-labelledby="project-title"
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div>
        <button
          className="round dismiss"
          aria-label="Close project"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <div aria-live="polite">
          <ProjectPhoto key={project.photo} project={project} detail />
          <div className="project-story">
            <Location project={project} />
            <h3 id="project-title">{project.title}</h3>
            {project.illustrative && <small>Photo for illustration only.</small>}
            <h4>Fire safety considerations for this sector</h4>
            <p>{description}</p>
            <a
              className="text-link"
              href="#enquiry"
              onClick={() => {
                request({ facility });
                dialog.current.close();
              }}
            >
              Discuss a similar project <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="slide-controls">
          <button
            className="round"
            aria-label="Previous project"
            onClick={() => step(-1)}
          >
            <ArrowLeft />
          </button>
          {index + 1} / {items.length}
          <button
            className="round"
            aria-label="Next project"
            onClick={() => step(1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </dialog>
  );
}
export default function Projects({ request }) {
  const [filter, choose] = useState(filters[0]);

  const [selected, select] = useState(() => {
    const city = new URLSearchParams(window.location.search).get("project");
    const index = projects.findIndex((p) => p.photo === city);
    return index < 0 ? null : index;
  });
  // Consume a direct link once so navigating away doesn't reopen the dialog.
  useEffect(() => {
    const url = new URL(window.location.href);
    if (selected === null || !url.searchParams.has("project")) return;
    url.searchParams.delete("project");
    window.history.replaceState(window.history.state, "", url);
    document.getElementById("work").scrollIntoView({ behavior: "instant" });
  }, [selected]);
  const items =
    filter === "Featured" || filter === "All projects"
      ? projects
      : projects.filter((p) => p.sector === filter);
  const visible = filter === "Featured" ? items.slice(0, 3) : items;
  return (
    <section className="section projects" id="work">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Project portfolio</p>
            <h2>
              Our work across India<span>.</span>
            </h2>
          </div>
          <p>
            From Punjab’s ethanol plants to retail centres in Uttar Pradesh,
            explore 11 sites and the risks each sector faces.
          </p>
        </div>
        <div
          className="filters"
          role="group"
          aria-label="Filter projects by sector"
        >
          {filters.map((f) => (
            <button
              key={f}
              aria-pressed={filter === f}
              onClick={() => choose(f)}
            >
              {f}
              {f === "All projects" ? " (" + projects.length + ")" : ""}
            </button>
          ))}
        </div>
        <div className="project-grid" id="gallery" aria-live="polite">
          {visible.map((p, i) => (
            <button
              className="project"
              key={p.city}
              onClick={() => select(i)}
              aria-haspopup="dialog"
            >
              <ProjectPhoto project={p} />
              <span className="round">
                <ArrowUpRight />
              </span>
              <span className="project-info">
                <Location project={p} />
                <strong>{p.title}</strong>
              </span>
            </button>
          ))}
        </div>
        <div className="project-foot">
          {visible.some((p) => p.enhanced) && (
            <span className="credit">
              Some project photos have been enhanced with AI. Fine details may
              differ from the originals.
            </span>
          )}
          {visible.some((p) => p.title === "Shopping mall") && (
            <a
              className="credit"
              href="https://creativecommons.org/licenses/by/3.0/"
            >
              Shipra Mall photo by Андрей Коваль · CC BY 3.0
            </a>
          )}
        </div>
        {selected !== null && (
          <ProjectDetails
            start={selected}
            items={items}
            close={() => select(null)}
            request={request}
          />
        )}
      </div>
    </section>
  );
}
