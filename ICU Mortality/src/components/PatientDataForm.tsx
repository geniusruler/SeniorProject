import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { Upload, UserPlus, CheckCircle2, AlertCircle } from 'lucide-react';
import { PatientData } from '../App';
import { toast } from 'sonner';

interface PatientDataFormProps {
  onAddPatient: (patient: PatientData) => void;
  onFileUpload: (patients: PatientData[]) => void;
}

export function PatientDataForm({ onAddPatient, onFileUpload }: PatientDataFormProps) {
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    race: '',
    bmi: '',
    systolicBP: '',
    diastolicBP: '',
    heartRate: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const patient: PatientData = {
      id: `patient-${Date.now()}`,
      age: Number(formData.age),
      gender: formData.gender,
      race: formData.race,
      bmi: Number(formData.bmi),
      systolicBP: Number(formData.systolicBP),
      diastolicBP: Number(formData.diastolicBP),
      heartRate: Number(formData.heartRate),
    };

    onAddPatient(patient);
    
    toast.success('Patient added successfully', {
      description: `${formData.age}yr old ${formData.gender} patient`,
    });
    
    // Reset form
    setFormData({
      age: '',
      gender: '',
      race: '',
      bmi: '',
      systolicBP: '',
      diastolicBP: '',
      heartRate: '',
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const patients = parseCSV(text);
        
        if (patients.length === 0) {
          toast.error('No valid patient data found', {
            description: 'Please check your CSV format',
          });
          return;
        }
        
        onFileUpload(patients);
        toast.success(`Successfully imported ${patients.length} patient${patients.length > 1 ? 's' : ''}`, {
          description: 'Data added to the preview table',
        });
      } catch (error) {
        toast.error('Failed to parse CSV file', {
          description: 'Please check the file format and try again',
        });
      }
    };
    reader.readAsText(file);
    
    // Reset file input
    e.target.value = '';
  };

  const parseCSV = (text: string): PatientData[] => {
    const lines = text.split('\n').filter(line => line.trim());
    const headers = lines[0].toLowerCase().split(',').map(h => h.trim());
    
    const patients: PatientData[] = [];
    
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map(v => v.trim());
      const patient: any = { id: `csv-${Date.now()}-${i}` };
      
      headers.forEach((header, index) => {
        const value = values[index];
        
        // Map common CSV column names to our data structure
        if (header.includes('age')) patient.age = Number(value);
        else if (header.includes('gender') || header.includes('sex')) patient.gender = value;
        else if (header.includes('race') || header.includes('ethnicity')) patient.race = value;
        else if (header.includes('bmi')) patient.bmi = Number(value);
        else if (header.includes('systolic') || header === 'sbp') patient.systolicBP = Number(value);
        else if (header.includes('diastolic') || header === 'dbp') patient.diastolicBP = Number(value);
        else if (header.includes('heart') || header.includes('hr') || header.includes('pulse')) patient.heartRate = Number(value);
      });
      
      // Only add if we have at least some required fields
      if (patient.age || patient.gender || patient.race) {
        patients.push(patient as PatientData);
      }
    }
    
    return patients;
  };

  return (
    <div className="space-y-6">
      {/* Manual Entry Form */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-xl blur opacity-0 group-hover:opacity-20 transition"></div>
        <Card className="relative border-gray-200/50 shadow-lg hover:shadow-xl transition-all bg-gradient-to-br from-white to-blue-50/30">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow-md">
                <UserPlus className="size-5 text-white" />
              </div>
              <h3 className="text-gray-900">Manual Entry</h3>
            </div>
        
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Demographics Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-px flex-1 bg-gradient-to-r from-blue-200 to-transparent"></div>
                  <h4 className="text-sm text-gray-600">Demographics</h4>
                  <div className="h-px flex-1 bg-gradient-to-l from-blue-200 to-transparent"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-gray-700">Age (years)</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="e.g., 65"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      required
                      min="0"
                      max="120"
                      className="border-gray-300 focus:border-blue-400 focus:ring-blue-400/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender" className="text-gray-700">Gender</Label>
                    <Select 
                      value={formData.gender} 
                      onValueChange={(value) => setFormData({ ...formData, gender: value })}
                      required
                    >
                      <SelectTrigger id="gender" className="border-gray-300 focus:border-blue-400 focus:ring-blue-400/20">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="M">Male</SelectItem>
                        <SelectItem value="F">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="race" className="text-gray-700">Race/Ethnicity</Label>
                    <Select 
                      value={formData.race} 
                      onValueChange={(value) => setFormData({ ...formData, race: value })}
                      required
                    >
                      <SelectTrigger id="race" className="border-gray-300 focus:border-blue-400 focus:ring-blue-400/20">
                        <SelectValue placeholder="Select race" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="white">White</SelectItem>
                        <SelectItem value="black">Black/African American</SelectItem>
                        <SelectItem value="asian">Asian</SelectItem>
                        <SelectItem value="hispanic">Hispanic/Latino</SelectItem>
                        <SelectItem value="native">Native American</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Vital Signs Section */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-px flex-1 bg-gradient-to-r from-indigo-200 to-transparent"></div>
                  <h4 className="text-sm text-gray-600">Vital Signs</h4>
                  <div className="h-px flex-1 bg-gradient-to-l from-indigo-200 to-transparent"></div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bmi" className="text-gray-700">BMI (kg/m²)</Label>
                    <Input
                      id="bmi"
                      type="number"
                      step="0.1"
                      placeholder="e.g., 28.5"
                      value={formData.bmi}
                      onChange={(e) => setFormData({ ...formData, bmi: e.target.value })}
                      required
                      min="10"
                      max="80"
                      className="border-gray-300 focus:border-indigo-400 focus:ring-indigo-400/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="heartRate" className="text-gray-700">Heart Rate (bpm)</Label>
                    <Input
                      id="heartRate"
                      type="number"
                      placeholder="e.g., 75"
                      value={formData.heartRate}
                      onChange={(e) => setFormData({ ...formData, heartRate: e.target.value })}
                      required
                      min="30"
                      max="200"
                      className="border-gray-300 focus:border-indigo-400 focus:ring-indigo-400/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="systolicBP" className="text-gray-700">Systolic BP (mmHg)</Label>
                    <Input
                      id="systolicBP"
                      type="number"
                      placeholder="e.g., 140"
                      value={formData.systolicBP}
                      onChange={(e) => setFormData({ ...formData, systolicBP: e.target.value })}
                      required
                      min="60"
                      max="250"
                      className="border-gray-300 focus:border-indigo-400 focus:ring-indigo-400/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="diastolicBP" className="text-gray-700">Diastolic BP (mmHg)</Label>
                    <Input
                      id="diastolicBP"
                      type="number"
                      placeholder="e.g., 90"
                      value={formData.diastolicBP}
                      onChange={(e) => setFormData({ ...formData, diastolicBP: e.target.value })}
                      required
                      min="40"
                      max="150"
                      className="border-gray-300 focus:border-indigo-400 focus:ring-indigo-400/20"
                    />
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all">
                <UserPlus className="size-4 mr-2" />
                Add Patient
              </Button>
            </form>
          </div>
        </Card>
      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200"></div>
        </div>
        <div className="relative flex justify-center">
          <span className="px-4 text-sm text-gray-500 bg-white/80 backdrop-blur-sm rounded-full">or</span>
        </div>
      </div>

      {/* CSV Upload */}
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl blur opacity-0 group-hover:opacity-20 transition"></div>
        <Card className="relative border-gray-200/50 shadow-lg hover:shadow-xl transition-all bg-gradient-to-br from-white to-purple-50/30">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg shadow-md">
                <Upload className="size-5 text-white" />
              </div>
              <h3 className="text-gray-900">CSV Upload</h3>
            </div>
        
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                Upload a CSV file with patient data from Synthea or similar format
              </p>
          
              <div className="relative">
                <Input
                  type="file"
                  accept=".csv"
                  onChange={handleFileChange}
                  className="cursor-pointer border-2 border-dashed border-gray-300 hover:border-purple-400 transition-colors file:mr-4 file:px-4 file:py-2 file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-purple-500 file:to-pink-600 file:text-white file:cursor-pointer"
                />
              </div>
          
              <div className="bg-gradient-to-br from-gray-50 to-purple-50/30 p-4 rounded-xl border border-gray-200/50 text-xs text-gray-600">
                <p className="mb-2 text-gray-700">Expected CSV format:</p>
                <code className="block bg-white/80 p-3 rounded-lg border border-gray-200 font-mono">
                  age,gender,race,bmi,systolic,diastolic,heart_rate<br />
                  65,M,white,28.5,140,90,75<br />
                  72,F,black,31.2,155,95,82
                </code>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}