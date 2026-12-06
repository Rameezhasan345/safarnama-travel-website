import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Calendar, Users, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { destinations } from '../data/destinationsData';

export default function BookingForm() {
  const [searchParams] = useSearchParams();
  const initialDestId = searchParams.get('destination') || destinations[0].id;

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    destinationId: initialDestId,
    travelDate: '',
    travelers: 2,
    packageTier: 'standard',
    notes: '',
  });

  const [errors, setErrors] = useState({});
  const [submittedBooking, setSubmittedBooking] = useState(null);

  useEffect(() => {
    const paramDest = searchParams.get('destination');
    if (paramDest && destinations.some((d) => d.id === paramDest)) {
      setFormData((prev) => ({ ...prev, destinationId: paramDest }));
    }
  }, [searchParams]);

  const selectedDestination =
    destinations.find((d) => d.id === formData.destinationId) || destinations[0];

  const tierMultiplier =
    formData.packageTier === 'luxury' ? 1.35 : formData.packageTier === 'comfort' ? 1.15 : 1;

  const totalPrice = Math.round(
    selectedDestination.price * formData.travelers * tierMultiplier
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'travelers' ? Math.max(1, Number(value)) : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Please enter your full name (at least 3 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      newErrors.phone = 'Please enter a valid contact phone number.';
    }
    if (!formData.travelDate) {
      newErrors.travelDate = 'Please select your preferred departure date.';
    }
    if (formData.travelers < 1 || formData.travelers > 20) {
      newErrors.travelers = 'Number of travelers must be between 1 and 20.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const referenceCode = `SFN-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedBooking({
      ...formData,
      destinationName: selectedDestination.name,
      totalPrice,
      referenceCode,
    });
  };

  if (submittedBooking) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <span className="px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider">
            Booking Reference: {submittedBooking.referenceCode}
          </span>
          <h1 className="font-serif text-3xl font-bold text-slate-900 mt-4 mb-2">
            Your Safarnama is Reserved!
          </h1>
          <p className="text-slate-600 text-sm mb-8">
            Thank you, <span className="font-semibold text-slate-900">{submittedBooking.fullName}</span>.
            We have prepared your itinerary confirmation for{' '}
            <span className="font-semibold text-brand-700">{submittedBooking.destinationName}</span>.
          </p>

          <div className="bg-slate-50 rounded-2xl p-5 text-left text-sm space-y-2.5 border border-slate-200/80 mb-8">
            <div className="flex justify-between">
              <span className="text-slate-500">Destination</span>
              <span className="font-semibold text-slate-900">{submittedBooking.destinationName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Departure Date</span>
              <span className="font-semibold text-slate-900">{submittedBooking.travelDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Travelers</span>
              <span className="font-semibold text-slate-900">{submittedBooking.travelers} Guest(s)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Package Tier</span>
              <span className="font-semibold text-slate-900 capitalize">{submittedBooking.packageTier}</span>
            </div>
            <div className="flex justify-between pt-2.5 border-t border-slate-200 text-base">
              <span className="font-semibold text-slate-800">Estimated Total</span>
              <span className="font-bold text-brand-700">${submittedBooking.totalPrice}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => setSubmittedBooking(null)}
              className="px-6 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Book Another Trip
            </button>
            <Link
              to="/destinations"
              className="px-6 py-3 rounded-xl bg-brand-700 text-white text-sm font-semibold hover:bg-brand-800"
            >
              Explore More Destinations
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-700">
          Reservation Desk
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
          Book Your Journey
        </h1>
        <p className="text-slate-600 mt-2 text-sm sm:text-base">
          Customize your travel dates, group size, and comfort tier with live fare calculation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Form Column */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="e.g. Ayesha Siddiqui"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
                  errors.fullName ? 'border-rose-500 bg-rose-50/40' : 'border-slate-200 focus:border-brand-600'
                }`}
              />
              {errors.fullName && (
                <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ayesha@example.com"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
                  errors.email ? 'border-rose-500 bg-rose-50/40' : 'border-slate-200 focus:border-brand-600'
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+92 300 1234567"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
                  errors.phone ? 'border-rose-500 bg-rose-50/40' : 'border-slate-200 focus:border-brand-600'
                }`}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Select Destination *
              </label>
              <select
                name="destinationId"
                value={formData.destinationId}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-brand-600"
              >
                {destinations.map((dest) => (
                  <option key={dest.id} value={dest.id}>
                    {dest.name} (${dest.price}/person)
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Departure Date *
              </label>
              <div className="relative">
                <input
                  type="date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleChange}
                  className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none ${
                    errors.travelDate ? 'border-rose-500 bg-rose-50/40' : 'border-slate-200 focus:border-brand-600'
                  }`}
                />
              </div>
              {errors.travelDate && (
                <p className="mt-1.5 text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.travelDate}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Number of Travelers *
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setFormData((p) => ({ ...p, travelers: Math.max(1, p.travelers - 1) }))
                  }
                  className="w-10 h-10 rounded-xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                >
                  -
                </button>
                <input
                  type="number"
                  name="travelers"
                  min="1"
                  max="20"
                  value={formData.travelers}
                  onChange={handleChange}
                  className="w-full text-center py-2.5 rounded-xl border border-slate-200 text-sm font-semibold"
                />
                <button
                  type="button"
                  onClick={() =>
                    setFormData((p) => ({ ...p, travelers: Math.min(20, p.travelers + 1) }))
                  }
                  className="w-10 h-10 rounded-xl border border-slate-200 font-bold text-slate-700 hover:bg-slate-100"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Package Tier Selection */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-2">
              Experience Tier
            </label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'standard', label: 'Standard', desc: '3-Star Stays (1x)' },
                { id: 'comfort', label: 'Comfort', desc: '4-Star Boutique (+15%)' },
                { id: 'luxury', label: 'Luxury', desc: '5-Star Heritage (+35%)' },
              ].map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, packageTier: tier.id }))}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    formData.packageTier === tier.id
                      ? 'border-brand-600 bg-brand-50/70 ring-1 ring-brand-600'
                      : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm font-bold text-slate-900">{tier.label}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{tier.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Special Requests (Optional)
            </label>
            <textarea
              name="notes"
              rows="3"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Dietary preferences, airport pickup notes, or room requests..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm shadow-md transition-colors"
          >
            Confirm Reservation (${totalPrice})
          </button>
        </form>

        {/* Live Summary Sidebar */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-md">
            <img
              src={selectedDestination.image}
              alt={selectedDestination.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-700">
                  Live Trip Summary
                </span>
                <span className="text-xs text-slate-500">{selectedDestination.duration}</span>
              </div>

              <h3 className="font-serif text-2xl font-bold text-slate-900">
                {selectedDestination.name}
              </h3>

              <div className="space-y-2.5 text-sm border-y border-slate-100 py-4">
                <div className="flex justify-between text-slate-600">
                  <span>Base Price</span>
                  <span>${selectedDestination.price} / person</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-brand-600" /> Travelers
                  </span>
                  <span>{formData.travelers} Guest(s)</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-brand-600" /> Tier Multiplier
                  </span>
                  <span className="capitalize">
                    {formData.packageTier} ({tierMultiplier}x)
                  </span>
                </div>
                {formData.travelDate && (
                  <div className="flex justify-between text-slate-600">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-brand-600" /> Departure
                    </span>
                    <span>{formData.travelDate}</span>
                  </div>
                )}
              </div>

              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-slate-700">Total Estimated Fare</span>
                <span className="text-3xl font-bold text-brand-700">${totalPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
