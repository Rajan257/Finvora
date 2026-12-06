import { Shield, Heart } from "lucide-react";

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

        <div className="section-header">
          <span className="section-tag">03 / COMPLIANCE &amp; BUSINESS SETUP</span>
          <h2 className="section-heading">
            EPFO &amp; ESIC Services — Labour Law Compliance
          </h2>
          <p className="section-lead">
            End-to-end provident fund and employee state insurance compliance
            support for employers, startups, and growing businesses.
          </p>
        </div>

        <div className="grid-2" style={{ marginBottom: "3rem" }}>

          <div className="card" style={{ padding: "2rem" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1.25rem",
              }}
            >
              <Shield size={28} color="#123D2B" strokeWidth={2} />
              <h3 style={{ margin: 0, fontSize: "1.15rem", color: "#123D2B" }}>
                EPFO — Employees&apos; Provident Fund Organisation
              </h3>
            </div>
            <ul style={{ paddingLeft: "1.25rem", lineHeight: "1.85", margin: 0 }}>
              <li>Statutory body under Ministry of Labour</li>
              <li>Mandatory for establishments with 20+ employees</li>
              <li>
                PF contribution: 12% employee + 12% employer (on basic + DA)
              </li>
              <li>Covers retirement corpus, insurance (EDLI), and pension (EPS)</li>
              <li>Managed via EPFO Unified Portal</li>
            </ul>
          </div>

          <div className="card" style={{ padding: "2rem" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginBottom: "1.25rem",
              }}
            >
              <Heart size={28} color="#123D2B" strokeWidth={2} />
              <h3 style={{ margin: 0, fontSize: "1.15rem", color: "#123D2B" }}>
                ESIC — Employees&apos; State Insurance Corporation
              </h3>
            </div>
            <ul style={{ paddingLeft: "1.25rem", lineHeight: "1.85", margin: 0 }}>
              <li>Social security scheme for employees earning ≤ ₹21,000/month</li>
              <li>
                ESI contribution: 0.75% employee + 3.25% employer
              </li>
              <li>
                Provides medical, sickness, maternity, and disablement benefits
              </li>
              <li>
                Managed via ESIC portal with IP number for each employee
              </li>
            </ul>
          </div>
        </div>

        <div style={{ marginBottom: "3rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.65rem",
              marginBottom: "1.5rem",
            }}
          >
            <Shield size={22} color="#B8E04A" strokeWidth={2.5} />
            <h3
              style={{
                margin: 0,
                fontSize: "1.2rem",
                color: "#123D2B",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              EPFO Services
            </h3>
          </div>

          <div className="grid-2">
            {epfoServices.map((service) => (
              <div
                key={service.name}
                className="card"
                style={{
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                  }}
                >
                  <Shield
                    size={16}
                    color="#123D2B"
                    strokeWidth={2}
                    style={{ marginTop: "3px", flexShrink: 0 }}
                  />
                  <p
                    style={{
                      margin: 0,
                      fontWeight: 700,
                      color: "#123D2B",
                      fontSize: "0.95rem",
                      lineHeight: "1.4",
                    }}
                  >
                    {service.name}
                  </p>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.88rem",
                    lineHeight: "1.7",
                    color: "#374151",
                  }}
                >
                  {service.description}
                </p>
                <button
                  className="btn btn-forest"
                  style={{ alignSelf: "flex-start", marginTop: "auto" }}
                  onClick={() => onOpenServiceForm(service.name)}
                >
                  Enquire for this service
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "3rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.65rem",
              marginBottom: "1.5rem",
            }}
          >
            <Heart size={22} color="#B8E04A" strokeWidth={2.5} />
            <h3
              style={{
                margin: 0,
                fontSize: "1.2rem",
                color: "#123D2B",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              ESIC Services
            </h3>
          </div>

          <div className="grid-2">
            {esicServices.map((service) => (
              <div
                key={service.name}
                className="card"
                style={{
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "0.5rem",
                  }}
                >
                  <Heart
                    size={16}
                    color="#123D2B"
                    strokeWidth={2}
                    style={{ marginTop: "3px", flexShrink: 0 }}
                  />
                  <p
                    style={{
                      margin: 0,
                      fontWeight: 700,
                      color: "#123D2B",
                      fontSize: "0.95rem",
                      lineHeight: "1.4",
                    }}
                  >
                    {service.name}
                  </p>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.88rem",
                    lineHeight: "1.7",
                    color: "#374151",
                  }}
                >
                  {service.description}
                </p>
                <button
                  className="btn btn-forest"
                  style={{ alignSelf: "flex-start", marginTop: "auto" }}
                  onClick={() => onOpenServiceForm(service.name)}
                >
                  Enquire for this service
                </button>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            background: "#10271D",
            color: "#F5F8F3",
            borderRadius: "0.75rem",
            padding: "1.5rem 2rem",
            fontSize: "0.88rem",
            lineHeight: "1.75",
            borderLeft: "4px solid #B8E04A",
          }}
        >
          <strong style={{ color: "#B8E04A", display: "block", marginBottom: "0.4rem" }}>
            Statutory Compliance Notice
          </strong>
          EPFO and ESIC registrations and filings are mandatory under the
          Employees&apos; Provident Funds and Miscellaneous Provisions Act, 1952, and
          the Employees&apos; State Insurance Act, 1948. Penalty and interest apply on
          delays. We provide documentation, coordination, and support services.
        </div>
      </div>
    </section>
  );
}
