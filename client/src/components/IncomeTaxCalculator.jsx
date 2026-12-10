import { useState, useCallback } from 'react';
import './Calculators.css';

const SLABS = {
  new: {
    'FY 2024-25': [
      { from: 0,       to: 300000,  rate: 0  },
      { from: 300000,  to: 700000,  rate: 5  },
      { from: 700000,  to: 1000000, rate: 10 },
      { from: 1000000, to: 1200000, rate: 15 },
      { from: 1200000, to: 1500000, rate: 20 },
      { from: 1500000, to: Infinity,rate: 30 },
    ],
    'FY 2025-26': [
      { from: 0,       to: 400000,  rate: 0  },
      { from: 400000,  to: 800000,  rate: 5  },
      { from: 800000,  to: 1200000, rate: 10 },
      { from: 1200000, to: 1600000, rate: 15 },
      { from: 1600000, to: 2000000, rate: 20 },
      { from: 2000000, to: 2400000, rate: 25 },
      { from: 2400000, to: Infinity,rate: 30 },
    ],
  },
  old: {
    'FY 2024-25': [
      { from: 0,       to: 250000,  rate: 0  },
      { from: 250000,  to: 500000,  rate: 5  },
      { from: 500000,  to: 1000000, rate: 20 },
      { from: 1000000, to: Infinity,rate: 30 },
    ],
    'FY 2025-26': [
      { from: 0,       to: 250000,  rate: 0  },
      { from: 250000,  to: 500000,  rate: 5  },
      { from: 500000,  to: 1000000, rate: 20 },
      { from: 1000000, to: Infinity,rate: 30 },
    ],
  },
};

const REBATE_LIMIT = {
  new: { 'FY 2024-25': 700000, 'FY 2025-26': 1200000 },
  old: { 'FY 2024-25': 500000, 'FY 2025-26': 500000 },
};

const NEW_REGIME_STD_DEDUCTION = {
  'FY 2024-25': 50000,
  'FY 2025-26': 75000,
};

const CESS_RATE = 0.04;

function formatINR(value) {
  if (value === null || value === undefined || isNaN(value)) return '—';
  return '₹' + Number(value).toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
}

function formatPct(value) {
  return Number(value).toFixed(2) + '%';
}

function slabLabel(slab) {
  if (slab.to === Infinity) return `Above ${formatINR(slab.from)} @ ${slab.rate}%`;
  return `${formatINR(slab.from)} – ${formatINR(slab.to)} @ ${slab.rate}%`;
}

function computeTaxSlabs(taxableIncome, slabs) {
  const breakdown = [];
  let remaining = taxableIncome;

  for (const slab of slabs) {
    if (remaining <= 0) {
      breakdown.push({ ...slab, taxableInSlab: 0, taxInSlab: 0 });
      continue;
    }
    const slabSize = slab.to === Infinity ? remaining : Math.min(slab.to - slab.from, remaining);
    const taxableInSlab = Math.max(0, Math.min(slabSize, remaining));
    const taxInSlab = (taxableInSlab * slab.rate) / 100;
    breakdown.push({ ...slab, taxableInSlab, taxInSlab });
    remaining -= taxableInSlab;
  }

  return breakdown;
}

function computeTax({ grossIncome, regime, fy, deductions }) {
  const gross = parseFloat(grossIncome) || 0;
  if (gross <= 0) return null;

  let totalDeductions = 0;
  let taxableIncome = gross;

  if (regime === 'new') {
    const stdDed = NEW_REGIME_STD_DEDUCTION[fy];
    totalDeductions = stdDed;
    taxableIncome = Math.max(0, gross - stdDed);
  } else {

    const stdDed = parseFloat(deductions.standardDeduction) || 50000;
    const d80C   = Math.min(parseFloat(deductions.section80C) || 0, 150000);
    const d80D   = Math.min(parseFloat(deductions.section80D) || 0, 25000);
    const hra    = parseFloat(deductions.hraExemption) || 0;
    const other  = parseFloat(deductions.otherDeductions) || 0;
    totalDeductions = stdDed + d80C + d80D + hra + other;
    taxableIncome = Math.max(0, gross - totalDeductions);
  }

  const slabDefs = SLABS[regime][fy];
  const slabBreakdown = computeTaxSlabs(taxableIncome, slabDefs);
  const baseTax = slabBreakdown.reduce((sum, s) => sum + s.taxInSlab, 0);

  const rebateLimit = REBATE_LIMIT[regime][fy];
  const afterRebate = taxableIncome <= rebateLimit ? 0 : baseTax;

  const cess = afterRebate * CESS_RATE;
  const totalTax = afterRebate + cess;
  const effectiveRate = gross > 0 ? (totalTax / gross) * 100 : 0;
  const rebateApplied = taxableIncome <= rebateLimit && baseTax > 0;

  return {
    gross,
    totalDeductions: regime === 'old' ? totalDeductions : NEW_REGIME_STD_DEDUCTION[fy],
    taxableIncome,
    slabBreakdown,
    baseTax,
    rebateApplied,
    afterRebate,
    cess,
    totalTax,
    effectiveRate,
  };
}

