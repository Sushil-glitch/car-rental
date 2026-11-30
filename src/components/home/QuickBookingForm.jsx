import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { MapPin, Navigation, CalendarDays, Car, Send } from 'lucide-react';

import { useData } from '../../context/DataContext';
import { nameRules, phoneRules, requiredRule } from '../../utils/validators';

const tripTypes = ['Airport', 'Local', 'Outstation'];

export default function QuickBookingForm() {
  const { vehicles, addBooking } = useData();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { tripType: 'Airport' } });

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 500));
    addBooking(data);
    toast.success("Thanks! We'll call you shortly to confirm your booking.");
    reset({ tripType: 'Airport' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative z-20 -mt-20 sm:-mt-24"
    >
      <div className="container-app">
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="card p-5 sm:p-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <div className="lg:col-span-4 flex items-center gap-2 mb-1">
            <span className="h-2 w-2 rounded-full bg-success" />
            <p className="text-sm font-semibold text-darkText dark:text-white">Quick Booking — get a callback in minutes</p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap gap-2 -mt-1 mb-1">
            {tripTypes.map((type) => (
              <label key={type} className="cursor-pointer">
                <input type="radio" value={type} {...register('tripType')} className="peer sr-only" />
                <span className="inline-block rounded-full border border-borderClr dark:border-slate-700 px-4 py-1.5 text-xs font-semibold text-gray peer-checked:bg-primary peer-checked:text-white peer-checked:border-primary transition-colors">
                  {type}
                </span>
              </label>
            ))}
          </div>

          <div>
            <label htmlFor="qb-name" className="sr-only">
              Full name
            </label>
            <input
              id="qb-name"
              type="text"
              placeholder="Full name"
              className={`input-field ${errors.name ? 'input-error' : ''}`}
              {...register('name', nameRules)}
            />
            {errors.name && <p className="mt-1 text-xs text-danger">{errors.name.message}</p>}
          </div>

          <div>
            <label htmlFor="qb-phone" className="sr-only">
              Phone number
            </label>
            <input
              id="qb-phone"
              type="tel"
              placeholder="Phone number"
              className={`input-field ${errors.phone ? 'input-error' : ''}`}
              {...register('phone', phoneRules)}
            />
            {errors.phone && <p className="mt-1 text-xs text-danger">{errors.phone.message}</p>}
          </div>

          <div className="relative">
            <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray" />
            <input
              type="text"
              placeholder="Pickup location"
              className={`input-field pl-11 ${errors.pickup ? 'input-error' : ''}`}
              {...register('pickup', requiredRule('Pickup location'))}
            />
            {errors.pickup && <p className="mt-1 text-xs text-danger">{errors.pickup.message}</p>}
          </div>

          <div className="relative">
            <Navigation size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray" />
            <input
              type="text"
              placeholder="Drop location"
              className={`input-field pl-11 ${errors.drop ? 'input-error' : ''}`}
              {...register('drop', requiredRule('Drop location'))}
            />
            {errors.drop && <p className="mt-1 text-xs text-danger">{errors.drop.message}</p>}
          </div>

          <div className="relative">
            <CalendarDays size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray z-10" />
            <input
              type="date"
              className={`input-field pl-11 ${errors.travelDate ? 'input-error' : ''}`}
              {...register('travelDate', requiredRule('Travel date'))}
            />
            {errors.travelDate && <p className="mt-1 text-xs text-danger">{errors.travelDate.message}</p>}
          </div>

          <div className="relative md:col-span-2">
            <Car size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray z-10" />
            <select
              className={`input-field pl-11 appearance-none ${errors.vehicleType ? 'input-error' : ''}`}
              defaultValue=""
              {...register('vehicleType', requiredRule('Vehicle type'))}
            >
              <option value="" disabled>
                Select vehicle type
              </option>
              {vehicles.items.map((v) => (
                <option key={v.id} value={v.name}>
                  {v.name} ({v.seats} seater)
                </option>
              ))}
            </select>
            {errors.vehicleType && <p className="mt-1 text-xs text-danger">{errors.vehicleType.message}</p>}
          </div>

          <button type="submit" disabled={isSubmitting} className="btn-primary md:col-span-2 w-full text-xs sm:text-sm py-3">
            <Send size={16} />
            {isSubmitting ? 'Submitting…' : 'Get Callback'}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
