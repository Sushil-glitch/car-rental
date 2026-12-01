import { useState } from 'react';
import { Calculator } from 'lucide-react';
import Section from '../common/Section';
import FadeIn from '../common/FadeIn';
import { useData } from '../../context/DataContext';

export default function FaresSection() {
  const { fareRows, vehicles } = useData();
  const [cabId, setCabId] = useState(vehicles.items[0]?.id || 'veh-001');
  const [distanceKm, setDistanceKm] = useState('120');

  const selectedCab = vehicles.items.find((v) => v.id === cabId) || vehicles.items[0];
  const parsedKm = Math.max(0, Number(distanceKm) || 0);
  const estimate = parsedKm * (selectedCab?.pricePerKm || 0);

  return (
    <Section
      id="fares"
      className="scroll-mt-20"
      eyebrow="Clear Fares"
      title="Transparent taxi fares"
      subtitle="Toll, parking and permit charges are extra, at actuals."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <FadeIn className="lg:col-span-2">
          <div className="card overflow-x-auto">
            <table className="w-full text-sm min-w-[480px]">
              <thead>
                <tr className="text-left bg-bgLight dark:bg-[#111214] text-darkText dark:text-white border-b border-borderClr dark:border-slate-800">
                  <th className="py-3.5 px-5 font-heading font-semibold">Trip</th>
                  <th className="py-3.5 px-5 font-heading font-semibold">Details</th>
                  <th className="py-3.5 px-5 font-heading font-semibold text-right">Fare</th>
                </tr>
              </thead>
              <tbody>
                {fareRows.map((row) => (
                  <tr key={row.id} className="border-t border-borderClr dark:border-slate-800">
                    <td className="py-3.5 px-5 font-semibold text-darkText dark:text-white">{row.trip}</td>
                    <td className="py-3.5 px-5 body-muted">{row.details}</td>
                    <td className="py-3.5 px-5 text-right font-heading font-bold text-darkText dark:text-primary">
                      {row.fare}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs sm:text-sm font-medium text-gray dark:text-slate-300">
            Toll, parking and permit charges are extra, at actuals.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="card p-6 border-2 border-primary/50">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-darkText">
                <Calculator size={20} />
              </span>
              <div>
                <h3 className="font-heading font-bold text-base text-darkText dark:text-white">Fare Estimator</h3>
                <p className="text-xs text-gray">Calculate approximate distance cost</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label htmlFor="est-cab" className="block text-xs font-semibold text-darkText dark:text-slate-200 mb-1">
                  Pick a cab
                </label>
                <select
                  id="est-cab"
                  value={cabId}
                  onChange={(e) => setCabId(e.target.value)}
                  className="input-field"
                >
                  {vehicles.items.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} (₹{v.pricePerKm}/km)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="est-km" className="block text-xs font-semibold text-darkText dark:text-slate-200 mb-1">
                  Estimated distance (km)
                </label>
                <input
                  id="est-km"
                  type="number"
                  min="0"
                  max="5000"
                  value={distanceKm}
                  onChange={(e) => setDistanceKm(e.target.value)}
                  className="input-field"
                  placeholder="Enter km"
                />
              </div>

              <div className="rounded-xl bg-bgLight dark:bg-[#111214] p-4 border border-borderClr dark:border-slate-800">
                <p className="text-xs text-gray">
                  {parsedKm} km × ₹{selectedCab?.pricePerKm}/km
                </p>
                <p className="font-heading text-2xl font-bold text-darkText dark:text-primary mt-1">
                  ₹{estimate.toLocaleString('en-IN')}
                </p>
                <p className="text-[11px] text-gray dark:text-slate-400 mt-1.5">
                  Estimate only, excludes driver bata, toll, parking and permits
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
