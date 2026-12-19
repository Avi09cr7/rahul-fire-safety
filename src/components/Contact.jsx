import { useState, useEffect } from "react";
import { Phone, Mail, MessageCircle, MapPin, ArrowUpRight } from "lucide-react";
import {
  PHONE_PRIMARY,
  PHONE_PRIMARY_DISPLAY,
  PHONE_SECONDARY,
  PHONE_SECONDARY_DISPLAY,
  EMAIL,
  EMAIL_SECONDARY,
  WHATSAPP,
} from "../company";
const EMPTY_ENQUIRY = {
  name: "",
  phone: "",
  facility: "",
  requirement: "",
  message: "",
};
function readEnquiryDraft() {
  try {
    const stored = JSON.parse(
      sessionStorage.getItem("rahul-enquiry-draft") || "{}",
    );
    return Object.fromEntries(
      Object.keys(EMPTY_ENQUIRY).map((key) => [
        key,
        typeof stored?.[key] === "string" ? stored[key] : "",
      ]),
    );
  } catch {
    return { ...EMPTY_ENQUIRY };
  }
}
function prepareEnquiry(details) {
  const message = [
    "Hello Rahul Fire Safety,",
    "",
    "I would like to discuss a fire safety requirement.",
    "",
    `Name: ${details.name.trim()}`,
    `Phone: ${details.phone.trim()}`,
    `Facility: ${details.facility}`,
    `Requirement: ${details.requirement}`,
    `Project details: ${details.message.trim() || "Please contact me to discuss my requirements."}`,
  ].join("\n");
  return {
    message,
    url: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,
  };
}
function SurveyForm({ requestedService }) {
  const [details, setDetails] = useState(readEnquiryDraft);
  const [prepared, setPrepared] = useState(() => {
    try {
      if (sessionStorage.getItem("rahul-enquiry-ready") === "1")
        return prepareEnquiry(details);
    } catch {
      /* Storage can be disabled. */
    }
    return null;
  });
  useEffect(() => {
    try {
      sessionStorage.setItem("rahul-enquiry-draft", JSON.stringify(details));
    } catch {
      /* Form remains usable without storage. */
    }
  }, [details]);
  const [copyStatus, setCopyStatus] = useState("");
  useEffect(() => {
    if (requestedService) {
      setDetails((d) => ({ ...d, ...requestedService }));
      setCopyStatus("");
      setPrepared(null);
      try {
        sessionStorage.removeItem("rahul-enquiry-ready");
      } catch {
        /* Optional storage. */
      }
    }
  }, [requestedService]);
  const update = (event) => {
    const { name, value } = event.target;
    setDetails((d) => ({ ...d, [name]: value }));
    setPrepared(null);
    try {
      sessionStorage.removeItem("rahul-enquiry-ready");
    } catch {
      /* Optional storage. */
    }
    setCopyStatus("");
  };
  const submit = (event) => {
    event.preventDefault();
    const enquiry = prepareEnquiry(details);
    setPrepared(enquiry);
    try {
      sessionStorage.setItem("rahul-enquiry-draft", JSON.stringify(details));
      sessionStorage.setItem("rahul-enquiry-ready", "1");
    } catch {
      /* Navigation does not depend on storage. */
    }
    window.location.assign(enquiry.url);
  };
  const copyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(prepared.message);
      setCopyStatus("Copied. Paste your enquiry into WhatsApp or email.");
    } catch {
      setCopyStatus("Select and copy your enquiry below.");
    }
  };
  return (
    <form className="survey-form" onSubmit={submit} id="enquiry">
      <p className="survey-form-title">Request a quote</p>
      <p className="survey-form-intro">
        For supply enquiries, include the item, specification and quantity.
      </p>
      <div className="form-grid">
        <label className="form-field">
          <span>Name</span>
          <input
            required
            autoComplete="name"
            pattern={String.raw`.*\S.*`}
            title="Enter your name"
            maxLength={120}
            name="name"
            value={details.name}
            onChange={update}
            placeholder="Your name"
          />
        </label>
        <label className="form-field">
          <span>Phone</span>
          <input
            required
            autoComplete="tel"
            type="tel"
            pattern={String.raw`(?=(?:\D*\d){7,15}\D*$)[0-9\s\+\-\(\)]{7,24}`}
            title="Enter a valid phone number with 7–15 digits"
            inputMode="tel"
            name="phone"
            value={details.phone}
            onChange={update}
            placeholder="+91"
          />
        </label>
        <label className="form-field">
          <span>Facility</span>
          <select
            required
            name="facility"
            value={details.facility}
            onChange={update}
          >
            <option value="" disabled>
              Select type
            </option>
            <option>Distillery or ethanol plant</option>
            <option>Industrial or process facility</option>
            <option>Commercial building or mall</option>
            <option>Hospitality or retail</option>
            <option>Institutional premises</option>
            <option>Government facility</option>
            <option>Small business or workshop</option>
            <option>Residential project</option>
            <option>Other</option>
          </select>
        </label>
        <label className="form-field">
          <span>Requirement</span>
          <select
            required
            name="requirement"
            value={details.requirement}
            onChange={update}
          >
            <option value="" disabled>
              Select service
            </option>
            <option>Site survey or audit</option>
            <option>Government or commercial tender</option>
            <option>Design and consultancy</option>
            <option>New installation</option>
            <option>Equipment supply</option>
            <option>AMC and maintenance</option>
          </select>
        </label>
        <label className="form-field form-field--wide">
          <span>Project details</span>
          <textarea
            name="message"
            value={details.message}
            onChange={update}
            rows="3"
            maxLength={1500}
            placeholder="Location, timeline, equipment or quantities"
          />
        </label>
      </div>
      <button className="button button--primary survey-submit" type="submit">
        <MessageCircle /> Continue on WhatsApp <ArrowUpRight />
      </button>
      <p className="form-note">
        Review your message in WhatsApp, then tap Send.
      </p>
      {prepared && (
        <div className="enquiry-handoff" role="status">
          <h3>Your enquiry is ready</h3>
          <p>
            If WhatsApp hasn’t opened, use the link below or copy your enquiry.
          </p>
          <div className="handoff-actions">
            <a className="contact-action" href={prepared.url}>
              <MessageCircle /> Open WhatsApp <ArrowUpRight />
            </a>
            <button
              type="button"
              className="contact-action"
              onClick={copyEnquiry}
            >
              Copy enquiry
            </button>
          </div>
          {copyStatus && <p>{copyStatus}</p>}
          {copyStatus.startsWith("Select") && (
            <textarea
              aria-label="Your enquiry to copy"
              readOnly
              value={prepared.message}
              rows={8}
              onFocus={(event) => event.target.select()}
            />
          )}
        </div>
      )}
    </form>
  );
}

