import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { MedicalCard, MedicalCardHeader, MedicalCardTitle, MedicalCardContent } from '@/components/ui/medical-card';
import { Stethoscope, User, Calendar, MapPin } from 'lucide-react';

interface PatientInfo {
  name: string;
  age: string;
  gender: string;
  location: string;
}

interface Symptom {
  id: string;
  name: string;
  severity: 'mild' | 'moderate' | 'severe';
  category: string;
}

const AVAILABLE_SYMPTOMS: Symptom[] = [
  { id: 'fever', name: 'Fever', severity: 'moderate', category: 'General' },
  { id: 'headache', name: 'Headache', severity: 'mild', category: 'Neurological' },
  { id: 'cough', name: 'Cough', severity: 'mild', category: 'Respiratory' },
  { id: 'sore_throat', name: 'Sore Throat', severity: 'mild', category: 'Respiratory' },
  { id: 'fatigue', name: 'Fatigue', severity: 'moderate', category: 'General' },
  { id: 'nausea', name: 'Nausea', severity: 'moderate', category: 'Gastrointestinal' },
  { id: 'vomiting', name: 'Vomiting', severity: 'severe', category: 'Gastrointestinal' },
  { id: 'stomach_ache', name: 'Stomach Ache', severity: 'moderate', category: 'Gastrointestinal' },
  { id: 'diarrhea', name: 'Diarrhea', severity: 'moderate', category: 'Gastrointestinal' },
  { id: 'chest_pain', name: 'Chest Pain', severity: 'severe', category: 'Cardiovascular' },
  { id: 'shortness_breath', name: 'Shortness of Breath', severity: 'severe', category: 'Respiratory' },
  { id: 'dizziness', name: 'Dizziness', severity: 'moderate', category: 'Neurological' },
];

interface SymptomCheckerProps {
  onDiagnosis: (diagnosis: any) => void;
}

