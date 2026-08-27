'use client';
import { useState } from 'react';
export default function BookingForm() {
  const [formData, setFormData] = useState({ fullName:'', countryCode:'+91', contactNumber:'', email:'', dateOfTravel:'', numberOfPeople:1, hotelCategory:'Deluxe', numberOfChildren:0 });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const e = {};
    if (!formData.fullName.trim()) e.fullName = 'Full name required';
    if (!/^\d{7,15}$/.test(formData.contactNumber)) e.contactNumber = 'Enter valid 7-15 digit number';
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) e.email = 'Valid email required';
    if (!formData.dateOfTravel || new Date(formData.dateOfTravel) <= new Date(new Date().setHours(0,0,0,0))) e.dateOfTravel = 'Travel date must be future date';
    if (formData.numberOfPeople < 1) e.numberOfPeople = 'Min 1 person';
    if (formData.numberOfChildren < 0) e.numberOfChildren = 'Cannot be negative';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(p => ({ ...p, [name]: name.includes('number') || name.includes('Children') ? parseInt(value)||0 : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError(''); setSuccess(false);
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/enquiry', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(formData) });
      const data = await res.json();
      if (res.ok && data.success) { setSuccess(true); setFormData({ fullName:'', countryCode:'+91', contactNumber:'', email:'', dateOfTravel:'', numberOfPeople:1, hotelCategory:'Deluxe', numberOfChildren:0 }); }
      else setApiError(data.message || 'Submission failed');
    } catch { setApiError('Something went wrong. Please try again.'); }
    setLoading(false);
  };

  if (success) return (
    <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center">
      <div className="text-4xl">✓</div>
      <h3 className="mt-3 font-bold text-xl">Enquiry submitted successfully</h3>
      <p className="text-zinc-600 mt-2">Our travel expert will contact you within 24 hours.</p>
      <button onClick={()=>setSuccess(false)} className="mt-5 bg-zinc-900 text-white px-6 py-2 rounded-full">Submit Another</button>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-[1.5rem] border shadow-sm space-y-4">
      <h3 className="font-bold text-xl">Plan Your Trip</h3>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="text-sm font-medium">Full Name *</label><input name="fullName" value={formData.fullName} onChange={handleChange} className="w-full mt-1 border rounded-xl px-4 py-2.5" placeholder="John Doe"/>{errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}</div>
        <div><label className="text-sm font-medium">Email *</label><input name="email" value={formData.email} onChange={handleChange} className="w-full mt-1 border rounded-xl px-4 py-2.5" placeholder="john@example.com"/>{errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}</div>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        <div><label className="text-sm font-medium">Code</label><select name="countryCode" value={formData.countryCode} onChange={handleChange} className="w-full mt-1 border rounded-xl px-4 py-2.5"><option>+91</option><option>+254</option><option>+94</option><option>+84</option><option>+255</option><option>+354</option></select></div>
        <div className="md:col-span-2"><label className="text-sm font-medium">Contact Number *</label><input name="contactNumber" value={formData.contactNumber} onChange={handleChange} className="w-full mt-1 border rounded-xl px-4 py-2.5" placeholder="9876543210"/>{errors.contactNumber && <p className="text-red-500 text-xs mt-1">{errors.contactNumber}</p>}</div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="text-sm font-medium">Date of Travel *</label><input type="date" name="dateOfTravel" value={formData.dateOfTravel} onChange={handleChange} className="w-full mt-1 border rounded-xl px-4 py-2.5"/>{errors.dateOfTravel && <p className="text-red-500 text-xs mt-1">{errors.dateOfTravel}</p>}</div>
        <div><label className="text-sm font-medium">Hotel Category *</label><select name="hotelCategory" value={formData.hotelCategory} onChange={handleChange} className="w-full mt-1 border rounded-xl px-4 py-2.5"><option>Standard</option><option>Deluxe</option><option>Luxury</option></select></div>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        <div><label className="text-sm font-medium">Number of People *</label><input type="number" min="1" name="numberOfPeople" value={formData.numberOfPeople} onChange={handleChange} className="w-full mt-1 border rounded-xl px-4 py-2.5"/>{errors.numberOfPeople && <p className="text-red-500 text-xs mt-1">{errors.numberOfPeople}</p>}</div>
        <div><label className="text-sm font-medium">Number of Children</label><input type="number" min="0" name="numberOfChildren" value={formData.numberOfChildren} onChange={handleChange} className="w-full mt-1 border rounded-xl px-4 py-2.5"/>{errors.numberOfChildren && <p className="text-red-500 text-xs mt-1">{errors.numberOfChildren}</p>}</div>
      </div>
      {apiError && <p className="text-red-600 bg-red-50 p-3 rounded-xl text-sm">{apiError}</p>}
      <button disabled={loading} className="w-full bg-zinc-900 disabled:opacity-50 text-white py-3 rounded-full font-medium">{loading ? 'Submitting...' : 'Submit Enquiry'}</button>
    </form>
  );
}
