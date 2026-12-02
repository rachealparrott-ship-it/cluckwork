export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      batches: {
        Row: {
          created_at: number
          deleted: boolean
          id: string
          incubator_id: string
          name: string
          set_date: string
          status: string
          updated_at: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at: number
          deleted?: boolean
          id: string
          incubator_id: string
          name: string
          set_date: string
          status?: string
          updated_at: number
          user_id?: string
        }
        Update: {
          created_at?: number
          deleted?: boolean
          id?: string
          incubator_id?: string
          name?: string
          set_date?: string
          status?: string
          updated_at?: number
          user_id?: string
        }
        Relationships: []
      }
      birds: {
        Row: {
          breed: string
          breed_uncertain: boolean
          created_at: number
          dam: string
          deleted: boolean
          from_egg_id: string | null
          hatch_date: string | null
          id: string
          name: string
          notes: string
          photo_at: number | null
          sire: string
          updated_at: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          breed?: string
          breed_uncertain?: boolean
          created_at: number
          dam?: string
          deleted?: boolean
          from_egg_id?: string | null
          hatch_date?: string | null
          id: string
          name?: string
          notes?: string
          photo_at?: number | null
          sire?: string
          updated_at: number
          user_id?: string
        }
        Update: {
          breed?: string
          breed_uncertain?: boolean
          created_at?: number
          dam?: string
          deleted?: boolean
          from_egg_id?: string | null
          hatch_date?: string | null
          id?: string
          name?: string
          notes?: string
          photo_at?: number | null
          sire?: string
          updated_at?: number
          user_id?: string
        }
        Relationships: []
      }
      egg_events: {
        Row: {
          at: number
          batch_id: string
          day: number
          deleted: boolean
          egg_id: string
          from_status: string
          id: string
          to_status: string
          updated_at: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          at: number
          batch_id: string
          day: number
          deleted?: boolean
          egg_id: string
          from_status: string
          id: string
          to_status: string
          updated_at: number
          user_id?: string
        }
        Update: {
          at?: number
          batch_id?: string
          day?: number
          deleted?: boolean
          egg_id?: string
          from_status?: string
          id?: string
          to_status?: string
          updated_at?: number
          user_id?: string
        }
        Relationships: []
      }
      eggs: {
        Row: {
          batch_id: string
          breed: string
          breed_uncertain: boolean
          deleted: boolean
          id: string
          label: string
          position: number
          source: string
          status: string
          updated_at: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          breed?: string
          breed_uncertain?: boolean
          deleted?: boolean
          id: string
          label?: string
          position?: number
          source?: string
          status?: string
          updated_at: number
          user_id?: string
        }
        Update: {
          batch_id?: string
          breed?: string
          breed_uncertain?: boolean
          deleted?: boolean
          id?: string
          label?: string
          position?: number
          source?: string
          status?: string
          updated_at?: number
          user_id?: string
        }
        Relationships: []
      }
      incubators: {
        Row: {
          capacity: number
          created_at: number
          deleted: boolean
          id: string
          name: string
          updated_at: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          capacity?: number
          created_at: number
          deleted?: boolean
          id: string
          name: string
          updated_at: number
          user_id?: string
        }
        Update: {
          capacity?: number
          created_at?: number
          deleted?: boolean
          id?: string
          name?: string
          updated_at?: number
          user_id?: string
        }
        Relationships: []
      }
      push_tokens: {
        Row: {
          created_at: string
          timezone: string
          token: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          timezone?: string
          token: string
          user_id?: string
        }
        Update: {
          created_at?: string
          timezone?: string
          token?: string
          user_id?: string
        }
        Relationships: []
      }
      sent_push_reminders: {
        Row: {
          batch_id: string
          kind: string
          sent_at: string
        }
        ComputedFields: never
        Insert: {
          batch_id: string
          kind: string
          sent_at?: string
        }
        Update: {
          batch_id?: string
          kind?: string
          sent_at?: string
        }
        Relationships: []
      }
      sexing_helper_usage: {
        Row: {
          usage_day: string
          user_id: string
          uses: number
        }
        ComputedFields: never
        Insert: {
          usage_day: string
          user_id: string
          uses?: number
        }
        Update: {
          usage_day?: string
          user_id?: string
          uses?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_sexing_helper_use: {
        Args: Record<PropertyKey, never>
        Returns: boolean
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
