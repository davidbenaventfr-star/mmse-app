import { useState } from 'react';
import QuestionCard from './QuestionCard';
import { questions } from '../data/questions';
import { supabase } from '../lib/supabase';

interface TestViewProps {
  patientName: string;
  testDate: string;
  onComplete: () => void;
}

export default function TestView({ patientName, testDate, onComplete }: TestViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scores, setScores] = useState<Record<number, number>>({});
  const [photo29, setPhoto29] = useState<string>('');
  const [photo30, setPhoto30] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleScoreChange = (questionId: number, score: number) => {
    setScores(prev => ({ ...prev, [questionId]: score }));
  };

  const handlePhotoCapture = (questionId: number, photo: string) => {
    if (questionId === 29) {
      setPhoto29(photo);
    } else if (questionId === 30) {
      setPhoto30(photo);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const calculateTotalScore = () => {
    return Object.values(scores).reduce((sum, score) => sum + score, 0);
  };

  const handleFinish = async () => {
    setIsSubmitting(true);
    const totalScore = calculateTotalScore();

    try {
      const { error } = await supabase
        .from('mmse_tests')
        .insert({
          patient_name: patientName,
          test_date: testDate,
          scores: scores,
          total_score: totalScore,
          photo_question_29: photo29 || null,
          photo_question_30: photo30 || null
        })
        .select()
        .maybeSingle();

      if (error) throw error;

      sendEmailViaOutlook(patientName, testDate, totalScore, scores);

      onComplete();
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      alert('Erreur lors de l\'enregistrement du test. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const sendEmailViaOutlook = (
    name: string,
    date: string,
    total: number,
    testScores: Record<number, number>
  ) => {
    const sections = [
      { name: 'Orientation', max: 10 },
      { name: 'Apprentissage', max: 3 },
      { name: 'Attention et calcul', max: 5 },
      { name: 'Rappel', max: 3 },
      { name: 'Langage', max: 8 },
      { name: 'Praxies constructives', max: 1 }
    ];

    let body = `Test MMSE - Résultats%0D%0A%0D%0A`;
    body += `Patient : ${name}%0D%0A`;
    body += `Date : ${date}%0D%0A%0D%0A`;
    body += `SCORE TOTAL : ${total}/30%0D%0A%0D%0A`;
    body += `Détails par section :%0D%0A`;

    sections.forEach(section => {
      const sectionQuestions = questions.filter(q => q.section === section.name);
      const sectionScore = sectionQuestions.reduce((sum, q) => sum + (testScores[q.id] || 0), 0);
      body += `- ${section.name}: ${sectionScore}/${section.max}%0D%0A`;
    });

    body += `%0D%0A%0D%0ANote : Les photos de la phrase écrite (Q29) et du dessin (Q30) ont été capturées et enregistrées.`;

    const subject = `Test MMSE - ${name} - ${date}`;
    const mailtoLink = `mailto:?subject=${encodeURIComponent(subject)}&body=${body}`;

    window.location.href = mailtoLink;
  };

  return (
    <div className="test-view">
      <div className="test-header">
        <div className="test-info">
          <h2>Test MMSE - {patientName}</h2>
          <p>Date: {testDate}</p>
        </div>
        <div className="test-progress">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="progress-text">
            Question {currentIndex + 1} / {questions.length}
          </span>
        </div>
      </div>

      <div className="test-content">
        <QuestionCard
          question={currentQuestion}
          score={scores[currentQuestion.id] || 0}
          onScoreChange={handleScoreChange}
          onPhotoCapture={handlePhotoCapture}
          photo={currentQuestion.id === 29 ? photo29 : currentQuestion.id === 30 ? photo30 : undefined}
        />
      </div>

      <div className="test-navigation">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="btn-secondary"
        >
          ← Précédent
        </button>

        <div className="score-display">
          Score actuel: {calculateTotalScore()}/30
        </div>

        {currentIndex < questions.length - 1 ? (
          <button onClick={handleNext} className="btn-primary">
            Suivant →
          </button>
        ) : (
          <button
            onClick={handleFinish}
            disabled={isSubmitting}
            className="btn-success"
          >
            {isSubmitting ? 'Envoi...' : 'Terminer et envoyer'}
          </button>
        )}
      </div>
    </div>
  );
}
