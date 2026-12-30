import { supabase } from './supabase';

export async function recordHallVisit(hallId: string): Promise<void> {
  const { error } = await supabase.rpc('record_hall_visit', { p_hall_id: hallId });
  if (error) {
    console.error('Failed to record hall visit', error);
  }
}

export interface QuizSubmission {
  hallId: string;
  score: number;
  total: number;
}

export async function recordQuizAttempt({ hallId, score, total }: QuizSubmission): Promise<void> {
  const { error } = await supabase.from('quiz_attempts').insert({ hall_id: hallId, score, total });
  if (error) {
    console.error('Failed to record quiz attempt', error);
  }
}
