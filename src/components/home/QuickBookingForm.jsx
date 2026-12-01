import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const TABS = ['Airport', 'Local', 'Outstation'];
const CAB_OPTIONS = ['Sedan', 'SUV/MPV', 'Innova Crysta', 'Tempo Traveller'];
const LOCAL_PACKAGES = ['8 hr/80 km', '12 hr/120 km'];
const WA_NUMBER = '919000000001';

function mapFleetCabToHeroOption(cabName) {
  if (!cabName) return '';
  if (CAB_OPTIONS.includes(cabName)) return cabName;
  if (/dzire|etios/i.test(cabName)) return 'Sedan';
  if (/ertiga|innova$/i.test(cabName)) return 'SUV/MPV';
  if (/crysta/i.test(cabName)) return 'Innova Crysta';
  if (/urbania|traveller/i.test(cabName)) return 'Tempo Traveller';
  return '';
}

const inputBaseClass =
  'w-full min-h-[44px] rounded-xl border border-[#D8D4C8] bg-white px-3.5 py-2.5 text-[16px] leading-snug text-[#111214] placeholder:text-[#5F6368] focus:outline-none focus:ring-2 focus:ring-[#FFC400] focus:border-[#111214] transition-colors';

const inputErrorClass = 'border-[#D93025] focus:ring-[#D93025]/30 focus:border-[#D93025]';