const SymptomChecker: React.FC<SymptomCheckerProps> = ({ onDiagnosis }) => {
  const [patientInfo, setPatientInfo] = useState<PatientInfo>({
    name: '',
    age: '',
    gender: '',
    location: ''
  });
  
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [customSymptom, setCustomSymptom] = useState('');

  const handleSymptomToggle = (symptomId: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptomId) 
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const addCustomSymptom = () => {
    if (customSymptom.trim()) {
      const customId = `custom_${Date.now()}`;
      AVAILABLE_SYMPTOMS.push({
        id: customId,
        name: customSymptom.trim(),
        severity: 'mild',
        category: 'Other'
      });
      setSelectedSymptoms(prev => [...prev, customId]);
      setCustomSymptom('');
    }
  };

  const handleSubmit = () => {
    const symptoms = AVAILABLE_SYMPTOMS.filter(s => selectedSymptoms.includes(s.id));
    const diagnosis = generateDiagnosis(symptoms);
    
    onDiagnosis({
      patient: patientInfo,
      symptoms,
      diagnosis,
      timestamp: new Date().toISOString()
    });
  };

  const generateDiagnosis = (symptoms: Symptom[]) => {
    // Simple decision tree logic based on symptom combinations
    const hasGastrointestinal = symptoms.some(s => s.category === 'Gastrointestinal');
    const hasRespiratory = symptoms.some(s => s.category === 'Respiratory');
    const hasFever = symptoms.some(s => s.id === 'fever');
    const hasNausea = symptoms.some(s => s.id === 'nausea');
    const hasVomiting = symptoms.some(s => s.id === 'vomiting');
    const hasStomachAche = symptoms.some(s => s.id === 'stomach_ache');
    const hasCough = symptoms.some(s => s.id === 'cough');
    const hasHeadache = symptoms.some(s => s.id === 'headache');
    const hasSoreThroat = symptoms.some(s => s.id === 'sore_throat');

    let primaryDiagnosis = '';
    let confidence = 0;
    let recommendations = [];
    let healthTips = [];
    let medications = [];

    if (hasNausea && hasVomiting && hasStomachAche) {
      primaryDiagnosis = 'Gastroenteritis';
      confidence = 85;
      recommendations = [
        'Stay hydrated with clear fluids',
        'Rest and avoid solid foods temporarily',
        'Consider anti-nausea medication',
        'Seek medical attention if symptoms persist beyond 24 hours'
      ];
      healthTips = [
        'Drink small, frequent sips of water or electrolyte solutions',
        'Try ginger tea or ginger ale for nausea relief',
        'Eat bland foods like crackers, toast, or rice when ready',
        'Avoid dairy, caffeine, alcohol, and fatty foods',
        'Use a heating pad on low setting for stomach comfort',
        'Practice deep breathing exercises to manage nausea'
      ];
      medications = [
        'Ondansetron (Zofran) 4-8mg every 8 hours for nausea',
        'Loperamide (Imodium) 2mg after each loose stool for diarrhea',
        'Oral rehydration salts (ORS) for fluid replacement',
        'Simethicone 40-80mg for gas and bloating relief',
        'Probiotics to restore gut flora balance'
      ];
    } else if (hasGastrointestinal && hasFever) {
      primaryDiagnosis = 'Gastrointestinal Infection';
      confidence = 75;
      recommendations = [
        'Maintain hydration',
        'Follow BRAT diet (Bananas, Rice, Applesauce, Toast)',
        'Monitor temperature',
        'Consult healthcare provider if fever exceeds 101°F'
      ];
      healthTips = [
        'Rest in a cool, comfortable environment',
        'Use cool compresses to reduce fever',
        'Eat small, frequent meals of easy-to-digest foods',
        'Avoid raw vegetables and fruits temporarily',
        'Maintain good hand hygiene to prevent spread',
        'Keep a symptom diary to track progress'
      ];
      medications = [
        'Acetaminophen 500-1000mg every 6 hours for fever',
        'Ibuprofen 400mg every 6-8 hours for inflammation',
        'Oral rehydration therapy (ORT) solutions',
        'Zinc supplements 10-20mg daily to boost immunity',
        'Consider antibiotic consultation if bacterial infection suspected'
      ];
    } else if (hasRespiratory && hasFever) {
      primaryDiagnosis = 'Upper Respiratory Infection';
      confidence = 80;
      recommendations = [
        'Get plenty of rest',
        'Stay hydrated',
        'Use throat lozenges for sore throat',
        'Monitor symptoms and seek care if worsening'
      ];
      healthTips = [
        'Use a humidifier or breathe steam from hot shower',
        'Gargle with warm salt water for sore throat',
        'Drink warm liquids like herbal tea with honey',
        'Elevate your head while sleeping to ease breathing',
        'Avoid smoke and other respiratory irritants',
        'Practice gentle throat exercises and voice rest'
      ];
      medications = [
        'Acetaminophen 500mg every 6 hours for fever and aches',
        'Dextromethorphan 15mg every 4 hours for dry cough',
        'Throat lozenges with benzocaine for sore throat',
        'Saline nasal spray for congestion relief',
        'Vitamin C 500-1000mg daily for immune support',
        'Expectorant (Guaifenesin) 200-400mg every 4 hours if needed'
      ];
    } else if (hasStomachAche && !hasVomiting) {
      primaryDiagnosis = 'Mild Gastric Discomfort';
      confidence = 60;
      recommendations = [
        'Avoid spicy or fatty foods',
        'Eat small, frequent meals',
        'Consider over-the-counter antacids',
        'Monitor symptoms'
      ];
      healthTips = [
        'Practice mindful eating and chew food slowly',
        'Try chamomile or peppermint tea for stomach comfort',
        'Apply gentle heat to the abdomen',
        'Avoid lying down immediately after eating',
        'Stay upright for at least 2 hours after meals',
        'Practice stress-reduction techniques like meditation'
      ];
      medications = [
        'Antacids (Tums, Rolaids) 1-2 tablets as needed',
        'H2 blockers (Famotidine) 20mg twice daily',
        'Simethicone 40mg after meals for gas relief',
        'Bismuth subsalicylate (Pepto-Bismol) for upset stomach',
        'Digestive enzymes with meals if recommended'
      ];
    } else {
      primaryDiagnosis = 'Non-specific symptoms requiring further evaluation';
      confidence = 45;
      recommendations = [
        'Monitor symptoms closely',
        'Maintain good hydration',
        'Get adequate rest',
        'Consult healthcare provider for proper evaluation'
      ];
      healthTips = [
        'Maintain a healthy sleep schedule of 7-9 hours',
        'Stay hydrated with 8-10 glasses of water daily',
        'Eat a balanced diet rich in fruits and vegetables',
        'Practice regular gentle exercise as tolerated',
        'Manage stress through relaxation techniques',
        'Keep a detailed symptom log for healthcare provider'
      ];
      medications = [
        'Multivitamin supplement for nutritional support',
        'Over-the-counter pain relievers as needed for comfort',
        'Electrolyte supplements if dehydrated',
        'Consult pharmacist for symptom-specific recommendations'
      ];
    }

    return {
      primary: primaryDiagnosis,
      confidence,
      recommendations,
      healthTips,
      medications,
      severity: symptoms.some(s => s.severity === 'severe') ? 'High' : 
                symptoms.some(s => s.severity === 'moderate') ? 'Medium' : 'Low'
    };
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe': return 'text-destructive';
      case 'moderate': return 'text-warning';
      default: return 'text-success';
    }
  };

  return (
    <MedicalCard>
      <MedicalCardHeader>
        <MedicalCardTitle className="flex items-center gap-2">
          <Stethoscope className="h-5 w-5" />
          AI Medical Diagnosis Assistant
        </MedicalCardTitle>
      </MedicalCardHeader>
      
      <MedicalCardContent className="space-y-6">
        {/* Patient Information */}
        <div className="space-y-4">
          <h4 className="font-semibold flex items-center gap-2 text-medical-green">
            <User className="h-4 w-4" />
            Patient Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={patientInfo.name}
                onChange={(e) => setPatientInfo(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter patient name"
              />
            </div>
            <div>
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                value={patientInfo.age}
                onChange={(e) => setPatientInfo(prev => ({ ...prev, age: e.target.value }))}
                placeholder="Enter age"
              />
            </div>
            <div>
              <Label htmlFor="gender">Gender</Label>
              <Input
                id="gender"
                value={patientInfo.gender}
                onChange={(e) => setPatientInfo(prev => ({ ...prev, gender: e.target.value }))}
                placeholder="Enter gender"
              />
            </div>
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={patientInfo.location}
                onChange={(e) => setPatientInfo(prev => ({ ...prev, location: e.target.value }))}
                placeholder="Enter location"
              />
            </div>
          </div>
        </div>

        {/* Symptom Selection */}
        <div className="space-y-4">
          <h4 className="font-semibold text-medical-green">Select Symptoms</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {AVAILABLE_SYMPTOMS.map((symptom) => (
              <div key={symptom.id} className="flex items-center space-x-2 p-2 rounded border hover:bg-muted/50">
                <Checkbox
                  id={symptom.id}
                  checked={selectedSymptoms.includes(symptom.id)}
                  onCheckedChange={() => handleSymptomToggle(symptom.id)}
                />
                <Label 
                  htmlFor={symptom.id} 
                  className="text-sm cursor-pointer flex-1"
                >
                  {symptom.name}
                  <span className={`ml-2 text-xs ${getSeverityColor(symptom.severity)}`}>
                    ({symptom.severity})
                  </span>
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Symptom Input */}
        <div className="space-y-2">
          <Label htmlFor="custom">Add Custom Symptom</Label>
          <div className="flex gap-2">
            <Input
              id="custom"
              value={customSymptom}
              onChange={(e) => setCustomSymptom(e.target.value)}
              placeholder="Enter additional symptom"
            />
            <Button 
              type="button" 
              variant="outline" 
              onClick={addCustomSymptom}
              disabled={!customSymptom.trim()}
            >
              Add
            </Button>
          </div>
        </div>

        {/* Submit Button */}
        <Button 
          onClick={handleSubmit}
          className="w-full bg-medical-blue hover:bg-primary-hover"
          disabled={!patientInfo.name || selectedSymptoms.length === 0}
        >
          Generate Diagnosis Report
        </Button>
      </MedicalCardContent>
    </MedicalCard>
  );
};

export default SymptomChecker;