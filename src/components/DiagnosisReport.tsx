import React from 'react';
import { Button } from '@/components/ui/button';
import { MedicalCard, MedicalCardHeader, MedicalCardTitle, MedicalCardContent } from '@/components/ui/medical-card';
import { Badge } from '@/components/ui/badge';
import { FileText, User, Calendar, MapPin, AlertTriangle, CheckCircle, Clock, Download, Printer, Heart, Pill } from 'lucide-react';

interface DiagnosisReportProps {
  data: {
    patient: {
      name: string;
      age: string;
      gender: string;
      location: string;
    };
    symptoms: Array<{
      id: string;
      name: string;
      severity: 'mild' | 'moderate' | 'severe';
      category: string;
    }>;
    diagnosis: {
      primary: string;
      confidence: number;
      recommendations: string[];
      healthTips: string[];
      medications: string[];
      severity: string;
    };
    timestamp: string;
  };
  onNewDiagnosis: () => void;
}

const DiagnosisReport: React.FC<DiagnosisReportProps> = ({ data, onNewDiagnosis }) => {
  const formatDate = (isoString: string) => {
    return new Date(isoString).toLocaleString();
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe': 
      case 'High': 
        return 'destructive';
      case 'moderate': 
      case 'Medium': 
        return 'default';
      default: 
        return 'secondary';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return 'text-success';
    if (confidence >= 60) return 'text-warning';
    return 'text-destructive';
  };

  const printReport = () => {
    window.print();
  };

  const downloadReport = () => {
    const reportContent = `
MEDICAL DIAGNOSIS REPORT
========================

Patient Information:
- Name: ${data.patient.name}
- Age: ${data.patient.age}
- Gender: ${data.patient.gender}
- Location: ${data.patient.location}
- Report Date: ${formatDate(data.timestamp)}

Reported Symptoms:
${data.symptoms.map(s => `- ${s.name} (${s.severity} - ${s.category})`).join('\n')}

Primary Diagnosis: ${data.diagnosis.primary}
Confidence Level: ${data.diagnosis.confidence}%
Severity Assessment: ${data.diagnosis.severity}

Medical Recommendations:
${data.diagnosis.recommendations.map((r, i) => `${i + 1}. ${r}`).join('\n')}

Health & Wellness Tips:
${data.diagnosis.healthTips.map((tip, i) => `${i + 1}. ${tip}`).join('\n')}

Recommended Medications:
${data.diagnosis.medications.map((med, i) => `${i + 1}. ${med}`).join('\n')}

DISCLAIMER: This is an AI-generated preliminary assessment. 
Please consult with a qualified healthcare professional for proper medical diagnosis and treatment.
Medications should only be taken under professional medical supervision.
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `medical-report-${data.patient.name}-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-medical-blue flex items-center gap-2">
          <FileText className="h-6 w-6" />
          Medical Diagnosis Report
        </h2>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={downloadReport}>
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button variant="outline" size="sm" onClick={printReport}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
        </div>
      </div>

      {/* Patient Information Card */}
      <MedicalCard>
        <MedicalCardHeader>
          <MedicalCardTitle className="flex items-center gap-2">
            <User className="h-5 w-5" />
            Patient Information
          </MedicalCardTitle>
        </MedicalCardHeader>
        <MedicalCardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Name:</span>
              <span>{data.patient.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Age:</span>
              <span>{data.patient.age} years</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Gender:</span>
              <span>{data.patient.gender}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Location:</span>
              <span>{data.patient.location}</span>
            </div>
            <div className="flex items-center gap-2 md:col-span-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">Report Generated:</span>
              <span>{formatDate(data.timestamp)}</span>
            </div>
          </div>
        </MedicalCardContent>
      </MedicalCard>

      {/* Symptoms Card */}
      <MedicalCard>
        <MedicalCardHeader>
          <MedicalCardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Reported Symptoms
          </MedicalCardTitle>
        </MedicalCardHeader>
        <MedicalCardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.symptoms.map((symptom) => (
              <div key={symptom.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <div className="font-medium">{symptom.name}</div>
                  <div className="text-xs text-muted-foreground">{symptom.category}</div>
                </div>
                <Badge variant={getSeverityColor(symptom.severity)}>
                  {symptom.severity}
                </Badge>
              </div>
            ))}
          </div>
        </MedicalCardContent>
      </MedicalCard>

      {/* Diagnosis Card */}
      <MedicalCard>
        <MedicalCardHeader>
          <MedicalCardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            AI Diagnosis Assessment
          </MedicalCardTitle>
        </MedicalCardHeader>
        <MedicalCardContent className="space-y-4">
          <div className="p-4 border rounded-lg bg-muted/50">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-semibold text-lg">Primary Diagnosis</h4>
              <Badge variant={getSeverityColor(data.diagnosis.severity)}>
                {data.diagnosis.severity} Priority
              </Badge>
            </div>
            <p className="text-lg font-medium text-medical-blue">{data.diagnosis.primary}</p>
            <div className="mt-2">
              <span className="text-sm text-muted-foreground">Confidence Level: </span>
              <span className={`font-medium ${getConfidenceColor(data.diagnosis.confidence)}`}>
                {data.diagnosis.confidence}%
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-medical-green">Medical Recommendations</h4>
            <div className="space-y-2">
              {data.diagnosis.recommendations.map((recommendation, index) => (
                <div key={index} className="flex items-start gap-2 p-2 border rounded">
                  <span className="flex-shrink-0 w-6 h-6 bg-medical-blue text-white rounded-full flex items-center justify-center text-xs font-medium">
                    {index + 1}
                  </span>
                  <span className="text-sm">{recommendation}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Health Tips Section */}
          <div>
            <h4 className="font-semibold mb-3 text-medical-green flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Health & Wellness Tips
            </h4>
            <div className="space-y-2">
              {data.diagnosis.healthTips.map((tip, index) => (
                <div key={index} className="flex items-start gap-2 p-2 border rounded bg-success/5">
                  <span className="flex-shrink-0 w-6 h-6 bg-success text-white rounded-full flex items-center justify-center text-xs font-medium">
                    {index + 1}
                  </span>
                  <span className="text-sm">{tip}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Medications Section */}
          <div>
            <h4 className="font-semibold mb-3 text-medical-blue flex items-center gap-2">
              <Pill className="h-4 w-4" />
              Recommended Medications
            </h4>
            <div className="space-y-2">
              {data.diagnosis.medications.map((medication, index) => (
                <div key={index} className="flex items-start gap-2 p-3 border rounded bg-primary/5">
                  <span className="flex-shrink-0 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs font-medium">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium">{medication}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 p-3 bg-destructive/10 border border-destructive/20 rounded-lg">
              <div className="flex items-start gap-2">
                <Pill className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-destructive text-xs mb-1">Medication Safety Notice</p>
                  <p className="text-xs text-muted-foreground">
                    These medication suggestions are for informational purposes only. 
                    Always consult a licensed pharmacist or healthcare provider before taking any medication. 
                    Check for allergies, drug interactions, and proper dosing instructions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertTriangle className="h-5 w-5 text-warning flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-warning mb-1">Important Medical Disclaimer</p>
                <p className="text-sm text-muted-foreground">
                  This is an AI-generated preliminary assessment for educational purposes only. 
                  Please consult with a qualified healthcare professional for proper medical diagnosis, 
                  treatment, and personalized medical advice. Do not rely solely on this assessment 
                  for medical decisions. All medications should be taken under professional supervision.
                </p>
              </div>
            </div>
          </div>
        </MedicalCardContent>
      </MedicalCard>

      {/* Action Button */}
      <div className="flex justify-center">
        <Button 
          onClick={onNewDiagnosis}
          size="lg"
          className="bg-medical-green hover:bg-accent"
        >
          New Diagnosis
        </Button>
      </div>
    </div>
  );
};

export default DiagnosisReport;