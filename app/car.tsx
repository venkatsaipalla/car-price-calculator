"use client";
import React, { useState } from 'react';
import { Car, Zap, Calculator } from 'lucide-react';

export default function CarPriceCalculator() {
  const [years, setYears] = useState(8);
  const [petrolData, setPetrolData] = useState({
    onRoadPrice: '',
    kmPerDay: '',
    runningCostPerKm: '',
    servicingCostPerYear: ''
  });

  const [electricData, setElectricData] = useState({
    onRoadPrice: '',
    kmPerDay: '',
    runningCostPerKm: '',
    servicingCostPerYear: ''
  });

  const calculateCosts = (data: { onRoadPrice: any; kmPerDay: any; runningCostPerKm: any; servicingCostPerYear: any; }, yearsCount: number) => {
    const onRoad = parseFloat(data.onRoadPrice) || 0;
    const kmDay = parseFloat(data.kmPerDay) || 0;
    const runningCost = parseFloat(data.runningCostPerKm) || 0;
    const servicingCost = parseFloat(data.servicingCostPerYear) || 0;

    const kmPerMonth = kmDay * 30;
    const kmPerYear = kmDay * 365;
    
    const runningCostYear = (kmPerYear * runningCost) + servicingCost;
    const runningCostYears = runningCostYear * yearsCount;
    const totalCostYears = onRoad + runningCostYears;

    return {
      kmPerMonth: kmPerMonth.toFixed(0),
      kmPerYear: kmPerYear.toFixed(0),
      runningCostYear: runningCostYear.toFixed(2),
      runningCostYears: runningCostYears.toFixed(2),
      totalCostYears: totalCostYears.toFixed(2)
    };
  };

  const calculateDepreciation = (onRoadPrice: number, yearsCount: number, isElectric: boolean) => {
    // Petrol cars typically depreciate at ~18% per year
    // Electric cars typically depreciate at ~12% per year (better retention)
    const annualDepreciationRate = isElectric ? 0.12 : 0.18;
    
    // Calculate remaining value after depreciation
    const remainingValue = onRoadPrice * Math.pow(1 - annualDepreciationRate, yearsCount);
    const depreciationAmount = onRoadPrice - remainingValue;
    
    return {
      remainingValue: remainingValue.toFixed(2),
      depreciationAmount: depreciationAmount.toFixed(2)
    };
  };

  const petrolCalc = calculateCosts(petrolData, years);
  const electricCalc = calculateCosts(electricData, years);

  const savings = parseFloat(petrolCalc.totalCostYears) - parseFloat(electricCalc.totalCostYears);

  // Calculate total petrol cost (running cost only, excluding car price)
  const totalPetrolCost = parseFloat(petrolCalc.runningCostYears);

  // Calculate depreciation and resale values
  const petrolOnRoad = parseFloat(petrolData.onRoadPrice) || 0;
  const electricOnRoad = parseFloat(electricData.onRoadPrice) || 0;
  const petrolDepreciation = calculateDepreciation(petrolOnRoad, years, false);
  const electricDepreciation = calculateDepreciation(electricOnRoad, years, true);

  const handlePetrolChange = (field: any, value: any) => {
    setPetrolData(prev => ({ ...prev, [field]: value }));
  };

  const handleElectricChange = (field: any, value: any) => {
    setElectricData(prev => ({ ...prev, [field]: value }));
  };

  type InputFieldProps = {
    label: string;
    value: string;
    onChange: (val: string) => void;
  };

  const InputField: React.FC<InputFieldProps> = ({ label, value, onChange }) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <input
        type="text"
        inputMode="decimal"
        value={value}
        onChange={(e) => {
          const val = e.target.value;
          if (val === '' || /^\d*\.?\d*$/.test(val)) {
            onChange(val);
          }
        }}
        className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        placeholder="0"
      />
    </div>
  );

  type ResultCardProps = {
    label: string;
    value: string;
    highlight?: boolean;
  };

  const ResultCard: React.FC<ResultCardProps> = ({ label, value, highlight }) => (
    <div className={`p-3 rounded-lg ${highlight ? 'bg-blue-50 border-2 border-blue-300' : 'bg-gray-50'}`}>
      <div className="text-sm text-gray-600 mb-1">{label}</div>
      <div className={`text-lg font-semibold ${highlight ? 'text-blue-700' : 'text-gray-900'}`}>
        ₹{parseFloat(value).toLocaleString('en-IN')}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Car Cost Calculator
            </h1>
            <p className="text-gray-600">Compare petrol and electric car costs</p>
            <div className="mt-4 flex items-center justify-center gap-4">
              <label className="block text-sm font-medium text-gray-700">
                Number of Years:
              </label>
              <select
                value={years}
                onChange={(e) => setYears(parseInt(e.target.value))}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black bg-white"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((year) => (
                  <option key={year} value={year}>
                    {year} {year === 1 ? 'Year' : 'Years'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* LEFT SIDE - Petrol Car Section */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-xl border-2 border-orange-200">
              <div className="flex items-center gap-2 mb-6">
                <Car className="h-8 w-8 text-orange-600" />
                <h2 className="text-2xl font-bold text-orange-900">Petrol Car</h2>
              </div>

              <div className="space-y-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    On-Road Price (₹)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={petrolData.onRoadPrice}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '' || /^\d*\.?\d*$/.test(val)) {
                        setPetrolData(prev => ({ ...prev, onRoadPrice: val }));
                      }
                    }}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                    placeholder="0"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kilometers Driven Per Day
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={petrolData.kmPerDay}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '' || /^\d*\.?\d*$/.test(val)) {
                        setPetrolData(prev => ({ ...prev, kmPerDay: val }));
                      }
                    }}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                    placeholder="0"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Running Cost Per Km (₹)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={petrolData.runningCostPerKm}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '' || /^\d*\.?\d*$/.test(val)) {
                        setPetrolData(prev => ({ ...prev, runningCostPerKm: val }));
                      }
                    }}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                    placeholder="0"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Servicing Cost Per Year (₹)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={petrolData.servicingCostPerYear}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '' || /^\d*\.?\d*$/.test(val)) {
                        setPetrolData(prev => ({ ...prev, servicingCostPerYear: val }));
                      }
                    }}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <h3 className="font-semibold text-orange-900 mb-3 text-lg">Calculated Results</h3>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Km Per Month</div>
                  <div className="text-lg font-semibold text-gray-900">{petrolCalc.kmPerMonth} km</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Km Per Year</div>
                  <div className="text-lg font-semibold text-gray-900">{petrolCalc.kmPerYear} km</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Running Cost (1 Year)</div>
                  <div className="text-lg font-semibold text-gray-900">₹{parseFloat(petrolCalc.runningCostYear).toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Running Cost ({years} Years)</div>
                  <div className="text-lg font-semibold text-gray-900">₹{parseFloat(petrolCalc.runningCostYears).toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-orange-100 p-4 rounded-lg border-2 border-orange-400">
                  <div className="text-sm text-orange-700 mb-1 font-medium">Total Cost ({years} Years)</div>
                  <div className="text-2xl font-bold text-orange-900">₹{parseFloat(petrolCalc.totalCostYears).toLocaleString('en-IN')}</div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - Electric Car Section */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border-2 border-green-200">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="h-8 w-8 text-green-600" />
                <h2 className="text-2xl font-bold text-green-900">Electric Car</h2>
              </div>

              <div className="space-y-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    On-Road Price (₹)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={electricData.onRoadPrice}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '' || /^\d*\.?\d*$/.test(val)) {
                        setElectricData(prev => ({ ...prev, onRoadPrice: val }));
                      }
                    }}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                    placeholder="0"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Kilometers Driven Per Day
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={electricData.kmPerDay}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '' || /^\d*\.?\d*$/.test(val)) {
                        setElectricData(prev => ({ ...prev, kmPerDay: val }));
                      }
                    }}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                    placeholder="0"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Running Cost Per Km (₹)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={electricData.runningCostPerKm}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '' || /^\d*\.?\d*$/.test(val)) {
                        setElectricData(prev => ({ ...prev, runningCostPerKm: val }));
                      }
                    }}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                    placeholder="0"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Servicing Cost Per Year (₹)
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={electricData.servicingCostPerYear}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === '' || /^\d*\.?\d*$/.test(val)) {
                        setElectricData(prev => ({ ...prev, servicingCostPerYear: val }));
                      }
                    }}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <h3 className="font-semibold text-green-900 mb-3 text-lg">Calculated Results</h3>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Km Per Month</div>
                  <div className="text-lg font-semibold text-gray-900">{electricCalc.kmPerMonth} km</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Km Per Year</div>
                  <div className="text-lg font-semibold text-gray-900">{electricCalc.kmPerYear} km</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Running Cost (1 Year)</div>
                  <div className="text-lg font-semibold text-gray-900">₹{parseFloat(electricCalc.runningCostYear).toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <div className="text-sm text-gray-600">Running Cost ({years} Years)</div>
                  <div className="text-lg font-semibold text-gray-900">₹{parseFloat(electricCalc.runningCostYears).toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-green-100 p-4 rounded-lg border-2 border-green-400">
                  <div className="text-sm text-green-700 mb-1 font-medium">Total Cost ({years} Years)</div>
                  <div className="text-2xl font-bold text-green-900">₹{parseFloat(electricCalc.totalCostYears).toLocaleString('en-IN')}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Section */}
          <div className="mt-8 bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-xl border-2 border-purple-300">
            <h3 className="text-2xl font-bold text-purple-900 mb-4 text-center">Cost Comparison</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-sm text-gray-600 mb-2">Petrol Total ({years} Years)</div>
                <div className="text-2xl font-bold text-orange-600">
                  ₹{parseFloat(petrolCalc.totalCostYears).toLocaleString('en-IN')}
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-sm text-gray-600 mb-2">Electric Total ({years} Years)</div>
                <div className="text-2xl font-bold text-green-600">
                  ₹{parseFloat(electricCalc.totalCostYears).toLocaleString('en-IN')}
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-sm text-gray-600 mb-2">
                  {savings > 0 ? 'Savings with Electric' : 'Extra Cost with Electric'}
                </div>
                <div className={`text-2xl font-bold ${savings > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  ₹{Math.abs(savings).toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>

          {/* Total Price of Petrol Section */}
          <div className="mt-8 bg-gradient-to-r from-yellow-100 to-amber-100 p-6 rounded-xl border-2 border-yellow-300">
            <h3 className="text-2xl font-bold text-yellow-900 mb-4 text-center">Total Price of Petrol</h3>
            <div className="bg-white p-6 rounded-lg text-center">
              <div className="text-sm text-gray-600 mb-2">Total Petrol Cost ({years} Years)</div>
              <div className="text-3xl font-bold text-yellow-700">
                ₹{totalPetrolCost.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
              <p className="text-xs text-gray-500 mt-2">This includes fuel and servicing costs only</p>
            </div>
          </div>

          {/* Reselling Cost Section */}
          <div className="mt-8 bg-gradient-to-r from-indigo-100 to-blue-100 p-6 rounded-xl border-2 border-indigo-300">
            <h3 className="text-2xl font-bold text-indigo-900 mb-4 text-center">Reselling Cost</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Petrol Car Resale */}
              <div className="bg-white p-5 rounded-lg border-2 border-orange-200">
                <h4 className="text-lg font-semibold text-orange-900 mb-3">Petrol Car</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Original Price:</span>
                    <span className="text-sm font-semibold text-gray-900">
                      ₹{petrolOnRoad.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Depreciation ({years} years):</span>
                    <span className="text-sm font-semibold text-red-600">
                      ₹{parseFloat(petrolDepreciation.depreciationAmount).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-base font-medium text-gray-700">Resale Value:</span>
                      <span className="text-xl font-bold text-orange-600">
                        ₹{parseFloat(petrolDepreciation.remainingValue).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">~18% annual depreciation</p>
                  </div>
                </div>
              </div>

              {/* Electric Car Resale */}
              <div className="bg-white p-5 rounded-lg border-2 border-green-200">
                <h4 className="text-lg font-semibold text-green-900 mb-3">Electric Car</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Original Price:</span>
                    <span className="text-sm font-semibold text-gray-900">
                      ₹{electricOnRoad.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Depreciation ({years} years):</span>
                    <span className="text-sm font-semibold text-red-600">
                      ₹{parseFloat(electricDepreciation.depreciationAmount).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-base font-medium text-gray-700">Resale Value:</span>
                      <span className="text-xl font-bold text-green-600">
                        ₹{parseFloat(electricDepreciation.remainingValue).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">~12% annual depreciation</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 bg-white p-4 rounded-lg border-2 border-indigo-200">
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-2">Resale Value Difference</div>
                <div className={`text-2xl font-bold ${parseFloat(electricDepreciation.remainingValue) > parseFloat(petrolDepreciation.remainingValue) ? 'text-green-600' : 'text-orange-600'}`}>
                  {parseFloat(electricDepreciation.remainingValue) > parseFloat(petrolDepreciation.remainingValue) ? '+' : ''}
                  ₹{Math.abs(parseFloat(electricDepreciation.remainingValue) - parseFloat(petrolDepreciation.remainingValue)).toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  {parseFloat(electricDepreciation.remainingValue) > parseFloat(petrolDepreciation.remainingValue) 
                    ? 'Electric car retains more value' 
                    : 'Petrol car retains more value'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}