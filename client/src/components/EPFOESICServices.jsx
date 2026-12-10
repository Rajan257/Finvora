import { Shield, Heart, ArrowRight } from "lucide-react";

const epfoServices = [
  {
    name: "EPF Establishment Registration Assistance",
    description:
      "Guidance for obtaining EPF code from EPFO for new establishments crossing the 20-employee threshold.",
  },
  {
    name: "Employee UAN & KYC Assistance",
    description:
      "Allotment and seeding of Universal Account Numbers, Aadhaar, PAN, and bank KYC for all enrolled employees.",
  },
  {
    name: "Monthly PF Contribution & ECR Filing Support",
    description:
      "Preparation and submission of Electronic Challan-cum-Return (ECR) with accurate PF, EPS, and EDLI contribution breakdowns.",
  },
  {
    name: "PF Challan Preparation & Payment Coordination",
    description:
      "Monthly PF challan computation and coordination for timely payment before the 15th of each month.",
  },
  {
    name: "EPF Compliance & Documentation",
    description:
      "Maintenance of Form 3A, 6A, member registers, and annual contribution statements.",
  },
  {
    name: "EPFO Notice & Query Assistance",
    description:
      "Support for responding to EPFO inspection notices, demand notices, and member grievances.",
  },
];

const esicServices = [
  {
    name: "ESIC Establishment Registration Assistance",
    description:
      "Employer registration on ESIC portal and sub-code allocation for branch establishments.",
  },
  {
    name: "Employee Registration & IP Number Assistance",
    description:
      "Registration of eligible employees and generation of Insurance Pehchan (IP) numbers for ESIC benefits.",
  },
  {
    name: "Monthly ESI Contribution Support",
    description:
      "Computation of ESI contributions for eligible employees based on gross salary and filing on the ESIC portal.",
  },
  {
    name: "ESIC Challan Preparation & Payment Coordination",
    description:
      "Monthly ESIC challan preparation and coordination for payment before the 21st of each month.",
  },
  {
    name: "Employee Records & Compliance Management",
    description:
      "Maintenance of Form 1 (Declaration), accident books, inspection registers, and half-yearly returns.",
  },
  {
    name: "ESIC Notice & Query Assistance",
    description:
      "Assistance in responding to ESIC inspection notices, demand letters, and benefit-related employee queries.",
  },
];

export default function EPFOESICServices({ onOpenServiceForm }) {
  return (
    <section id="epfo-esic" className="section section-alt">
      <div className="container">
        <div className="section-head-block">
          <span className="section-tag">03 / COMPLIANCE &amp; BUSINESS SETUP</span>
          <h2 className="section-heading">
            EPFO &amp; ESIC Services — Labour Law Compliance
          </h2>
          <p className="section-lead">
            End-to-end provident fund and employee state insurance compliance
            support for employers, startups, and growing businesses.
          </p>
        </div>

        <div className="grid-2 epfo-overview-grid">
          <div className="epfo-overview-card">
            <div className="epfo-card-head">
              <Shield size={20} strokeWidth={1.75} className="epfo-head-icon" />
              <h3>EPFO — Employees&apos; Provident Fund Organisation</h3>
            </div>
            <ul className="epfo-overview-list">
              <li>Statutory body under Ministry of Labour</li>
              <li>Mandatory for establishments with 20+ employees</li>
              <li>PF contribution: 12% employee + 12% employer (on basic + DA)</li>
              <li>Covers retirement corpus, insurance (EDLI), and pension (EPS)</li>
              <li>Managed via EPFO Unified Portal</li>
            </ul>
          </div>

          <div className="epfo-overview-card">
            <div className="epfo-card-head">
              <Heart size={20} strokeWidth={1.75} className="epfo-head-icon" />
              <h3>ESIC — Employees&apos; State Insurance Corporation</h3>
            </div>
            <ul className="epfo-overview-list">
              <li>Social security scheme for employees earning ≤ ₹21,000/month</li>
              <li>ESI contribution: 0.75% employee + 3.25% employer</li>
              <li>Provides medical, sickness, maternity, and disablement benefits</li>
              <li>Managed via ESIC portal with IP number for each employee</li>
            </ul>
          </div>
        </div>

        <div className="epfo-group">
          <div className="epfo-group-head">
            <Shield size={18} strokeWidth={1.75} className="epfo-head-icon" />
            <h3>EPFO Services</h3>
          </div>

          <div className="grid-2">
            {epfoServices.map((service) => (
              <div key={service.name} className="epfo-service-card">
                <h4 className="epfo-service-title">{service.name}</h4>
                <p className="epfo-service-desc">{service.description}</p>
                <button
                  type="button"
                  className="epfo-service-btn"
                  onClick={() => onOpenServiceForm(service.name)}
                >
                  <span>Enquire for this service</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="epfo-group">
          <div className="epfo-group-head">
            <Heart size={18} strokeWidth={1.75} className="epfo-head-icon" />
            <h3>ESIC Services</h3>
          </div>

          <div className="grid-2">
            {esicServices.map((service) => (
              <div key={service.name} className="epfo-service-card">
                <h4 className="epfo-service-title">{service.name}</h4>
                <p className="epfo-service-desc">{service.description}</p>
                <button
                  type="button"
                  className="epfo-service-btn"
                  onClick={() => onOpenServiceForm(service.name)}
                >
                  <span>Enquire for this service</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="callout-box callout-forest">
          <div className="epfo-notice-title">Statutory Compliance Notice</div>
          <p className="epfo-notice-text">
            EPFO and ESIC registrations and filings are mandatory under the
            Employees&apos; Provident Funds and Miscellaneous Provisions Act, 1952, and
            the Employees&apos; State Insurance Act, 1948. Penalty and interest apply on
            delays. We provide documentation, coordination, and support services.
          </p>
        </div>
      </div>
    </section>
  );
}
