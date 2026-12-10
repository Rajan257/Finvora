import React from 'react';
import { FileKey, RefreshCw, Usb, Settings, HelpCircle, ArrowRight, ShieldCheck, AlertTriangle } from 'lucide-react';

const INFO_CARDS = [
  {
    id: 1,
    title: 'What is a DSC?',
    body: 'A Digital Signature Certificate is a secure digital key issued by a licensed Certifying Authority (CA) under the IT Act, 2000. It verifies your identity and enables legally valid electronic signatures on official documents.',
  },
  {
    id: 2,
    title: 'USB Cryptographic Token',
    body: 'The DSC private key is stored on a USB hardware token (eToken/dongle). The token requires a PIN to access and cannot be copied, ensuring only the authorised holder can use it.',
  },
  {
    id: 3,
    title: 'Where is it used?',
    body: 'GST Portal (GSTN), MCA/ROC Portal, Income Tax Department portal, EPFO, government e-Tendering portals, and other government e-services.',
  },
  {
    id: 4,
    title: 'PIN & Security',
    body: 'Your token PIN is known only to you. We never ask for or store your DSC PIN, OTP, or passwords. Token operations require physical possession of the USB device.',
  },
];

const STEPS = [
  {
    num: 1,
    title: 'Submit Application',
    desc: 'Provide identity documents (PAN, Aadhaar) and photograph for Class 3 DSC.',
  },
  {
    num: 2,
    title: 'CA Verification',
    desc: 'Licensed Certifying Authority verifies your documents (video-based KYC or in-person).',
  },
  {
    num: 3,
    title: 'Certificate Issuance',
    desc: 'CA issues DSC valid for 1 or 2 years, downloaded or pre-loaded on token.',
  },
  {
    num: 4,
    title: 'Token Delivery',
    desc: 'USB cryptographic token is delivered with certificate and driver software.',
  },
  {
    num: 5,
    title: 'Installation & Configuration',
    desc: 'Install drivers, configure the token, and set your personal PIN.',
  },
];

const DSC_SERVICES = [
  {
    name: 'New DSC Application Assistance',
    desc: 'We guide you through the complete application process for a Class 3 DSC with a licensed Certifying Authority, including document preparation and CA coordination.',
    Icon: FileKey,
  },
  {
    name: 'DSC Renewal Assistance',
    desc: 'Timely renewal of existing DSC before expiry to avoid disruptions in portal access and compliance filings.',
    Icon: RefreshCw,
  },
  {
    name: 'USB DSC Token Procurement',
    desc: 'Assistance in procuring a compatible USB cryptographic token (eToken) from authorised sources for new certificate loading.',
    Icon: Usb,
  },
  {
    name: 'DSC Installation & Configuration',
    desc: 'Step-by-step guidance for token driver installation, certificate configuration, and browser/portal setup on Windows systems.',
    Icon: Settings,
  },
  {
    name: 'DSC Usage Guidance & Technical Support',
    desc: 'Practical support for digitally signing GST returns, MCA filings, ITR verification, and e-tender documents using your token and PIN.',
    Icon: HelpCircle,
  },
];

export default function DSCTokenServices({ onOpenServiceForm }) {
  return (
    <section id="dsc-token" className="section section-white">
      <div className="container">
        <div className="section-head-block">
          <span className="section-tag">03 / COMPLIANCE &amp; BUSINESS SETUP</span>
          <h2 className="section-heading">
            DSC Token Services — Digital Signature Certificates
          </h2>
          <p className="section-lead">
            A Digital Signature Certificate (DSC) is an encrypted digital identity stored on a USB
            cryptographic token. It is used to authenticate you and sign documents legally on
            government portals — GST, MCA, Income Tax, EPFO, and e-Tendering platforms — replacing
            wet-ink signatures with tamper-proof electronic equivalents.
          </p>
        </div>

        <div className="dsc-part-header">
          <span className="dsc-part-label">Part 01</span>
          <h3 className="dsc-part-title">What is a DSC Token?</h3>
        </div>

        <div className="grid-2 dsc-info-grid">
          {INFO_CARDS.map((card) => (
            <div key={card.id} className="dsc-info-card">
              <div className="dsc-info-num">{String(card.id).padStart(2, '0')}</div>
              <h4 className="dsc-info-title">{card.title}</h4>
              <p className="dsc-info-body">{card.body}</p>
            </div>
          ))}
        </div>

        <div className="dsc-part-header">
          <span className="dsc-part-label">Part 02</span>
          <h3 className="dsc-part-title">How to Obtain a DSC</h3>
        </div>

        <div className="dsc-timeline">
          {STEPS.map((step, idx) => (
            <div key={step.num} className="dsc-timeline-item">
              {idx < STEPS.length - 1 && <div className="dsc-timeline-connector" />}
              <div className="dsc-timeline-left">
                <div className="dsc-step-circle">{step.num}</div>
              </div>
              <div className="dsc-timeline-content">
                <h4 className="dsc-step-title">{step.title}</h4>
                <p className="dsc-step-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="dsc-part-header">
          <span className="dsc-part-label">Part 03</span>
          <h3 className="dsc-part-title">Our DSC Services</h3>
        </div>

        <div className="dsc-services-grid">
          {DSC_SERVICES.map((svc) => {
            const Icon = svc.Icon;
            return (
              <div key={svc.name} className="dsc-service-card">
                <div className="dsc-service-icon-box">
                  <Icon size={18} strokeWidth={1.75} />
                </div>
                <h4 className="dsc-service-title">{svc.name}</h4>
                <p className="dsc-service-desc">{svc.desc}</p>
                <button
                  type="button"
                  className="dsc-service-btn"
                  onClick={() => onOpenServiceForm(svc.name)}
                >
                  <span>Enquire for this service</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="dsc-part-header">
          <span className="dsc-part-label">Part 04</span>
          <h3 className="dsc-part-title">Important Disclaimer</h3>
        </div>

        <div className="dsc-disclaimer-box">
          <div className="dsc-disclaimer-head">
            <AlertTriangle size={16} />
            <span>Regulatory &amp; Security Notice</span>
          </div>
          <p className="dsc-disclaimer-text">
            Digital Signature Certificates are issued exclusively by licensed Certifying Authorities
            (CAs) appointed under the Information Technology Act, 2000. We provide application
            assistance, coordination, and guidance only.{' '}
            <strong>We do not issue DSC certificates ourselves.</strong> We never request, store, or
            access DSC token PINs, OTPs, passwords, or private keys. All signing operations are
            performed solely by the token holder using their personal PIN.
          </p>
        </div>

        <div className="dsc-cta-row">
          <div className="dsc-cta-left">
            <ShieldCheck size={18} className="dsc-cta-icon" />
            <p className="dsc-cta-text">
              Have questions about getting your DSC or renewing an existing one?
              Our team will walk you through the requirements.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-forest btn-sm"
            onClick={() => onOpenServiceForm('DSC Token Services — General Enquiry')}
          >
            <span>Enquire about DSC Services</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