const DEFAULT_STATE = {
  regime: 'new',
  fy: 'FY 2025-26',
  grossIncome: '',
  deductions: {
    standardDeduction: '50000',
    section80C: '',
    section80D: '',
    hraExemption: '',
    otherDeductions: '',
  },
};

export default function IncomeTaxCalculator() {
  const [state, setState] = useState(DEFAULT_STATE);

  const setField = useCallback((key, value) => {
    setState(prev => ({ ...prev, [key]: value }));
  }, []);

  const setDeduction = useCallback((key, value) => {
    setState(prev => ({
      ...prev,
      deductions: { ...prev.deductions, [key]: value },
    }));
  }, []);

  const handleReset = () => setState(DEFAULT_STATE);

  const result = computeTax(state);

  return (
    <section id="income-tax-calculator" className="section section-alt">
      <div className="container">
        <div className="calc-wrapper">

          <div className="calc-header">
            <div className="section-tag">TOOLS / INCOME TAX CALCULATOR</div>
            <h2 className="section-heading" style={{ marginTop: '0.75rem' }}>
              Income Tax Calculator — FY 2024–25 &amp; FY 2025–26
            </h2>
            <p className="section-lead" style={{ marginTop: '0.75rem' }}>
              Estimate your income tax under the Old or New Regime with a full slab-by-slab
              breakdown, cess, deductions, and rebate u/s 87A — for both FY 2024–25 and FY 2025–26.
            </p>
          </div>

          <div className="calc-grid">

            <div className="calc-input-panel">
              <p className="calc-panel-title">Tax Details</p>

              <div className="regime-tabs">
                <button
                  type="button"
                  className={`regime-tab${state.regime === 'new' ? ' active' : ''}`}
                  onClick={() => setField('regime', 'new')}
                >
                  New Regime
                </button>
                <button
                  type="button"
                  className={`regime-tab${state.regime === 'old' ? ' active' : ''}`}
                  onClick={() => setField('regime', 'old')}
                >
                  Old Regime
                </button>
              </div>

              <div className="calc-field-group">
                <label className="calc-label">Financial Year</label>
                <select
                  className="calc-select"
                  value={state.fy}
                  onChange={e => setField('fy', e.target.value)}
                >
                  <option value="FY 2025-26">FY 2025–26 (AY 2026–27)</option>
                  <option value="FY 2024-25">FY 2024–25 (AY 2025–26)</option>
                </select>
              </div>

              <div className="calc-field-group">
                <label className="calc-label">Total Gross Income (₹)</label>
                <div className="calc-input-prefix">
                  <span>₹</span>
                  <input
                    type="number"
                    className="calc-input"
                    placeholder="0"
                    min="0"
                    value={state.grossIncome}
                    onChange={e => setField('grossIncome', e.target.value)}
                  />
                </div>
              </div>

              {state.regime === 'new' && (
                <div className="calc-info-note" style={{ marginBottom: '1rem' }}>
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} style={{ flexShrink: 0, marginTop: 1 }}>
                    <circle cx="12" cy="12" r="10" /><path d="M12 16v-4M12 8h.01" />
                  </svg>
                  <span>
                    <strong>Standard Deduction:</strong>{' '}
                    {formatINR(NEW_REGIME_STD_DEDUCTION[state.fy])} automatically applied
                    under the New Regime for {state.fy}.
                    No other deductions are available.
                  </span>
                </div>
              )}

              {state.regime === 'old' && (
                <>
                  <div className="calc-field-group">
                    <label className="calc-label">Standard Deduction (₹)</label>
                    <div className="calc-input-prefix">
                      <span>₹</span>
                      <input
                        type="number"
                        className="calc-input"
                        placeholder="50000"
                        min="0"
                        value={state.deductions.standardDeduction}
                        onChange={e => setDeduction('standardDeduction', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="calc-field-group">
                    <label className="calc-label">Section 80C (max ₹1,50,000)</label>
                    <div className="calc-input-prefix">
                      <span>₹</span>
                      <input
                        type="number"
                        className="calc-input"
                        placeholder="0"
                        min="0"
                        max="150000"
                        value={state.deductions.section80C}
                        onChange={e => setDeduction('section80C', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="calc-field-group">
                    <label className="calc-label">Section 80D — Medical Insurance (max ₹25,000)</label>
                    <div className="calc-input-prefix">
                      <span>₹</span>
                      <input
                        type="number"
                        className="calc-input"
                        placeholder="0"
                        min="0"
                        max="25000"
                        value={state.deductions.section80D}
                        onChange={e => setDeduction('section80D', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="calc-field-group">
                    <label className="calc-label">HRA Exemption (₹)</label>
                    <div className="calc-input-prefix">
                      <span>₹</span>
                      <input
                        type="number"
                        className="calc-input"
                        placeholder="0"
                        min="0"
                        value={state.deductions.hraExemption}
                        onChange={e => setDeduction('hraExemption', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="calc-field-group">
                    <label className="calc-label">Other Deductions (₹)</label>
                    <div className="calc-input-prefix">
                      <span>₹</span>
                      <input
                        type="number"
                        className="calc-input"
                        placeholder="0"
                        min="0"
                        value={state.deductions.otherDeductions}
                        onChange={e => setDeduction('otherDeductions', e.target.value)}
                      />
                    </div>
                  </div>
                </>
              )}

              <button type="button" className="calc-reset-btn" onClick={handleReset}>
                <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                Reset
              </button>
            </div>

            <div className="calc-result-panel">
              <div className="calc-result-card">
                <p className="calc-result-card-title">
                  Tax Breakdown — {state.regime === 'new' ? 'New' : 'Old'} Regime · {state.fy}
                </p>

                {result ? (
                  <>

                    <div className="result-row">
                      <span className="result-row-label">Gross Income</span>
                      <span className="result-row-value">{formatINR(result.gross)}</span>
                    </div>

                    <div className="result-row">
                      <span className="result-row-label">
                        {state.regime === 'new' ? 'Standard Deduction' : 'Total Deductions'}
                      </span>
                      <span className="result-row-value" style={{ color: 'var(--text-secondary)' }}>
                        − {formatINR(result.totalDeductions)}
                      </span>
                    </div>

                    <div className="result-row">
                      <span className="result-row-label">Net Taxable Income</span>
                      <span className="result-row-value">{formatINR(result.taxableIncome)}</span>
                    </div>

                    <div className="result-slab-list">
                      <p className="result-slab-title">Slab-wise Breakdown</p>
                      {result.slabBreakdown.map((slab, idx) => (
                        <div
                          key={idx}
                          className={`result-slab-item${slab.taxInSlab > 0 ? ' has-tax' : ''}`}
                        >
                          <span>{slabLabel(slab)}</span>
                          <span>{slab.taxInSlab > 0 ? formatINR(slab.taxInSlab) : '—'}</span>
                        </div>
                      ))}
                    </div>

                    <hr className="calc-divider" />

                    <div className="result-row">
                      <span className="result-row-label">Base Tax (before cess)</span>
                      <span className="result-row-value">{formatINR(result.baseTax)}</span>
                    </div>

                    {result.rebateApplied && (
                      <div className="result-row">
                        <span className="result-row-label">Rebate u/s 87A</span>
                        <span className="result-row-value" style={{ color: 'var(--color-forest-green)' }}>
                          − {formatINR(result.baseTax)}
                        </span>
                      </div>
                    )}

                    <div className="result-row tax">
                      <span className="result-row-label">Health &amp; Education Cess (4%)</span>
                      <span className="result-row-value">{formatINR(result.cess)}</span>
                    </div>

                    <div className="result-row total">
                      <span className="result-row-label">Total Tax Liability</span>
                      <span className="result-row-value">{formatINR(result.totalTax)}</span>
                    </div>

                    <div className="effective-rate-badge">
                      <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                      Effective Rate: {formatPct(result.effectiveRate)}
                    </div>

                    {result.rebateApplied && (
                      <p style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                        ✓ Rebate u/s 87A applied — your net taxable income ({formatINR(result.taxableIncome)}) is within
                        the rebate limit. No tax payable.
                      </p>
                    )}
                  </>
                ) : (
                  <div className="calc-empty-state">
                    <svg width="40" height="40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="16" y1="13" x2="8" y2="13" />
                      <line x1="16" y1="17" x2="8" y2="17" />
                      <polyline points="10 9 9 9 8 9" />
                    </svg>
                    <p>Enter your gross income above to compute tax liability.</p>
                  </div>
                )}
              </div>

              <div className="calc-disclaimer">
                <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>
                  Estimates only. Final liability depends on actual documents, exemptions, and
                  professional verification. Surcharge applicable for incomes above ₹50L is not
                  included. Consult a qualified tax consultant for precise computation.
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