export default function QuickBookingForm({ selectedCab }) {
  const [activeTab, setActiveTab] = useState('Airport');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    shouldUnregister: false,
    defaultValues: {
      airportDirection: 'To airport',
      localPackage: '8 hr/80 km',
      cabType: 'Sedan',
      address: '',
      pickup: '',
      destination: '',
      date: '',
      startDate: '',
      returnDate: '',
      time: '',
      name: '',
      mobile: '',
    },
  });

  useEffect(() => {
    const mapped = mapFleetCabToHeroOption(selectedCab);
    if (mapped) {
      setValue('cabType', mapped, { shouldValidate: true });
    }
  }, [selectedCab, setValue]);

  const dateVal = watch('date');
  const startDateVal = watch('startDate');
  const todayStr = new Date().toISOString().split('T')[0];

  const validateFutureTime = (timeVal) => {
    if (!timeVal) return 'Time is required';
    const targetDate = activeTab === 'Outstation' ? startDateVal : dateVal;
    if (!targetDate) return true;
    const chosen = new Date(`${targetDate}T${timeVal}`);
    if (Number.isNaN(chosen.getTime())) return 'Enter a valid date and time';
    if (chosen.getTime() <= Date.now()) {
      return 'Please choose a future date and time';
    }
    return true;
  };

  const onSubmit = (data) => {
    const details = [`Hello MetroDrive Taxi, I need a cab:`, `Trip Type: ${activeTab}`];

    if (activeTab === 'Airport') {
      details.push(`Direction: ${data.airportDirection}`);
      details.push(`Address: ${data.address}`);
      details.push(`Date: ${data.date}`);
      details.push(`Time: ${data.time}`);
    } else if (activeTab === 'Local') {
      details.push(`Pickup: ${data.pickup}`);
      details.push(`Package: ${data.localPackage}`);
      details.push(`Date: ${data.date}`);
      details.push(`Time: ${data.time}`);
    } else {
      details.push(`Pickup: ${data.pickup}`);
      details.push(`Destination: ${data.destination}`);
      details.push(`Start Date: ${data.startDate}`);
      details.push(`Return Date: ${data.returnDate}`);
      details.push(`Time: ${data.time}`);
    }

    details.push(`Cab Type: ${data.cabType}`);
    details.push(`Name: ${data.name}`);
    details.push(`Mobile: ${data.mobile}`);

    const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(details.join('\n'))}`;
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    toast.success('Request sent on WhatsApp, we will confirm');
  };

  return (
    <div
      id="book-form"
      className="rounded-[16px] bg-white text-[#111214] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden scroll-mt-24"
    >
      {/* Thin black and yellow checker strip along the top */}
      <div className="checker-strip" aria-hidden="true" />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-['Poppins',sans-serif] text-xl font-bold text-[#111214]">
            Book your cab
          </h2>
        </div>

        {/* Tabs: Airport | Local | Outstation */}
        <div
          className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#F3F1EA] p-1"
          role="tablist"
          aria-label="Trip type"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`min-h-[44px] rounded-lg px-2 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFC400] ${
                  isActive
                    ? 'bg-[#FFC400] text-[#111214] shadow-sm'
                    : 'text-[#5F6368] hover:text-[#111214]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {/* AIRPORT TAB FIELDS */}
          {activeTab === 'Airport' && (
            <>
              <div className="sm:col-span-2">
                <label htmlFor="hero-direction" className="block text-xs font-semibold text-[#111214] mb-1">
                  Direction
                </label>
                <select
                  id="hero-direction"
                  aria-invalid={!!errors.airportDirection}
                  aria-describedby={errors.airportDirection ? 'err-direction' : undefined}
                  className={`${inputBaseClass} ${errors.airportDirection ? inputErrorClass : ''}`}
                  {...register('airportDirection', { required: 'Direction is required' })}
                >
                  <option value="To airport">To airport</option>
                  <option value="From airport">From airport</option>
                </select>
                {errors.airportDirection && (
                  <p id="err-direction" role="alert" className="mt-1 text-xs text-[#D93025]">
                    {errors.airportDirection.message}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="hero-address" className="block text-xs font-semibold text-[#111214] mb-1">
                  Address
                </label>
                <input
                  id="hero-address"
                  type="text"
                  placeholder="Area or street in Bengaluru"
                  aria-invalid={!!errors.address}
                  aria-describedby={errors.address ? 'err-address' : undefined}
                  className={`${inputBaseClass} ${errors.address ? inputErrorClass : ''}`}
                  {...register('address', {
                    validate: (v) => (activeTab !== 'Airport' || v.trim().length > 0 ? true : 'Address is required'),
                  })}
                />
                {errors.address && (
                  <p id="err-address" role="alert" className="mt-1 text-xs text-[#D93025]">
                    {errors.address.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* LOCAL TAB FIELDS */}
          {activeTab === 'Local' && (
            <>
              <div>
                <label htmlFor="hero-local-pickup" className="block text-xs font-semibold text-[#111214] mb-1">
                  Pickup
                </label>
                <input
                  id="hero-local-pickup"
                  type="text"
                  placeholder="Pickup address"
                  aria-invalid={!!errors.pickup}
                  aria-describedby={errors.pickup ? 'err-pickup' : undefined}
                  className={`${inputBaseClass} ${errors.pickup ? inputErrorClass : ''}`}
                  {...register('pickup', {
                    validate: (v) => (activeTab === 'Airport' || v.trim().length > 0 ? true : 'Pickup is required'),
                  })}
                />
                {errors.pickup && (
                  <p id="err-pickup" role="alert" className="mt-1 text-xs text-[#D93025]">
                    {errors.pickup.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="hero-package" className="block text-xs font-semibold text-[#111214] mb-1">
                  Package
                </label>
                <select
                  id="hero-package"
                  aria-invalid={!!errors.localPackage}
                  aria-describedby={errors.localPackage ? 'err-package' : undefined}
                  className={`${inputBaseClass} ${errors.localPackage ? inputErrorClass : ''}`}
                  {...register('localPackage', { required: 'Package is required' })}
                >
                  {LOCAL_PACKAGES.map((pkg) => (
                    <option key={pkg} value={pkg}>
                      {pkg}
                    </option>
                  ))}
                </select>
                {errors.localPackage && (
                  <p id="err-package" role="alert" className="mt-1 text-xs text-[#D93025]">
                    {errors.localPackage.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* OUTSTATION TAB FIELDS */}
          {activeTab === 'Outstation' && (
            <>
              <div>
                <label htmlFor="hero-out-pickup" className="block text-xs font-semibold text-[#111214] mb-1">
                  Pickup
                </label>
                <input
                  id="hero-out-pickup"
                  type="text"
                  placeholder="Pickup in Bengaluru"
                  aria-invalid={!!errors.pickup}
                  aria-describedby={errors.pickup ? 'err-pickup' : undefined}
                  className={`${inputBaseClass} ${errors.pickup ? inputErrorClass : ''}`}
                  {...register('pickup', {
                    validate: (v) => (activeTab === 'Airport' || v.trim().length > 0 ? true : 'Pickup is required'),
                  })}
                />
                {errors.pickup && (
                  <p id="err-pickup" role="alert" className="mt-1 text-xs text-[#D93025]">
                    {errors.pickup.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="hero-destination" className="block text-xs font-semibold text-[#111214] mb-1">
                  Destination
                </label>
                <input
                  id="hero-destination"
                  type="text"
                  placeholder="e.g. Mysuru, Coorg"
                  aria-invalid={!!errors.destination}
                  aria-describedby={errors.destination ? 'err-destination' : undefined}
                  className={`${inputBaseClass} ${errors.destination ? inputErrorClass : ''}`}
                  {...register('destination', {
                    validate: (v) =>
                      activeTab !== 'Outstation' || v.trim().length > 0 ? true : 'Destination is required',
                  })}
                />
                {errors.destination && (
                  <p id="err-destination" role="alert" className="mt-1 text-xs text-[#D93025]">
                    {errors.destination.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="hero-start-date" className="block text-xs font-semibold text-[#111214] mb-1">
                  Start date
                </label>
                <input
                  id="hero-start-date"
                  type="date"
                  min={todayStr}
                  aria-invalid={!!errors.startDate}
                  aria-describedby={errors.startDate ? 'err-startDate' : undefined}
                  className={`${inputBaseClass} ${errors.startDate ? inputErrorClass : ''}`}
                  {...register('startDate', {
                    validate: (v) => {
                      if (activeTab !== 'Outstation') return true;
                      if (!v) return 'Start date is required';
                      if (v < todayStr) return 'Start date must be today or later';
                      return true;
                    },
                  })}
                />
                {errors.startDate && (
                  <p id="err-startDate" role="alert" className="mt-1 text-xs text-[#D93025]">
                    {errors.startDate.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="hero-return-date" className="block text-xs font-semibold text-[#111214] mb-1">
                  Return date
                </label>
                <input
                  id="hero-return-date"
                  type="date"
                  min={startDateVal || todayStr}
                  aria-invalid={!!errors.returnDate}
                  aria-describedby={errors.returnDate ? 'err-returnDate' : undefined}
                  className={`${inputBaseClass} ${errors.returnDate ? inputErrorClass : ''}`}
                  {...register('returnDate', {
                    validate: (v) => {
                      if (activeTab !== 'Outstation') return true;
                      if (!v) return 'Return date is required';
                      if (startDateVal && v < startDateVal) return 'Return date must be on or after start date';
                      return true;
                    },
                  })}
                />
                {errors.returnDate && (
                  <p id="err-returnDate" role="alert" className="mt-1 text-xs text-[#D93025]">
                    {errors.returnDate.message}
                  </p>
                )}
              </div>
            </>
          )}

          {/* DATE (Airport & Local) */}
          {activeTab !== 'Outstation' && (
            <div>
              <label htmlFor="hero-date" className="block text-xs font-semibold text-[#111214] mb-1">
                Date
              </label>
              <input
                id="hero-date"
                type="date"
                min={todayStr}
                aria-invalid={!!errors.date}
                aria-describedby={errors.date ? 'err-date' : undefined}
                className={`${inputBaseClass} ${errors.date ? inputErrorClass : ''}`}
                {...register('date', {
                  validate: (v) => {
                    if (activeTab === 'Outstation') return true;
                    if (!v) return 'Date is required';
                    if (v < todayStr) return 'Date must be today or later';
                    return true;
                  },
                })}
              />
              {errors.date && (
                <p id="err-date" role="alert" className="mt-1 text-xs text-[#D93025]">
                  {errors.date.message}
                </p>
              )}
            </div>
          )}

          {/* TIME (All tabs) */}
          <div className={activeTab === 'Outstation' ? 'sm:col-span-2' : ''}>
            <label htmlFor="hero-time" className="block text-xs font-semibold text-[#111214] mb-1">
              Time
            </label>
            <input
              id="hero-time"
              type="time"
              aria-invalid={!!errors.time}
              aria-describedby={errors.time ? 'err-time' : undefined}
              className={`${inputBaseClass} ${errors.time ? inputErrorClass : ''}`}
              {...register('time', { validate: validateFutureTime })}
            />
            {errors.time && (
              <p id="err-time" role="alert" className="mt-1 text-xs text-[#D93025]">
                {errors.time.message}
              </p>
            )}
          </div>

          {/* ALL TABS: Cab Type */}
          <div className="sm:col-span-2">
            <label htmlFor="hero-cab" className="block text-xs font-semibold text-[#111214] mb-1">
              Cab type
            </label>
            <select
              id="hero-cab"
              aria-invalid={!!errors.cabType}
              aria-describedby={errors.cabType ? 'err-cab' : undefined}
              className={`${inputBaseClass} ${errors.cabType ? inputErrorClass : ''}`}
              {...register('cabType', { required: 'Cab type is required' })}
            >
              {CAB_OPTIONS.map((cab) => (
                <option key={cab} value={cab}>
                  {cab}
                </option>
              ))}
            </select>
            {errors.cabType && (
              <p id="err-cab" role="alert" className="mt-1 text-xs text-[#D93025]">
                {errors.cabType.message}
              </p>
            )}
          </div>

          {/* ALL TABS: Name */}
          <div>
            <label htmlFor="hero-name" className="block text-xs font-semibold text-[#111214] mb-1">
              Name
            </label>
            <input
              id="hero-name"
              type="text"
              placeholder="Your name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'err-name' : undefined}
              className={`${inputBaseClass} ${errors.name ? inputErrorClass : ''}`}
              {...register('name', {
                required: 'Name is required',
                minLength: { value: 2, message: 'Enter at least 2 characters' },
              })}
            />
            {errors.name && (
              <p id="err-name" role="alert" className="mt-1 text-xs text-[#D93025]">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* ALL TABS: Mobile number */}
          <div>
            <label htmlFor="hero-mobile" className="block text-xs font-semibold text-[#111214] mb-1">
              Mobile number
            </label>
            <input
              id="hero-mobile"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="10-digit mobile"
              aria-invalid={!!errors.mobile}
              aria-describedby={errors.mobile ? 'err-mobile' : undefined}
              className={`${inputBaseClass} ${errors.mobile ? inputErrorClass : ''}`}
              {...register('mobile', {
                required: 'Mobile number is required',
                pattern: {
                  value: /^[6-9]\d{9}$/,
                  message: 'Enter a valid 10-digit Indian mobile number',
                },
              })}
            />
            {errors.mobile && (
              <p id="err-mobile" role="alert" className="mt-1 text-xs text-[#D93025]">
                {errors.mobile.message}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="w-full min-h-[48px] rounded-xl bg-[#FFC400] hover:bg-[#E5B000] text-[#111214] font-bold text-sm sm:text-base px-5 py-3 flex items-center justify-center gap-2 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#111214] focus:ring-offset-2"
        >
          <FaWhatsapp size={18} />
          Get fare on WhatsApp
        </button>

        <p className="text-xs text-[#5F6368] text-center leading-relaxed">
          Toll, parking and permit charges are extra. We confirm your cab on WhatsApp.
        </p>

        {submittedUrl && (
          <div
            role="status"
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-900"
          >
            <span className="flex items-center gap-1.5 font-medium">
              <CheckCircle2 size={15} className="text-[#1E8E3E] shrink-0" />
              Request sent on WhatsApp, we will confirm
            </span>
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              Open WhatsApp
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
