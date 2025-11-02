import type { Question } from '../types/mmse';

interface QuestionCardProps {
  question: Question;
  score: number;
  onScoreChange: (questionId: number, score: number) => void;
  onPhotoCapture?: (questionId: number, photo: string) => void;
  photo?: string;
}

export default function QuestionCard({
  question,
  score,
  onScoreChange,
  onPhotoCapture,
  photo
}: QuestionCardProps) {

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onPhotoCapture) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onPhotoCapture(question.id, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const renderImage = () => {
    if (question.image === 'pencil') {
      return (
        <div className="question-image">
          <img
            src="https://images.pexels.com/photos/159832/pencil-education-pencil-sharpener-art-supplies-159832.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Crayon"
          />
        </div>
      );
    }
    if (question.image === 'watch') {
      return (
        <div className="question-image">
          <img
            src="https://images.pexels.com/photos/277319/pexels-photo-277319.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Montre"
          />
        </div>
      );
    }
    return null;
  };

  const renderCloseEyesImage = () => {
    if (question.id === 28) {
      return (
        <div className="close-eyes-display">
          <div className="close-eyes-text">FERMEZ LES YEUX</div>
          <svg className="pentagon-diagram" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,30 130,30 150,80 90,130 10,80" fill="none" stroke="#000" strokeWidth="2"/>
            <polygon points="150,80 230,80 250,130 190,180 110,130" fill="none" stroke="#000" strokeWidth="2"/>
            <rect x="90" y="80" width="60" height="50" fill="none" stroke="#000" strokeWidth="2"/>
          </svg>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="question-card">
      <div className="question-header">
        <span className="question-section">{question.section}</span>
        <span className="question-score">Score: {score}/{question.maxScore}</span>
      </div>

      {question.instruction && (
        <div className="question-instruction">
          <strong>Consigne :</strong> {question.instruction}
        </div>
      )}

      <div className="question-text">
        <strong>Question {question.id}:</strong> {question.text}
      </div>

      {renderImage()}
      {renderCloseEyesImage()}

      {question.type === 'photo' && (
        <div className="photo-capture">
          <input
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            id={`photo-${question.id}`}
            className="file-input"
          />
          <label htmlFor={`photo-${question.id}`} className="btn-secondary">
            📷 Prendre une photo
          </label>
          {photo && (
            <div className="photo-preview">
              <img src={photo} alt="Capture" />
            </div>
          )}
        </div>
      )}

      <div className="question-options">
        {question.options?.map((option) => (
          <label key={option} className="radio-option">
            <input
              type="radio"
              name={`question-${question.id}`}
              checked={option === 'Correct' ? score === 1 : score === 0}
              onChange={() => onScoreChange(question.id, option === 'Correct' ? 1 : 0)}
            />
            <span>{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
