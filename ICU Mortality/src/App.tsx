import { useState } from 'react';
import { PatientDataForm } from './components/PatientDataForm';
import { DataPreview } from './components/DataPreview';
import { Activity } from 'lucide-react';
import { Toaster } from './components/ui/sonner';

export interface PatientData {
  id: string;
  age: number;
  gender: string;
  race: string;
  bmi: number;
  systolicBP: number;
  diastolicBP: number;
  heartRate: number;
}

export default function App() {
  const [patientRecords, setPatientRecords] = useState<PatientData[]>([]);

  const handleAddPatient = (patient: PatientData) => {
    setPatientRecords([...patientRecords, patient]);
  };

  const handleFileUpload = (patients: PatientData[]) => {
    setPatientRecords([...patientRecords, ...patients]);
  };

  const handleClearData = () => {
    setPatientRecords([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="backdrop-blur-xl bg-white/80 border-b border-white/20 shadow-lg sticky top-0 z-50">
        <div className="max-w-[1800px] mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur-lg opacity-50"></div>
                <div className="relative p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl">
                  <Activity className="size-7 text-white" />
                </div>
              </div>
              <div>
                <h1 className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 bg-clip-text text-transparent">
                  ICU Predictive Analysis
                </h1>
                <p className="text-sm text-gray-600 mt-0.5">Synthetic Patient Data • Mortality Prediction Model</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full border border-green-200">
              <div className="size-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-700">System Ready</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-180px)]">
          {/* Left Panel - Input */}
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition"></div>
            <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden h-full flex flex-col">
              <div className="p-6 border-b border-gray-100 bg-gradient-to-br from-blue-50/50 via-indigo-50/30 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow-lg">
                    <Activity className="size-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-gray-900">Patient Data Input</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Enter information manually or upload CSV</p>
                  </div>
                </div>
              </div>
              <div className="p-6 overflow-auto flex-1">
                <PatientDataForm 
                  onAddPatient={handleAddPatient}
                  onFileUpload={handleFileUpload}
                />
              </div>
            </div>
          </div>

          {/* Right Panel - Results */}
          <div className="group relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition"></div>
            <div className="relative bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/20 overflow-hidden h-full flex flex-col">
              <div className="p-6 border-b border-gray-100 bg-gradient-to-br from-purple-50/50 via-pink-50/30 to-transparent">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg shadow-lg">
                    <Activity className="size-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-gray-900">Data Preview</h2>
                    <p className="text-sm text-gray-500 mt-0.5">Review and export patient records</p>
                  </div>
                </div>
              </div>
              <div className="p-6 overflow-auto flex-1">
                {patientRecords.length > 0 ? (
                  <DataPreview 
                    data={patientRecords}
                    onClear={handleClearData}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-gray-400">
                    <div className="relative mb-6">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-xl opacity-20"></div>
                      <Activity className="relative size-20 opacity-30" />
                    </div>
                    <p className="text-lg">No patient data yet</p>
                    <p className="text-sm mt-2 text-gray-400">Add patients using the form or upload a CSV file</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Toaster />
    </div>
  );
}