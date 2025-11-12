import { createClient } from '@/lib/supabase/server';
import { Emotion, Reflection, MoodEntry } from '@/types';

export async function getUserProfile(userId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) throw error;
  return data;
}

export async function createReflection(
  userId: string,
  emotion: Emotion,
  userInput: string | null,
  aiSummary: string,
  reflectionType: string
) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('reflections')
    .insert({
      user_id: userId,
      emotion,
      user_input: userInput,
      ai_summary: aiSummary,
      reflection_type: reflectionType,
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function getReflections(userId: string, limit: number = 50) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('reflections')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return data as Reflection[];
}

export async function getReflectionById(userId: string, reflectionId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('reflections')
    .select('*')
    .eq('id', reflectionId)
    .eq('user_id', userId)
    .single();
  
  if (error) throw error;
  return data as Reflection;
}

export async function createMoodEntry(
  userId: string,
  emotion: Emotion,
  intensity: number,
  notes: string | null = null
) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('mood_entries')
    .insert({
      user_id: userId,
      emotion,
      intensity,
      notes,
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function getMoodEntries(userId: string, days: number = 30) {
  const supabase = await createClient();
  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - days);
  
  const { data, error } = await supabase
    .from('mood_entries')
    .select('*')
    .eq('user_id', userId)
    .gte('created_at', cutoffDate.toISOString())
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data as MoodEntry[];
}

export async function getContentByEmotion(emotion: Emotion, type?: string) {
  const supabase = await createClient();
  let query = supabase
    .from('content_library')
    .select('*')
    .contains('emotion_tags', [emotion]);
  
  if (type) {
    query = query.eq('type', type);
  }
  
  const { data, error } = await query.maybeSingle();
  
  if (error && error.code !== 'PGRST116') throw error;
  return data;
}

export async function getRandomContentByEmotion(emotion: Emotion, type: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('content_library')
    .select('*')
    .contains('emotion_tags', [emotion])
    .eq('type', type);
  
  if (error) throw error;
  if (!data || data.length === 0) return null;
  
  const randomIndex = Math.floor(Math.random() * data.length);
  return data[randomIndex];
}

export async function getReflectionStats(userId: string) {
  const supabase = await createClient();
  
  // Total reflections
  const { count: totalReflections } = await supabase
    .from('reflections')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId);
  
  // Reflections this week
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 7);
  const { count: weeklyReflections } = await supabase
    .from('reflections')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .gte('created_at', weekStart.toISOString());
  
  // Mood entries this week
  const { count: weeklyMoods } = await supabase
    .from('mood_entries')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .gte('created_at', weekStart.toISOString());
  
  return {
    totalReflections: totalReflections || 0,
    weeklyReflections: weeklyReflections || 0,
    weeklyMoods: weeklyMoods || 0,
  };
}

