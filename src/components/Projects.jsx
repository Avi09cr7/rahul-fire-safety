import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, MapPin, X } from "lucide-react";

// The filename-to-city mapping in the original repository is incorrect.
// The photograph and location pairs below follow the brochure (page 6).
const projects = [
  [
    "Ethanol plant",
    "Bathinda",
    "Punjab",
    "haldirams-plant-noida-up",
    "Ethanol plants",
  ],
  [
    "Paper mill",
    "Saharanpur",
    "Uttar Pradesh",
    "paper-mill-saharanpur-up",
    "Manufacturing",
  ],
  [
    "Shopping mall",
    "Ghaziabad",
    "Uttar Pradesh",
    "mall-ghaziabad-up",
    "Buildings",
  ],
  [
    "Distillery",
    "Raipur",
    "Chhattisgarh",
    "distillery-jabalpur-mp",
    "Distilleries",
  ],
  [
    "Haldiram’s plant",
    "Noida",
    "Uttar Pradesh",
    "distillery-raipur-chhattisgarh",
    "Manufacturing",
  ],
  [
    "Residential apartments",
    "Greater Noida",
    "Uttar Pradesh",
    "residential-apartment-greater-noida-up",
    "Buildings",
  ],
  [
    "Distillery",
    "Jabalpur",
    "Madhya Pradesh",
    "distillery-bareilly-up",
    "Distilleries",
  ],
  [
    "Ethanol plant",
    "Malda",
    "West Bengal",
    "distillery-mau-up",
    "Ethanol plants",
  ],
  [
    "Distillery",
    "Sangrur",
    "Punjab",
    "distillery-sangrur-punjab",
    "Distilleries",
  ],
  [
    "Distillery",
    "Mau",
    "Uttar Pradesh",
    "ethanol-plant-malda-west-bengal",
    "Distilleries",
  ],
  [
    "Distillery",
    "Bareilly",
    "Uttar Pradesh",
    "ethanol-plant-bhatinda-punjab",
    "Distilleries",
  ],
].map(([title, city, state, image, sector]) => ({
  title,
  city,
  state,
  src: "/assets/projects/" + image + ".jpg",
  sector,
}));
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
          <img
            key={project.src}
            className="project-image"
            alt={project.title + " in " + project.city}
            src={project.src}
          />
          <div className="project-story">
            <Location project={project} />
            <h3 id="project-title">{project.title}</h3>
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

  const [selected, select] = useState(null);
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
              <img src={p.src} alt="" loading="lazy" />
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