export default function Contact({ requestedService }) {
  return (
    <section className="section contact" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Get in touch</p>
          <h2>
            How can we help<span>?</span>
          </h2>
          <p>
            Planning a project, arranging a site visit or sourcing equipment?
            Speak directly with our team in Saharanpur.
          </p>
          <div className="contact-lines">
            <div>
              <span>CALL OUR TEAM</span>
              <a className="contact-action" href={`tel:${PHONE_PRIMARY}`}>
                <Phone />
                <span>Call {PHONE_PRIMARY_DISPLAY}</span>
              </a>
              <a className="contact-action" href={`tel:${PHONE_SECONDARY}`}>
                <Phone />
                <span>Call {PHONE_SECONDARY_DISPLAY}</span>
              </a>
            </div>
            <div>
              <span>EMAIL</span>
              <a className="contact-action" href={`mailto:${EMAIL}`}>
                <Mail />
                <span>{EMAIL}</span>
              </a>
              <a className="contact-action" href={`mailto:${EMAIL_SECONDARY}`}>
                <Mail />
                <span>{EMAIL_SECONDARY}</span>
              </a>
            </div>
            <div>
              <span>VISIT</span>
              <address>
                20, New Vaishali Vihar, Delhi Road
                <br />
                Saharanpur, Uttar Pradesh 247001
              </address>
              <a
                className="contact-action"
                href="https://www.google.com/maps/search/?api=1&query=Rahul+Fire+Safety+20+New+Vaishali+Vihar+Delhi+Road+Saharanpur+247001"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin /> Get directions <ArrowUpRight />
              </a>
            </div>
          </div>
          <a
            className="contact-action contact-action--whatsapp"
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle /> Chat on WhatsApp <ArrowUpRight />
          </a>
        </div>
        <div className="form-panel">
          <SurveyForm requestedService={requestedService} />
        </div>
      </div>
    </section>
  );
}
