import React, { useId, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import CustomSelect from './CustomSelect';

const AuditForm = ({ isPopup = false }) => {
  const id = useId(); // the form can be on the page twice (page and popup)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    businessType: '',
    message: '',
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [responseMsg, setResponseMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (val) => {
    setFormData((prev) => ({ ...prev, businessType: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setResponseMsg('');

    try {
      const apiUrl = import.meta.env.VITE_API_URL || '';
      const endpoint = `${apiUrl}/api/contact`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          name: `${formData.firstName} ${formData.lastName}`.trim(),
          email: formData.email,
          phone: formData.phone,
          company: formData.businessType,
          businessType: formData.businessType,
          message: formData.message,
          location: isPopup ? 'Popup Audit Form' : 'Free Audit Page',
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setResponseMsg(data.message || 'Thank you! Your request has been submitted.');
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          businessType: '',
          message: '',
        });
      } else {
        setStatus('error');
        setResponseMsg(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error('Submission error:', err);
      setStatus('error');
      setResponseMsg('Unable to connect to server. Please check your connection or try again later.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {status === 'success' && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-start gap-2.5">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-xs">Submission Successful!</p>
            <p className="text-[11px] mt-0.5">{responseMsg}</p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="text-[11px] font-bold text-emerald-700 underline mt-1 inline-block cursor-pointer"
            >
              Send another message
            </button>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex items-start gap-2.5">
          <AlertCircle size={18} className="text-rose-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-xs">Submission Failed</p>
            <p className="text-[11px] mt-0.5">{responseMsg}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${id}-firstName`} className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1">FIRST NAME</label>
          <input
            type="text"
            id={`${id}-firstName`}
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Rahul"
            required
            className="w-full px-3 py-2 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange/10 focus:border-brand-orange transition-all font-medium text-xs text-brand-dark placeholder:text-gray-500"
          />
        </div>
        <div>
          <label htmlFor={`${id}-lastName`} className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1">LAST NAME</label>
          <input
            type="text"
            id={`${id}-lastName`}
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Sharma"
            required
            className="w-full px-3 py-2 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange/10 focus:border-brand-orange transition-all font-medium text-xs text-brand-dark placeholder:text-gray-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${id}-email`} className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1">EMAIL</label>
          <input
            type="email"
            id={`${id}-email`}
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="rahul@company.com"
            required
            className="w-full px-3 py-2 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange/10 focus:border-brand-orange transition-all font-medium text-xs text-brand-dark placeholder:text-gray-500"
          />
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1">PHONE NUMBER</label>
          <input
            type="tel"
            id={`${id}-phone`}
            name="phone"
            value={formData.phone}
            onChange={(e) => {
              // Accept pasted or autofilled numbers such as "+91 98765 43210" and "098765 43210".
              const digits = e.target.value.replace(/\D/g, '').replace(/^(?:0091|91|0)(?=\d{10}$)/, '');
              const val = digits.slice(0, /^(?:0|91)/.test(digits) ? 14 : 10);
              setFormData((prev) => ({ ...prev, phone: val }));
            }}
            placeholder="9876543210"
            required
            pattern="[0-9]{10}"
            title="Please enter a valid 10-digit phone number"
            className="w-full px-3 py-2 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange/10 focus:border-brand-orange transition-all font-medium text-xs text-brand-dark placeholder:text-gray-500"
          />
        </div>
      </div>

      <div className="relative">
        <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1">BUSINESS TYPE</label>
        <CustomSelect
          name="businessType"
          value={formData.businessType}
          onChange={handleSelectChange}
          options={[
            "Startup / New Business",
            "Established Brand",
            "E-commerce Store",
            "Local Service Business",
            "Manufacturing / B2B"
          ]}
          placeholder="Select Business Type"
        />
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1">WHAT DO YOU NEED HELP WITH?</label>
        <textarea
          id={`${id}-message`}
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="2"
          placeholder="Tell us your biggest challenge..."
          required
          className="w-full px-3 py-2 bg-gray-50/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange/10 focus:border-brand-orange transition-all font-medium text-xs text-brand-dark placeholder:text-gray-500 resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full py-3 bg-brand-orange-button text-white rounded-full font-bold text-xs hover:bg-brand-orange-text hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:hover:scale-100 disabled:cursor-not-allowed transition-all duration-300 shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer mt-1"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send Message <ArrowRight size={16} />
          </>
        )}
      </button>
    </form>
  );
};

export default AuditForm;
