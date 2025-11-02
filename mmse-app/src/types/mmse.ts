export interface MMSETest {
  id?: string;
  patient_name: string;
  test_date: string;
  scores: Record<string, number>;
  total_score: number;
  photo_question_29?: string;
  photo_question_30?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Question {
  id: number;
  section: string;
  text: string;
  type: 'radio' | 'text' | 'action' | 'photo' | 'image';
  maxScore: number;
  options?: string[];
  image?: string;
  instruction?: string;
}
