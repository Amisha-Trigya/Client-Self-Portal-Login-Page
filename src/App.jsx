import React, { useState } from "react";

/* ------------------------------------------------------------------ */
/* Mock Data                                                          */
/* ------------------------------------------------------------------ */
const PolicyNameOptions = [
  { ROWID: "1", name: "Global Insurance Corp" },
  { ROWID: "2", name: "SunLife Financial" },
  { ROWID: "3", name: "Manulife" },
  { ROWID: "4", name: "Canada Life" },
  { ROWID: "5", name: "Great-West Life" },
];

const SERVICES = [
  { key: "dateChange", label: "Date Change" },
  { key: "cancellation", label: "Cancellation" },
  { key: "contactInfoChange", label: "Contact Information Change" },
  { key: "bookAMeeting", label: "Book a Meeting" },
  { key: "newServices", label: "New Services" },
  { key: "cardUpdate", label: "Card Update" },
];

export default function SimpleClientPortal() {
  const [step, setStep] = useState("login"); 
  
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [selectedService, setSelectedService] = useState("");
  const [selectedPolicy, setSelectedPolicy] = useState("");

  // --- Handlers ---
  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email || !mobile) return alert("Please enter both email and mobile.");
    
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSubmitting(false);
    setStep("otp");
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp !== "123456") return alert("Invalid OTP. Use 123456 for demo.");
    
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));
    setIsSubmitting(false);
    setStep("services");
  };

  const handleSubmitService = (e) => {
    e.preventDefault();
    if (!selectedService || !selectedPolicy) return alert("Please select a service and policy.");
    alert(`Success! Requested ${selectedService} for ${selectedPolicy}.`);
    setSelectedService("");
    setSelectedPolicy("");
  };

  return (
    // Replaced FormPageLayout with a basic Tailwind container
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-lg font-semibold md:text-2xl text-gray-900">
          Client Self Portal
        </h1>
      </div>

      {/* Card Container */}
      <div className="border border-gray-200 bg-white rounded-md shadow-sm py-10 px-6 md:px-16 max-w-2xl mx-auto">
        
        <h2 className="text-xl font-semibold text-center text-red-600 mb-8">
          {step === "services" ? "Services Available" : "Login To Portal"}
        </h2>

        {/* ============================================================ */}
        {/* 1. LOGIN STEP                                                */}
        {/* ============================================================ */}
        {step === "login" && (
          <form onSubmit={handleSendOtp} className="space-y-6 max-w-md mx-auto">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email address"
                className="border border-gray-300 rounded-md h-10 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">
                Mobile Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="Enter mobile number"
                className="border border-gray-300 rounded-md h-10 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
            <div className="pt-4 flex justify-center">
              <button 
                type="submit" 
                disabled={isSubmitting} 
                className="px-8 py-2 rounded-md text-white bg-[#c00000] hover:bg-[#a10000] disabled:opacity-50"
              >
                {isSubmitting ? "Sending OTP..." : "Submit"}
              </button>
            </div>
          </form>
        )}

        {/* ============================================================ */}
        {/* 2. OTP STEP                                                  */}
        {/* ============================================================ */}
        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-6 max-w-md mx-auto">
            <p className="text-center text-sm text-gray-600">
              We've sent a code to <b>{email}</b>.<br/>
              <span className="text-xs text-gray-400">(Demo OTP: 123456)</span>
            </p>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700 text-center">
                Enter OTP <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="••••••"
                className="border border-gray-300 rounded-md h-10 px-3 text-center tracking-[0.5em] text-lg font-mono focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
            <div className="flex justify-center gap-3 pt-4">
              <button 
                type="button" 
                onClick={() => setStep("login")}
                className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50"
              >
                Back
              </button>
              <button 
                type="submit" 
                disabled={isSubmitting || otp.length !== 6} 
                className="px-8 py-2 rounded-md text-white bg-[#c00000] hover:bg-[#a10000] disabled:opacity-50"
              >
                {isSubmitting ? "Verifying..." : "Verify OTP"}
              </button>
            </div>
          </form>
        )}

        {/* ============================================================ */}
        {/* 3. SERVICES STEP                                             */}
        {/* ============================================================ */}
        {step === "services" && (
          <form onSubmit={handleSubmitService} className="space-y-6">
            <div className="flex justify-between items-center border-b pb-4 mb-6">
              <p className="text-sm text-gray-600">Select a service and policy to continue.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICES.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setSelectedService(s.label)}
                  className={`text-left border rounded-md p-3 text-sm transition ${
                    selectedService === s.label
                      ? "border-[#c00000] bg-red-50 text-[#c00000] font-medium"
                      : "border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {selectedService && (
              <div className="space-y-2 pt-4 border-t border-gray-200">
                <label className="text-sm font-medium text-gray-700">Select Policy</label>
                <select
                  value={selectedPolicy}
                  onChange={(e) => setSelectedPolicy(e.target.value)}
                  className="w-full border border-gray-300 rounded-md h-10 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                >
                  <option value="">Select Policy Name</option>
                  {PolicyNameOptions.map((p) => (
                    <option key={p.ROWID} value={p.name}>{p.name}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="pt-6 border-t border-gray-200 flex justify-end">
              <button
                type="submit"
                disabled={!selectedService || !selectedPolicy}
                className="px-8 py-2 rounded-md text-white bg-[#c00000] hover:bg-[#a10000] disabled:opacity-50"
              >
                Submit Request
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}