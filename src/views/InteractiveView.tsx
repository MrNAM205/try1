import React, { useState } from 'react';
import { SSN_VERIFICATION_STEPS } from '../data/interactive-scripts/ssn-verification';
import { View } from '../App';

interface InteractiveViewProps {
  setView: (view: View, initialTab?: string) => void;
}

const InteractiveView: React.FC<InteractiveViewProps> = ({ setView }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [showCusipQuestion, setShowCusipQuestion] = useState(true);

  const handleNext = () => {
    setCurrentStep((prevStep) => prevStep + 1);
  };

  const handlePrev = () => {
    setCurrentStep((prevStep) => prevStep - 1);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleCusipYes = () => {
    setView('status', '4');
  };

  const step = SSN_VERIFICATION_STEPS[currentStep];

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Interactive Scripts</h1>
      <div className="bg-white p-4 rounded-lg shadow-md">
        {showCusipQuestion ? (
          <div>
            <h2 className="text-xl font-bold mb-2">Do you have the long-form Birth Certificate?</h2>
            <button
              onClick={() => setShowCusipQuestion(false)}
              className="mr-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Yes
            </button>
            <button
              onClick={() => setShowCusipQuestion(false)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              No
            </button>
            <h2 className="text-xl font-bold mt-4 mb-2">Would you like guidance on locating the CUSIP tied to your estate?</h2>
            <button
              onClick={handleCusipYes}
              className="mr-2 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Yes
            </button>
            <button
              onClick={() => setShowCusipQuestion(false)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              No
            </button>
          </div>
        ) : (
          <div>
            <h2 className="text-xl font-bold mb-2">{step.title}</h2>
            <p className="mb-4">{step.content}</p>
            {step.form && (
              <form>
                {step.form.map((field) => (
                  <div key={field.id} className="mb-4">
                    <label htmlFor={field.id} className="block text-sm font-medium text-gray-700">{field.label}</label>
                    <input
                      type={field.type}
                      id={field.id}
                      value={formData[field.id] || ''}
                      onChange={handleInputChange}
                      className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                    />
                  </div>
                ))}
              </form>
            )}
            {currentStep === SSN_VERIFICATION_STEPS.length - 1 && (
              <div>
                <h3 className="text-lg font-bold">Entered Information:</h3>
                <p>Full Name: {formData.fullName}</p>
                <p>Social Security Number: {formData.ssn}</p>
              </div>
            )}
            <div className="mt-4">
              {currentStep > 0 && (
                <button
                  onClick={handlePrev}
                  className="mr-2 inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Previous
                </button>
              )}
              {currentStep < SSN_VERIFICATION_STEPS.length - 1 && (
                <button
                  onClick={handleNext}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default InteractiveView;
