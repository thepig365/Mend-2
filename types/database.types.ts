export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          christian_mode: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          christian_mode?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          christian_mode?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      reflections: {
        Row: {
          id: string
          user_id: string
          emotion: string
          user_input: string | null
          ai_summary: string
          reflection_type: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          emotion: string
          user_input?: string | null
          ai_summary: string
          reflection_type: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          emotion?: string
          user_input?: string | null
          ai_summary?: string
          reflection_type?: string
          created_at?: string
          updated_at?: string
        }
      }
      mood_entries: {
        Row: {
          id: string
          user_id: string
          emotion: string
          intensity: number
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          emotion: string
          intensity: number
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          emotion?: string
          intensity?: number
          notes?: string | null
          created_at?: string
        }
      }
      content_library: {
        Row: {
          id: string
          type: 'scripture' | 'quote' | 'poetry' | 'music' | 'art'
          emotion_tags: string[]
          content: Json
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          type: 'scripture' | 'quote' | 'poetry' | 'music' | 'art'
          emotion_tags: string[]
          content: Json
          metadata?: Json
          created_at?: string
        }
        Update: {
          id?: string
          type?: 'scripture' | 'quote' | 'poetry' | 'music' | 'art'
          emotion_tags?: string[]
          content?: Json
          metadata?: Json
          created_at?: string
        }
      }
      emotion_matrix: {
        Row: {
          id: string
          emotion: string
          reflection_type: string
          ai_prompt_template: string
          content_ids: string[]
          created_at: string
        }
        Insert: {
          id?: string
          emotion: string
          reflection_type: string
          ai_prompt_template: string
          content_ids?: string[]
          created_at?: string
        }
        Update: {
          id?: string
          emotion?: string
          reflection_type?: string
          ai_prompt_template?: string
          content_ids?: string[]
          created_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

