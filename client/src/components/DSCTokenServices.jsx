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
    <section id="dsc-token" className="section" style={{ background: 'var(--color-clean-white, #F5F8F3)' }}>
      <div className="container">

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

        <div style={styles.partHeader}>
          <span style={styles.partLabel}>PART 01</span>
          <h3 style={styles.partTitle}>What is a DSC Token?</h3>
        </div>

        <div className="grid-2" style={styles.infoGrid}>
          {INFO_CARDS.map((card) => (
            <div key={card.id} style={styles.infoCard}>
              <div style={styles.infoCardNum}>{String(card.id).padStart(2, '0')}</div>
              <h4 style={styles.infoCardTitle}>{card.title}</h4>
              <p style={styles.infoCardBody}>{card.body}</p>
            </div>
          ))}
        </div>

        <div style={styles.partHeader}>
          <span style={styles.partLabel}>PART 02</span>
          <h3 style={styles.partTitle}>How to Obtain a DSC</h3>
        </div>

        <div style={styles.timeline}>
          {STEPS.map((step, idx) => (
            <div key={step.num} style={styles.timelineItem}>

              {idx < STEPS.length - 1 && <div style={styles.timelineConnector} />}

              <div style={styles.timelineLeft}>
                <div style={styles.stepCircle}>{step.num}</div>
              </div>

              <div style={styles.timelineContent}>
                <h4 style={styles.stepTitle}>{step.title}</h4>
                <p style={styles.stepDesc}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={styles.partHeader}>
          <span style={styles.partLabel}>PART 03</span>
          <h3 style={styles.partTitle}>Our DSC Services</h3>
        </div>

        <div style={styles.servicesGrid}>
          {DSC_SERVICES.map((svc) => {
            const Icon = svc.Icon;
            return (
              <div key={svc.name} style={styles.serviceCard}>
                <div style={styles.serviceIconBox}>
                  <Icon size={22} color="var(--color-profit-lime, #B8E04A)" />
                </div>
                <h4 style={styles.serviceCardTitle}>{svc.name}</h4>
                <p style={styles.serviceCardDesc}>{svc.desc}</p>
                <button
                  type="button"
                  className="btn btn-forest btn-sm"
                  style={styles.serviceCardBtn}
                  onClick={() => onOpenServiceForm(svc.name)}
                >
                  <span>Enquire for this service</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>

        <div style={styles.partHeader}>
          <span style={styles.partLabel}>PART 04</span>
          <h3 style={styles.partTitle}>Important Disclaimer</h3>
        </div>

        <div style={styles.disclaimerBox}>
          <div style={styles.disclaimerIconRow}>
            <AlertTriangle size={20} color="var(--color-forest-green, #123D2B)" />
            <span style={styles.disclaimerLabel}>Regulatory &amp; Security Notice</span>
          </div>
          <p style={styles.disclaimerText}>
            Digital Signature Certificates are issued exclusively by licensed Certifying Authorities
            (CAs) appointed under the Information Technology Act, 2000. We provide application
            assistance, coordination, and guidance only.{' '}
            <strong>We do not issue DSC certificates ourselves.</strong> We never request, store, or
            access DSC token PINs, OTPs, passwords, or private keys. All signing operations are
            performed solely by the token holder using their personal PIN.
          </p>
        </div>

        <div style={styles.ctaRow}>
          <div style={styles.ctaLeft}>
            <ShieldCheck size={20} color="var(--color-profit-lime, #B8E04A)" style={{ flexShrink: 0 }} />
            <p style={styles.ctaText}>
              Have questions about getting your DSC or renewing an existing one?
              Our team will walk you through the requirements.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-lime"
            onClick={() => onOpenServiceForm('DSC Token Services — General Enquiry')}
          >
            <span>Enquire about DSC Services</span>
            <ArrowRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}

const FOREST   = '#123D2B';
const LIME     = '#B8E04A';
const WHITE    = '#F5F8F3';
const DEEP     = '#10271D';
const BORDER   = 'rgba(18,61,43,0.14)';
const SUBTEXT  = '#3d6b53';

const styles = {

  partHeader: {
    marginTop: '3rem',
    marginBottom: '1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    borderBottom: `2px solid ${BORDER}`,
    paddingBottom: '0.75rem',
  },
  partLabel: {
    fontSize: '0.7rem',
    fontWeight: 700,
    letterSpacing: '0.12em',
    color: LIME,
    background: FOREST,
    padding: '0.2rem 0.6rem',
    borderRadius: '3px',
    textTransform: 'uppercase',
  },
  partTitle: {
    fontSize: '1.15rem',
    fontWeight: 700,
    color: DEEP,
    margin: 0,
  },

  infoGrid: {
    gap: '1rem',
  },
  infoCard: {
    background: '#fff',
    border: `1.5px solid ${BORDER}`,
    borderRadius: '10px',
    padding: '1.5rem',
    position: 'relative',
    overflow: 'hidden',
  },
  infoCardNum: {
    fontSize: '2.5rem',
    fontWeight: 800,
    color: LIME,
    lineHeight: 1,
    marginBottom: '0.5rem',
    fontVariantNumeric: 'tabular-nums',
  },
  infoCardTitle: {
    fontSize: '0.95rem',
    fontWeight: 700,
    color: FOREST,
    margin: '0 0 0.5rem 0',
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
  infoCardBody: {
    fontSize: '0.875rem',
    color: SUBTEXT,
    lineHeight: 1.65,
    margin: 0,
  },

  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: 0,
    paddingLeft: '0.5rem',
  },
  timelineItem: {
    display: 'flex',
    gap: '1.25rem',
    position: 'relative',
    paddingBottom: '1.75rem',
  },
  timelineConnector: {
    position: 'absolute',
    left: '19px',
    top: '38px',
    bottom: 0,
    width: '2px',
    background: BORDER,
    zIndex: 0,
  },
  timelineLeft: {
    flexShrink: 0,
    zIndex: 1,
  },
  stepCircle: {
    width: '38px',
    height: '38px',
    borderRadius: '50%',
    background: FOREST,
    color: LIME,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 800,
    fontSize: '0.9rem',
    flexShrink: 0,
    border: `2px solid ${LIME}`,
  },
  timelineContent: {
    paddingTop: '0.4rem',
  },
  stepTitle: {
    fontSize: '0.95rem',
    fontWeight: 700,
    color: DEEP,
    margin: '0 0 0.3rem 0',
  },
  stepDesc: {
    fontSize: '0.875rem',
    color: SUBTEXT,
    lineHeight: 1.65,
    margin: 0,
  },

  servicesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1rem',
  },
  serviceCard: {
    background: '#fff',
    border: `1.5px solid ${BORDER}`,
    borderRadius: '10px',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
    transition: 'box-shadow 0.2s, border-color 0.2s',
  },
  serviceIconBox: {
    width: '42px',
    height: '42px',
    borderRadius: '8px',
    background: FOREST,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '0.25rem',
  },
  serviceCardTitle: {
    fontSize: '0.95rem',
    fontWeight: 700,
    color: DEEP,
    margin: 0,
  },
  serviceCardDesc: {
    fontSize: '0.85rem',
    color: SUBTEXT,
    lineHeight: 1.65,
    margin: 0,
    flexGrow: 1,
  },
  serviceCardBtn: {
    marginTop: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    alignSelf: 'flex-start',
    fontSize: '0.8rem',
  },

  disclaimerBox: {
    border: `2px solid ${FOREST}`,
    borderRadius: '10px',
    padding: '1.5rem',
    background: 'rgba(18,61,43,0.04)',
  },
  disclaimerIconRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.6rem',
    marginBottom: '0.75rem',
  },
  disclaimerLabel: {
    fontSize: '0.75rem',
    fontWeight: 700,
    letterSpacing: '0.1em',
    color: FOREST,
    textTransform: 'uppercase',
  },
  disclaimerText: {
    fontSize: '0.875rem',
    color: SUBTEXT,
    lineHeight: 1.75,
    margin: 0,
  },

  ctaRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1.5rem',
    marginTop: '2.5rem',
    padding: '1.5rem',
    background: FOREST,
    borderRadius: '10px',
    flexWrap: 'wrap',
  },
  ctaLeft: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '0.75rem',
    flex: 1,
    minWidth: '220px',
  },
  ctaText: {
    color: WHITE,
    fontSize: '0.9rem',
    lineHeight: 1.6,
    margin: 0,
  },
};
