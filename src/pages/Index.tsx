import React, { useState } from 'react';
import SymptomChecker from '@/components/SymptomChecker';
import DiagnosisReport from '@/components/DiagnosisReport';
import { Activity, Brain, Heart } from 'lucide-react';

const Index = () => {
  const [diagnosisData, setDiagnosisData] = useState(null);

  const handleDiagnosis = (data: any) => {
    setDiagnosisData(data);
  };

  const handleNewDiagnosis = () => {
    setDiagnosisData(null);
  };

  return (
    <div className="min-h-screen bg-medical-bg">
      {/* Header */}
      <header className="bg-medical-card shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-medical-blue p-2 rounded-lg">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-medical-blue">MediDiagnose AI</h1>
                <p className="text-sm text-muted-foreground">AI-Powered Medical Diagnosis Assistant</p>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Brain className="h-4 w-4" />
                <span>AI-Powered</span>
              </div>
              <div className="flex items-center space-x-2">
                <Heart className="h-4 w-4" />
                <span>Healthcare</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!diagnosisData ? (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Medical Symptom Assessment
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Enter patient information and symptoms to receive an AI-powered preliminary 
                medical assessment. This system uses advanced decision tree algorithms to 
                analyze symptom patterns and provide diagnostic insights.
              </p>
            </div>
            <SymptomChecker onDiagnosis={handleDiagnosis} />
          </div>
        ) : (
          <DiagnosisReport data={diagnosisData} onNewDiagnosis={handleNewDiagnosis} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-medical-card border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p>
              MediDiagnose AI • Educational Tool • Always consult healthcare professionals for medical advice
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
