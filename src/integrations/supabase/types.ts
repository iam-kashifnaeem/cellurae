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
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      agreements: {
        Row: {
          client_age: number | null
          client_email: string
          client_name: string
          client_phone: string | null
          created_at: string
          created_by: string | null
          id: string
          member_id: string | null
          notes: string | null
          program_duration: string | null
          program_start_date: string | null
          sent_at: string | null
          sign_token: string
          signed_at: string | null
          signed_ip: string | null
          signed_name: string | null
          signed_pdf_path: string | null
          starting_weight_kg: number | null
          status: Database["public"]["Enums"]["agreement_status"]
          updated_at: string
          wellness_goal: string | null
        }
        Insert: {
          client_age?: number | null
          client_email: string
          client_name: string
          client_phone?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          member_id?: string | null
          notes?: string | null
          program_duration?: string | null
          program_start_date?: string | null
          sent_at?: string | null
          sign_token?: string
          signed_at?: string | null
          signed_ip?: string | null
          signed_name?: string | null
          signed_pdf_path?: string | null
          starting_weight_kg?: number | null
          status?: Database["public"]["Enums"]["agreement_status"]
          updated_at?: string
          wellness_goal?: string | null
        }
        Update: {
          client_age?: number | null
          client_email?: string
          client_name?: string
          client_phone?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          member_id?: string | null
          notes?: string | null
          program_duration?: string | null
          program_start_date?: string | null
          sent_at?: string | null
          sign_token?: string
          signed_at?: string | null
          signed_ip?: string | null
          signed_name?: string | null
          signed_pdf_path?: string | null
          starting_weight_kg?: number | null
          status?: Database["public"]["Enums"]["agreement_status"]
          updated_at?: string
          wellness_goal?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agreements_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "community_members"
            referencedColumns: ["id"]
          },
        ]
      }
      business_inquiries: {
        Row: {
          admin_notes: string
          created_at: string
          deadline: string | null
          details: Json
          email: string
          id: string
          kind: string
          name: string
          organization: string
          phone: string
          renewal_date: string | null
          service_slug: string | null
          source_path: string | null
          stage: string
          submission_key: string | null
          updated_at: string
        }
        Insert: {
          admin_notes?: string
          created_at?: string
          deadline?: string | null
          details?: Json
          email: string
          id?: string
          kind: string
          name: string
          organization?: string
          phone: string
          renewal_date?: string | null
          service_slug?: string | null
          source_path?: string | null
          stage?: string
          submission_key?: string | null
          updated_at?: string
        }
        Update: {
          admin_notes?: string
          created_at?: string
          deadline?: string | null
          details?: Json
          email?: string
          id?: string
          kind?: string
          name?: string
          organization?: string
          phone?: string
          renewal_date?: string | null
          service_slug?: string | null
          source_path?: string | null
          stage?: string
          submission_key?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      campaigns: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          landing_url: string | null
          name: string
          slug: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          landing_url?: string | null
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          landing_url?: string | null
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      collection_admin_audit: {
        Row: {
          actor_id: string | null
          created_at: string
          entity: string
          id: string
          next_status: string | null
          previous_status: string | null
          record_key: string
        }
        Insert: {
          actor_id?: string | null
          created_at?: string
          entity: string
          id?: string
          next_status?: string | null
          previous_status?: string | null
          record_key: string
        }
        Update: {
          actor_id?: string | null
          created_at?: string
          entity?: string
          id?: string
          next_status?: string | null
          previous_status?: string | null
          record_key?: string
        }
        Relationships: []
      }
      collection_business_profile: {
        Row: {
          address: string
          cage_code: string
          certifications: string
          contact_email: string
          contact_phone: string
          coverage: string
          credentials: string
          id: number
          insurance: string
          legal_name: string
          naics_codes: string
          partner_capabilities: string
          uei: string
          updated_at: string
          vendor_registration: string
          verified: boolean
        }
        Insert: {
          address?: string
          cage_code?: string
          certifications?: string
          contact_email?: string
          contact_phone?: string
          coverage?: string
          credentials?: string
          id?: number
          insurance?: string
          legal_name?: string
          naics_codes?: string
          partner_capabilities?: string
          uei?: string
          updated_at?: string
          vendor_registration?: string
          verified?: boolean
        }
        Update: {
          address?: string
          cage_code?: string
          certifications?: string
          contact_email?: string
          contact_phone?: string
          coverage?: string
          credentials?: string
          id?: number
          insurance?: string
          legal_name?: string
          naics_codes?: string
          partner_capabilities?: string
          uei?: string
          updated_at?: string
          vendor_registration?: string
          verified?: boolean
        }
        Relationships: []
      }
      collection_services: {
        Row: {
          approval_notes: string
          audience: string
          availability: string
          booking_method: string
          buffer_minutes: number
          cta_destination: string
          daily_capacity: number
          description: string
          duration_minutes: number | null
          name: string
          partner_dependencies: string
          preparation_instructions: string
          price_cents: number | null
          qualification_requirements: string
          readiness_verified: boolean
          service_location: string
          slug: string
          status: string
          updated_at: string
        }
        Insert: {
          approval_notes?: string
          audience?: string
          availability?: string
          booking_method?: string
          buffer_minutes?: number
          cta_destination?: string
          daily_capacity?: number
          description?: string
          duration_minutes?: number | null
          name: string
          partner_dependencies?: string
          preparation_instructions?: string
          price_cents?: number | null
          qualification_requirements?: string
          readiness_verified?: boolean
          service_location?: string
          slug: string
          status?: string
          updated_at?: string
        }
        Update: {
          approval_notes?: string
          audience?: string
          availability?: string
          booking_method?: string
          buffer_minutes?: number
          cta_destination?: string
          daily_capacity?: number
          description?: string
          duration_minutes?: number | null
          name?: string
          partner_dependencies?: string
          preparation_instructions?: string
          price_cents?: number | null
          qualification_requirements?: string
          readiness_verified?: boolean
          service_location?: string
          slug?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      community_members: {
        Row: {
          access_status: Database["public"]["Enums"]["access_status"]
          amount_paid_cents: number | null
          category: Database["public"]["Enums"]["member_category"]
          created_at: string
          date_of_birth: string | null
          doctor_referral: boolean
          email: string
          follow_up_status: Database["public"]["Enums"]["member_follow_up_status"]
          id: string
          joined_at: string | null
          journey_status: Database["public"]["Enums"]["journey_status"]
          name: string
          notes: string | null
          paid_at: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          phone: string | null
          source: string | null
          starting_weight_kg: number | null
          updated_at: string
          wellness_goal: string | null
        }
        Insert: {
          access_status?: Database["public"]["Enums"]["access_status"]
          amount_paid_cents?: number | null
          category?: Database["public"]["Enums"]["member_category"]
          created_at?: string
          date_of_birth?: string | null
          doctor_referral?: boolean
          email: string
          follow_up_status?: Database["public"]["Enums"]["member_follow_up_status"]
          id?: string
          joined_at?: string | null
          journey_status?: Database["public"]["Enums"]["journey_status"]
          name: string
          notes?: string | null
          paid_at?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          phone?: string | null
          source?: string | null
          starting_weight_kg?: number | null
          updated_at?: string
          wellness_goal?: string | null
        }
        Update: {
          access_status?: Database["public"]["Enums"]["access_status"]
          amount_paid_cents?: number | null
          category?: Database["public"]["Enums"]["member_category"]
          created_at?: string
          date_of_birth?: string | null
          doctor_referral?: boolean
          email?: string
          follow_up_status?: Database["public"]["Enums"]["member_follow_up_status"]
          id?: string
          joined_at?: string | null
          journey_status?: Database["public"]["Enums"]["journey_status"]
          name?: string
          notes?: string | null
          paid_at?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          phone?: string | null
          source?: string | null
          starting_weight_kg?: number | null
          updated_at?: string
          wellness_goal?: string | null
        }
        Relationships: []
      }
      consultation_leads: {
        Row: {
          created_at: string
          email: string
          follow_up_status: Database["public"]["Enums"]["follow_up_status"]
          goal: string
          id: string
          interest_type: Database["public"]["Enums"]["interest_type"]
          name: string
          notes: string | null
          phone: string
          source: string | null
          source_path: string | null
          submission_key: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          follow_up_status?: Database["public"]["Enums"]["follow_up_status"]
          goal: string
          id?: string
          interest_type?: Database["public"]["Enums"]["interest_type"]
          name: string
          notes?: string | null
          phone: string
          source?: string | null
          source_path?: string | null
          submission_key?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          follow_up_status?: Database["public"]["Enums"]["follow_up_status"]
          goal?: string
          id?: string
          interest_type?: Database["public"]["Enums"]["interest_type"]
          name?: string
          notes?: string | null
          phone?: string
          source?: string | null
          source_path?: string | null
          submission_key?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      consultations: {
        Row: {
          contact_email: string
          contact_name: string
          created_at: string
          follow_up_needed: boolean
          goals_discussed: string | null
          id: string
          lead_id: string | null
          member_id: string | null
          notes: string | null
          recommended_next_step: string | null
          scheduled_at: string | null
          status: Database["public"]["Enums"]["consultation_status"]
          updated_at: string
        }
        Insert: {
          contact_email: string
          contact_name: string
          created_at?: string
          follow_up_needed?: boolean
          goals_discussed?: string | null
          id?: string
          lead_id?: string | null
          member_id?: string | null
          notes?: string | null
          recommended_next_step?: string | null
          scheduled_at?: string | null
          status?: Database["public"]["Enums"]["consultation_status"]
          updated_at?: string
        }
        Update: {
          contact_email?: string
          contact_name?: string
          created_at?: string
          follow_up_needed?: boolean
          goals_discussed?: string | null
          id?: string
          lead_id?: string | null
          member_id?: string | null
          notes?: string | null
          recommended_next_step?: string | null
          scheduled_at?: string | null
          status?: Database["public"]["Enums"]["consultation_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultations_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "consultation_leads"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultations_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "community_members"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_product_purchases: {
        Row: {
          amount_cents: number | null
          client_email: string
          client_name: string | null
          created_at: string
          delivered_at: string | null
          delivery_status: Database["public"]["Enums"]["purchase_delivery_status"]
          id: string
          notes: string | null
          product_id: string | null
          purchased_at: string
          stripe_session_id: string | null
          updated_at: string
        }
        Insert: {
          amount_cents?: number | null
          client_email: string
          client_name?: string | null
          created_at?: string
          delivered_at?: string | null
          delivery_status?: Database["public"]["Enums"]["purchase_delivery_status"]
          id?: string
          notes?: string | null
          product_id?: string | null
          purchased_at?: string
          stripe_session_id?: string | null
          updated_at?: string
        }
        Update: {
          amount_cents?: number | null
          client_email?: string
          client_name?: string | null
          created_at?: string
          delivered_at?: string | null
          delivery_status?: Database["public"]["Enums"]["purchase_delivery_status"]
          id?: string
          notes?: string | null
          product_id?: string | null
          purchased_at?: string
          stripe_session_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "digital_product_purchases_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "digital_products"
            referencedColumns: ["id"]
          },
        ]
      }
      digital_products: {
        Row: {
          bundle_includes: string[]
          category: string | null
          compare_at_price_cents: number | null
          cover_image_url: string | null
          created_at: string
          created_by: string | null
          email_delivery_enabled: boolean
          expected_focus: string | null
          full_details: string | null
          how_to_use: string | null
          id: string
          notes: string | null
          pdf_storage_path: string | null
          pdf_storage_paths: string[]
          price_cents: number
          short_description: string | null
          slug: string
          sort_order: number
          status: Database["public"]["Enums"]["digital_product_status"]
          stripe_payment_link: string | null
          stripe_price_id: string | null
          title: string
          updated_at: string
          whats_included: string | null
          who_its_for: string | null
        }
        Insert: {
          bundle_includes?: string[]
          category?: string | null
          compare_at_price_cents?: number | null
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          email_delivery_enabled?: boolean
          expected_focus?: string | null
          full_details?: string | null
          how_to_use?: string | null
          id?: string
          notes?: string | null
          pdf_storage_path?: string | null
          pdf_storage_paths?: string[]
          price_cents?: number
          short_description?: string | null
          slug: string
          sort_order?: number
          status?: Database["public"]["Enums"]["digital_product_status"]
          stripe_payment_link?: string | null
          stripe_price_id?: string | null
          title: string
          updated_at?: string
          whats_included?: string | null
          who_its_for?: string | null
        }
        Update: {
          bundle_includes?: string[]
          category?: string | null
          compare_at_price_cents?: number | null
          cover_image_url?: string | null
          created_at?: string
          created_by?: string | null
          email_delivery_enabled?: boolean
          expected_focus?: string | null
          full_details?: string | null
          how_to_use?: string | null
          id?: string
          notes?: string | null
          pdf_storage_path?: string | null
          pdf_storage_paths?: string[]
          price_cents?: number
          short_description?: string | null
          slug?: string
          sort_order?: number
          status?: Database["public"]["Enums"]["digital_product_status"]
          stripe_payment_link?: string | null
          stripe_price_id?: string | null
          title?: string
          updated_at?: string
          whats_included?: string | null
          who_its_for?: string | null
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      member_documents: {
        Row: {
          created_at: string
          document_type: string | null
          id: string
          member_id: string | null
          notes: string | null
          signed: boolean
          signed_at: string | null
          storage_path: string
          title: string
          uploaded_by: string | null
        }
        Insert: {
          created_at?: string
          document_type?: string | null
          id?: string
          member_id?: string | null
          notes?: string | null
          signed?: boolean
          signed_at?: string | null
          storage_path: string
          title: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          document_type?: string | null
          id?: string
          member_id?: string | null
          notes?: string | null
          signed?: boolean
          signed_at?: string | null
          storage_path?: string
          title?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "member_documents_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "community_members"
            referencedColumns: ["id"]
          },
        ]
      }
      procurement_document_requests: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          inquiry_id: string
          token: string
        }
        Insert: {
          created_at?: string
          expires_at?: string
          id?: string
          inquiry_id: string
          token?: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          inquiry_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "procurement_document_requests_inquiry_id_fkey"
            columns: ["inquiry_id"]
            isOneToOne: false
            referencedRelation: "business_inquiries"
            referencedColumns: ["id"]
          },
        ]
      }
      procurement_documents: {
        Row: {
          id: string
          original_name: string
          request_id: string
          storage_path: string
          uploaded_at: string
        }
        Insert: {
          id?: string
          original_name: string
          request_id: string
          storage_path: string
          uploaded_at?: string
        }
        Update: {
          id?: string
          original_name?: string
          request_id?: string
          storage_path?: string
          uploaded_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "procurement_documents_request_id_fkey"
            columns: ["request_id"]
            isOneToOne: false
            referencedRelation: "procurement_document_requests"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      team_invites: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          id: string
          invited_by: string | null
          revoked_at: string | null
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
        }
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          id?: string
          invited_by?: string | null
          revoked_at?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          id?: string
          invited_by?: string | null
          revoked_at?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_collection_services: {
        Args: never
        Returns: {
          approval_notes: string
          audience: string
          availability: string
          booking_method: string
          buffer_minutes: number
          cta_destination: string
          daily_capacity: number
          description: string
          duration_minutes: number | null
          name: string
          partner_dependencies: string
          preparation_instructions: string
          price_cents: number | null
          qualification_requirements: string
          readiness_verified: boolean
          service_location: string
          slug: string
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "collection_services"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: { Args: never; Returns: undefined }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      get_agreement_by_token: {
        Args: { _token: string }
        Returns: {
          client_age: number | null
          client_email: string
          client_name: string
          client_phone: string | null
          created_at: string
          created_by: string | null
          id: string
          member_id: string | null
          notes: string | null
          program_duration: string | null
          program_start_date: string | null
          sent_at: string | null
          sign_token: string
          signed_at: string | null
          signed_ip: string | null
          signed_name: string | null
          signed_pdf_path: string | null
          starting_weight_kg: number | null
          status: Database["public"]["Enums"]["agreement_status"]
          updated_at: string
          wellness_goal: string | null
        }
        SetofOptions: {
          from: "*"
          to: "agreements"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      save_website_inquiry: { Args: { payload: Json }; Returns: string }
      sign_agreement_by_token: {
        Args: {
          _signed_ip?: string
          _signed_name: string
          _signed_pdf_path: string
          _token: string
        }
        Returns: {
          client_age: number | null
          client_email: string
          client_name: string
          client_phone: string | null
          created_at: string
          created_by: string | null
          id: string
          member_id: string | null
          notes: string | null
          program_duration: string | null
          program_start_date: string | null
          sent_at: string | null
          sign_token: string
          signed_at: string | null
          signed_ip: string | null
          signed_name: string | null
          signed_pdf_path: string | null
          starting_weight_kg: number | null
          status: Database["public"]["Enums"]["agreement_status"]
          updated_at: string
          wellness_goal: string | null
        }
        SetofOptions: {
          from: "*"
          to: "agreements"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      submit_business_inquiry: { Args: { payload: Json }; Returns: string }
    }
    Enums: {
      access_status: "active" | "suspended" | "revoked" | "pending"
      agreement_status: "draft" | "sent" | "signed" | "void"
      app_role: "admin" | "user" | "staff"
      consultation_status: "scheduled" | "completed" | "no_show" | "cancelled"
      digital_product_status: "draft" | "published" | "hidden"
      follow_up_status: "new" | "contacted" | "converted" | "closed"
      interest_type:
        | "Community"
        | "Consultation"
        | "Products"
        | "Coaching"
        | "Laboratory"
        | "Advanced Wellness"
        | "Integrative Wellness"
        | "Nutrition"
        | "Hormonal Education"
        | "General"
        | "Wellness & Longevity"
        | "Weight Management"
        | "Digital Products"
      journey_status: "active" | "paused" | "completed"
      member_category:
        | "community_only"
        | "community_plus_nutrition"
        | "community_plus_products"
        | "community_plus_advanced"
        | "community_plus_multiple"
      member_follow_up_status: "none" | "waiting" | "done"
      payment_status: "unpaid" | "paid" | "refunded" | "comped"
      purchase_delivery_status: "pending" | "sent" | "failed"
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
    Enums: {
      access_status: ["active", "suspended", "revoked", "pending"],
      agreement_status: ["draft", "sent", "signed", "void"],
      app_role: ["admin", "user", "staff"],
      consultation_status: ["scheduled", "completed", "no_show", "cancelled"],
      digital_product_status: ["draft", "published", "hidden"],
      follow_up_status: ["new", "contacted", "converted", "closed"],
      interest_type: [
        "Community",
        "Consultation",
        "Products",
        "Coaching",
        "Laboratory",
        "Advanced Wellness",
        "Integrative Wellness",
        "Nutrition",
        "Hormonal Education",
        "General",
        "Wellness & Longevity",
        "Weight Management",
        "Digital Products",
      ],
      journey_status: ["active", "paused", "completed"],
      member_category: [
        "community_only",
        "community_plus_nutrition",
        "community_plus_products",
        "community_plus_advanced",
        "community_plus_multiple",
      ],
      member_follow_up_status: ["none", "waiting", "done"],
      payment_status: ["unpaid", "paid", "refunded", "comped"],
      purchase_delivery_status: ["pending", "sent", "failed"],
    },
  },
} as const
