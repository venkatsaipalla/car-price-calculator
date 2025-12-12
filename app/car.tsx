"use client";
import React, { useState } from 'react';
import { Car, Zap, Calculator } from 'lucide-react';

export default function CarPriceCalculator() {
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

  const calculateCosts = (data: { onRoadPrice: any; kmPerDay: any; runningCostPerKm: any; servicingCostPerYear: any; }) => {
    const onRoad = parseFloat(data.onRoadPrice) || 0;
    const kmDay = parseFloat(data.kmPerDay) || 0;
    const runningCost = parseFloat(data.runningCostPerKm) || 0;
    const servicingCost = parseFloat(data.servicingCostPerYear) || 0;

    const kmPerMonth = kmDay * 30;
    const kmPerYear = kmDay * 365;
    
    const runningCostYear = (kmPerYear * runningCost) + servicingCost;
    const runningCost8Years = runningCostYear * 8;
    const totalCost8Years = onRoad + runningCost8Years;

    return {
      kmPerMonth: kmPerMonth.toFixed(0),
      kmPerYear: kmPerYear.toFixed(0),
      runningCostYear: runningCostYear.toFixed(2),
      runningCost8Years: runningCost8Years.toFixed(2),
      totalCost8Years: totalCost8Years.toFixed(2)
    };
  };

  const petrolCalc = calculateCosts(petrolData);
  const electricCalc = calculateCosts(electricData);

  const savings = parseFloat(petrolCalc.totalCost8Years) - parseFloat(electricCalc.totalCost8Years);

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
            <p className="text-gray-600">Compare petrol and electric car costs over 8 years</p>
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
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                  <div className="text-sm text-gray-600">Running Cost (8 Years)</div>
                  <div className="text-lg font-semibold text-gray-900">₹{parseFloat(petrolCalc.runningCost8Years).toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-orange-100 p-4 rounded-lg border-2 border-orange-400">
                  <div className="text-sm text-orange-700 mb-1 font-medium">Total Cost (8 Years)</div>
                  <div className="text-2xl font-bold text-orange-900">₹{parseFloat(petrolCalc.totalCost8Years).toLocaleString('en-IN')}</div>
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
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                    className="block w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                  <div className="text-sm text-gray-600">Running Cost (8 Years)</div>
                  <div className="text-lg font-semibold text-gray-900">₹{parseFloat(electricCalc.runningCost8Years).toLocaleString('en-IN')}</div>
                </div>
                <div className="bg-green-100 p-4 rounded-lg border-2 border-green-400">
                  <div className="text-sm text-green-700 mb-1 font-medium">Total Cost (8 Years)</div>
                  <div className="text-2xl font-bold text-green-900">₹{parseFloat(electricCalc.totalCost8Years).toLocaleString('en-IN')}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Comparison Section */}
          <div className="mt-8 bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-xl border-2 border-purple-300">
            <h3 className="text-2xl font-bold text-purple-900 mb-4 text-center">Cost Comparison</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-sm text-gray-600 mb-2">Petrol Total (8 Years)</div>
                <div className="text-2xl font-bold text-orange-600">
                  ₹{parseFloat(petrolCalc.totalCost8Years).toLocaleString('en-IN')}
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <div className="text-sm text-gray-600 mb-2">Electric Total (8 Years)</div>
                <div className="text-2xl font-bold text-green-600">
                  ₹{parseFloat(electricCalc.totalCost8Years).toLocaleString('en-IN')}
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
        </div>
      </div>
    </div>
  );
}