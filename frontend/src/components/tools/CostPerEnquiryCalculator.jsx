import { useState } from 'react';
import { trackToolUse } from '../../utils/analytics';

const inr = (n) => (Number.isFinite(n) ? `₹${Math.round(n).toLocaleString('en-IN')}` : '—');

const DEFAULT_CHANNELS = [
  { name: 'IndiaMART / marketplaces', spend: 0, enquiries: 0 },
  { name: 'Google Ads', spend: 0, enquiries: 0 },
  { name: 'SEO / own website', spend: 0, enquiries: 0 },
  { name: 'Other (trade shows, LinkedIn…)', spend: 0, enquiries: 0 },
];

const Field = ({ label, value, onChange, prefix }) => (
  <label className="block">
    <span className="block text-xs font-semibold text-gray-500 mb-1">{label}</span>
    <div className="flex items-center bg-brand-offwhite border border-gray-200 rounded-xl px-3 focus-within:border-brand-orange">
      {prefix && <span className="text-gray-400 text-sm mr-1">{prefix}</span>}
      <input
        type="number"
        min="0"
        inputMode="numeric"
        value={value || ''}
        placeholder="0"
        onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))}
        className="w-full py-2.5 bg-transparent text-sm text-brand-dark focus:outline-none"
      />
    </div>
  </label>
);

// Cost per enquiry = monthly spend / monthly enquiries, per channel.
// Uses only the numbers the visitor enters: no built-in benchmarks or projections.
const CostPerEnquiryCalculator = () => {
  const [channels, setChannels] = useState(DEFAULT_CHANNELS);
  const [winRate, setWinRate] = useState(10);
  const [orderValue, setOrderValue] = useState(200000);

  const update = (i, key, value) => {
    setChannels((prev) => prev.map((c, idx) => (idx === i ? { ...c, [key]: value } : c)));
    trackToolUse('Cost per enquiry calculator', { field: key });
  };

  const rows = channels.map((c) => {
    const cpe = c.enquiries > 0 ? c.spend / c.enquiries : NaN;
    const orders = c.enquiries * (winRate / 100);
    const cpo = orders > 0 ? c.spend / orders : NaN;
    const roas = c.spend > 0 ? (orders * orderValue) / c.spend : NaN;
    return { ...c, cpe, cpo, roas };
  });
  const total = rows.reduce((a, r) => ({ spend: a.spend + r.spend, enquiries: a.enquiries + r.enquiries }), { spend: 0, enquiries: 0 });
  const totalCpe = total.enquiries > 0 ? total.spend / total.enquiries : NaN;
  const best = rows.filter((r) => Number.isFinite(r.cpe)).sort((a, b) => a.cpe - b.cpe)[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <h2 className="text-lg font-bold text-brand-dark font-heading">Your monthly numbers</h2>
        {channels.map((c, i) => (
          <fieldset key={c.name} className="grid grid-cols-2 gap-3">
            <legend className="col-span-2 text-sm font-bold text-brand-dark mb-2">{c.name}</legend>
            <Field label="Monthly spend" prefix="₹" value={c.spend} onChange={(v) => update(i, 'spend', v)} />
            <Field label="Enquiries per month" value={c.enquiries} onChange={(v) => update(i, 'enquiries', v)} />
          </fieldset>
        ))}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
          <Field label="Enquiry-to-order rate (%)" value={winRate} onChange={(v) => setWinRate(Math.min(100, v))} />
          <Field label="Average order value" prefix="₹" value={orderValue} onChange={setOrderValue} />
        </div>
        <p className="text-xs text-gray-400">
          Include everything you pay for a channel: subscription or ad spend, agency fees and the staff time spent on it.
        </p>
      </div>

      <div className="bg-brand-dark text-white rounded-3xl p-6 sm:p-8 shadow-xl" aria-live="polite">
        <h2 className="text-lg font-bold font-heading mb-6">Your results</h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="p-4 bg-gray-900 rounded-2xl">
            <div className="text-xs text-gray-400">Blended cost per enquiry</div>
            <div className="text-2xl font-black mt-1">{inr(totalCpe)}</div>
          </div>
          <div className="p-4 bg-gray-900 rounded-2xl">
            <div className="text-xs text-gray-400">Cheapest channel</div>
            <div className="text-base font-bold mt-1">{best ? best.name : '—'}</div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-gray-400 text-left">
                <th className="py-2 pr-2 font-semibold">Channel</th>
                <th className="py-2 pr-2 font-semibold">Per enquiry</th>
                <th className="py-2 pr-2 font-semibold">Per order</th>
                <th className="py-2 font-semibold">Return on spend</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.name} className="border-t border-gray-800">
                  <td className="py-2 pr-2 text-gray-300">{r.name}</td>
                  <td className="py-2 pr-2 font-bold">{inr(r.cpe)}</td>
                  <td className="py-2 pr-2">{inr(r.cpo)}</td>
                  <td className="py-2">{Number.isFinite(r.roas) ? `${r.roas.toFixed(1)}×` : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-400 mt-6 leading-relaxed">
          Return on spend = (enquiries × order rate × average order value) ÷ spend. It shows order value, not profit.
        </p>
      </div>
    </div>
  );
};

export default CostPerEnquiryCalculator;
