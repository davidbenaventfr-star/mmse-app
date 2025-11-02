/*
  # Création de la table pour les tests MMSE

  1. Nouvelle table
    - `mmse_tests`
      - `id` (uuid, clé primaire)
      - `patient_name` (text) - Nom du patient
      - `test_date` (date) - Date du test
      - `scores` (jsonb) - Scores détaillés pour chaque question
      - `total_score` (integer) - Score total sur 30
      - `photo_question_29` (text) - URL ou base64 de la photo de la phrase écrite
      - `photo_question_30` (text) - URL ou base64 de la photo du dessin
      - `created_at` (timestamp) - Date de création
      - `updated_at` (timestamp) - Date de mise à jour

  2. Sécurité
    - Active RLS sur la table `mmse_tests`
    - Ajoute une politique permettant toutes les opérations (un seul médecin)
*/

CREATE TABLE IF NOT EXISTS mmse_tests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name text NOT NULL,
  test_date date NOT NULL,
  scores jsonb NOT NULL DEFAULT '{}',
  total_score integer NOT NULL DEFAULT 0,
  photo_question_29 text,
  photo_question_30 text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE mmse_tests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Autoriser toutes les opérations pour le médecin"
  ON mmse_tests
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);