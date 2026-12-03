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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      account_invites: {
        Row: {
          accepted_at: string | null
          accepted_user_id: string | null
          app_key: string
          created_at: string
          email: string
          environment: string
          expires_at: string
          id: string
          note: string | null
          owner_email: string | null
          owner_user_id: string
          revoked_at: string | null
          status: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_user_id?: string | null
          app_key: string
          created_at?: string
          email: string
          environment?: string
          expires_at?: string
          id?: string
          note?: string | null
          owner_email?: string | null
          owner_user_id: string
          revoked_at?: string | null
          status?: string
          token: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          accepted_user_id?: string | null
          app_key?: string
          created_at?: string
          email?: string
          environment?: string
          expires_at?: string
          id?: string
          note?: string | null
          owner_email?: string | null
          owner_user_id?: string
          revoked_at?: string | null
          status?: string
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      admin_audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          after: Json | null
          before: Json | null
          created_at: string
          id: string
          reason: string | null
          target_id: string | null
          target_type: string
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          id?: string
          reason?: string | null
          target_id?: string | null
          target_type?: string
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          id?: string
          reason?: string | null
          target_id?: string | null
          target_type?: string
        }
        Relationships: []
      }
      admin_mfa_recovery_codes: {
        Row: {
          code_hash: string
          created_at: string
          id: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          code_hash: string
          created_at?: string
          id?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          code_hash?: string
          created_at?: string
          id?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      admin_roles: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          role: Database["public"]["Enums"]["admin_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["admin_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["admin_role"]
          user_id?: string
        }
        Relationships: []
      }
      admin_users: {
        Row: {
          created_at: string
          id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          user_id?: string
        }
        Relationships: []
      }
      api_rate_limits: {
        Row: {
          bucket: string
          count: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          count?: number
          window_start: string
        }
        Update: {
          bucket?: string
          count?: number
          window_start?: string
        }
        Relationships: []
      }
      app_settings: {
        Row: {
          key: string
          updated_at: string
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      blog_articles: {
        Row: {
          author: string
          category: string
          content: string
          created_at: string
          id: string
          image_url: string
          publish_at: string | null
          published: boolean
          slug: string
          summary: string
          title: string
          unpublish_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string
          category?: string
          content?: string
          created_at?: string
          id?: string
          image_url?: string
          publish_at?: string | null
          published?: boolean
          slug: string
          summary?: string
          title: string
          unpublish_at?: string | null
          updated_at?: string
        }
        Update: {
          author?: string
          category?: string
          content?: string
          created_at?: string
          id?: string
          image_url?: string
          publish_at?: string | null
          published?: boolean
          slug?: string
          summary?: string
          title?: string
          unpublish_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      capability_resources: {
        Row: {
          capability_id: string
          created_at: string
          id: string
          resource_key: string
          resource_type: string
        }
        ComputedFields: never
        Insert: {
          capability_id: string
          created_at?: string
          id?: string
          resource_key: string
          resource_type: string
        }
        Update: {
          capability_id?: string
          created_at?: string
          id?: string
          resource_key?: string
          resource_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "capability_resources_capability_id_fkey"
            columns: ["capability_id"]
            isOneToOne: false
            referencedRelation: "product_capabilities"
            referencedColumns: ["id"]
          },
        ]
      }
      catalog_plans: {
        Row: {
          active: boolean
          annual_lookup_key: string | null
          created_at: string
          cta_label: string
          description: string
          entitlements: NonNullable<Json>
          features: NonNullable<Json>
          id: string
          name: string
          price_lookup_key: string | null
          price_month_cents: number
          price_year_cents: number | null
          product_key: string
          seats: number | null
          sort_order: number
          tier: string
          trial_days: number
          trial_require_card: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          annual_lookup_key?: string | null
          created_at?: string
          cta_label?: string
          description?: string
          entitlements?: NonNullable<Json>
          features?: NonNullable<Json>
          id?: string
          name: string
          price_lookup_key?: string | null
          price_month_cents?: number
          price_year_cents?: number | null
          product_key: string
          seats?: number | null
          sort_order?: number
          tier?: string
          trial_days?: number
          trial_require_card?: boolean
          updated_at?: string
        }
        Update: {
          active?: boolean
          annual_lookup_key?: string | null
          created_at?: string
          cta_label?: string
          description?: string
          entitlements?: NonNullable<Json>
          features?: NonNullable<Json>
          id?: string
          name?: string
          price_lookup_key?: string | null
          price_month_cents?: number
          price_year_cents?: number | null
          product_key?: string
          seats?: number | null
          sort_order?: number
          tier?: string
          trial_days?: number
          trial_require_card?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "catalog_plans_product_key_fkey"
            columns: ["product_key"]
            isOneToOne: false
            referencedRelation: "catalog_products"
            referencedColumns: ["key"]
          },
        ]
      }
      catalog_products: {
        Row: {
          available: boolean
          available_for_purchase: boolean
          available_in_hub: boolean
          beta_note: string | null
          created_at: string
          cta_href: string | null
          cta_label: string
          display_name: string | null
          headline: string | null
          icon: string
          image_alt: string | null
          image_url: string | null
          key: string
          landing: string
          name: string
          price_prefix: string
          short_description: string
          show_on_website: boolean
          sort_order: number
          status: Database["public"]["Enums"]["product_status"]
          subheadline: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          available_for_purchase?: boolean
          available_in_hub?: boolean
          beta_note?: string | null
          created_at?: string
          cta_href?: string | null
          cta_label?: string
          display_name?: string | null
          headline?: string | null
          icon?: string
          image_alt?: string | null
          image_url?: string | null
          key: string
          landing?: string
          name: string
          price_prefix: string
          short_description?: string
          show_on_website?: boolean
          sort_order?: number
          status?: Database["public"]["Enums"]["product_status"]
          subheadline?: string | null
          updated_at?: string
          url?: string
        }
        Update: {
          available?: boolean
          available_for_purchase?: boolean
          available_in_hub?: boolean
          beta_note?: string | null
          created_at?: string
          cta_href?: string | null
          cta_label?: string
          display_name?: string | null
          headline?: string | null
          icon?: string
          image_alt?: string | null
          image_url?: string | null
          key?: string
          landing?: string
          name?: string
          price_prefix?: string
          short_description?: string
          show_on_website?: boolean
          sort_order?: number
          status?: Database["public"]["Enums"]["product_status"]
          subheadline?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      cron_runs: {
        Row: {
          created_at: string
          duration_ms: number
          error: string | null
          finished_at: string | null
          id: string
          job: string
          ok: boolean
          result: NonNullable<Json>
          started_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          duration_ms?: number
          error?: string | null
          finished_at?: string | null
          id?: string
          job: string
          ok?: boolean
          result?: NonNullable<Json>
          started_at?: string
        }
        Update: {
          created_at?: string
          duration_ms?: number
          error?: string | null
          finished_at?: string | null
          id?: string
          job?: string
          ok?: boolean
          result?: NonNullable<Json>
          started_at?: string
        }
        Relationships: []
      }
      customer_notes: {
        Row: {
          author_email: string | null
          author_id: string | null
          body: string
          created_at: string
          customer_email: string
          customer_user_id: string
          id: string
          kind: string
          pinned: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_email?: string | null
          author_id?: string | null
          body: string
          created_at?: string
          customer_email?: string
          customer_user_id: string
          id?: string
          kind?: string
          pinned?: boolean
          updated_at?: string
        }
        Update: {
          author_email?: string | null
          author_id?: string | null
          body?: string
          created_at?: string
          customer_email?: string
          customer_user_id?: string
          id?: string
          kind?: string
          pinned?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      dunning_emails: {
        Row: {
          created_at: string
          email: string | null
          environment: string
          error: string | null
          id: string
          stage: number
          status: string
          stripe_subscription_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string | null
          environment?: string
          error?: string | null
          id?: string
          stage: number
          status?: string
          stripe_subscription_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string | null
          environment?: string
          error?: string | null
          id?: string
          stage?: number
          status?: string
          stripe_subscription_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      dunning_state: {
        Row: {
          amount_due: number | null
          blocked_at: string | null
          created_at: string
          email: string | null
          environment: string
          failed_at: string
          grace_until: string
          invoice_id: string | null
          last_stage: number
          price_id: string | null
          resolved_at: string | null
          stripe_subscription_id: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_due?: number | null
          blocked_at?: string | null
          created_at?: string
          email?: string | null
          environment?: string
          failed_at?: string
          grace_until?: string
          invoice_id?: string | null
          last_stage?: number
          price_id?: string | null
          resolved_at?: string | null
          stripe_subscription_id: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          amount_due?: number | null
          blocked_at?: string | null
          created_at?: string
          email?: string | null
          environment?: string
          failed_at?: string
          grace_until?: string
          invoice_id?: string | null
          last_stage?: number
          price_id?: string | null
          resolved_at?: string | null
          stripe_subscription_id?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      email_queue: {
        Row: {
          attempts: number
          created_at: string
          discard_reason: string | null
          environment: string
          id: string
          idempotency_key: string
          last_error: string | null
          next_attempt_at: string
          recipient: string
          reply_to: string | null
          sent_at: string | null
          status: string
          template: string
          template_data: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          discard_reason?: string | null
          environment?: string
          id?: string
          idempotency_key: string
          last_error?: string | null
          next_attempt_at?: string
          recipient: string
          reply_to?: string | null
          sent_at?: string | null
          status?: string
          template: string
          template_data?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          discard_reason?: string | null
          environment?: string
          id?: string
          idempotency_key?: string
          last_error?: string | null
          next_attempt_at?: string
          recipient?: string
          reply_to?: string | null
          sent_at?: string | null
          status?: string
          template?: string
          template_data?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: []
      }
      entitlement_definitions: {
        Row: {
          created_at: string
          description: string
          id: string
          key: string
          kind: string
          label: string
          product_key: string
          sort_order: number
          unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string
          id?: string
          key: string
          kind?: string
          label: string
          product_key: string
          sort_order?: number
          unit?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          key?: string
          kind?: string
          label?: string
          product_key?: string
          sort_order?: number
          unit?: string
          updated_at?: string
        }
        Relationships: []
      }
      finance_refunds: {
        Row: {
          amount_cents: number
          created_at: string
          created_by: string | null
          created_by_email: string | null
          currency: string
          environment: string
          id: string
          reason: string
          status: string
          stripe_charge_id: string
          stripe_invoice_id: string | null
          stripe_refund_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_cents?: number
          created_at?: string
          created_by?: string | null
          created_by_email?: string | null
          currency?: string
          environment?: string
          id?: string
          reason?: string
          status?: string
          stripe_charge_id: string
          stripe_invoice_id?: string | null
          stripe_refund_id: string
          user_id?: string | null
        }
        Update: {
          amount_cents?: number
          created_at?: string
          created_by?: string | null
          created_by_email?: string | null
          currency?: string
          environment?: string
          id?: string
          reason?: string
          status?: string
          stripe_charge_id?: string
          stripe_invoice_id?: string | null
          stripe_refund_id?: string
          user_id?: string | null
        }
        Relationships: []
      }
      form_submissions: {
        Row: {
          assunto: string | null
          botao: string | null
          created_at: string
          crm_attempts: number
          crm_error: string | null
          crm_lead_id: string | null
          crm_status: string
          crm_synced_at: string | null
          cta_id: string | null
          cta_label: string | null
          cta_page: string | null
          cta_placement: string | null
          duration_ms: number
          email: string | null
          empresa: string | null
          error_message: string | null
          fbc: string | null
          fbclid: string | null
          fbp: string | null
          form_type: string
          gbraid: string | null
          gclid: string | null
          http_status: number | null
          id: string
          landing_page: string | null
          li_fat_id: string | null
          lt_fbclid: string | null
          lt_gbraid: string | null
          lt_gclid: string | null
          lt_landing_page: string | null
          lt_li_fat_id: string | null
          lt_referrer: string | null
          lt_utm_campaign: string | null
          lt_utm_content: string | null
          lt_utm_medium: string | null
          lt_utm_source: string | null
          lt_utm_term: string | null
          lt_wbraid: string | null
          mensagem: string | null
          nome: string | null
          reference_id: string
          referrer: string | null
          segmento: string | null
          source: string | null
          status: string
          tela: string
          telefone: string | null
          utm_campaign: string | null
          utm_content: string | null
          utm_medium: string | null
          utm_source: string | null
          utm_term: string | null
          wbraid: string | null
        }
        ComputedFields: never
        Insert: {
          assunto?: string | null
          botao?: string | null
          created_at?: string
          crm_attempts?: number
          crm_error?: string | null
          crm_lead_id?: string | null
          crm_status?: string
          crm_synced_at?: string | null
          cta_id?: string | null
          cta_label?: string | null
          cta_page?: string | null
          cta_placement?: string | null
          duration_ms?: number
          email?: string | null
          empresa?: string | null
          error_message?: string | null
          fbc?: string | null
          fbclid?: string | null
          fbp?: string | null
          form_type: string
          gbraid?: string | null
          gclid?: string | null
          http_status?: number | null
          id?: string
          landing_page?: string | null
          li_fat_id?: string | null
          lt_fbclid?: string | null
          lt_gbraid?: string | null
          lt_gclid?: string | null
          lt_landing_page?: string | null
          lt_li_fat_id?: string | null
          lt_referrer?: string | null
          lt_utm_campaign?: string | null
          lt_utm_content?: string | null
          lt_utm_medium?: string | null
          lt_utm_source?: string | null
          lt_utm_term?: string | null
          lt_wbraid?: string | null
          mensagem?: string | null
          nome?: string | null
          reference_id: string
          referrer?: string | null
          segmento?: string | null
          source?: string | null
          status: string
          tela?: string
          telefone?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          wbraid?: string | null
        }
        Update: {
          assunto?: string | null
          botao?: string | null
          created_at?: string
          crm_attempts?: number
          crm_error?: string | null
          crm_lead_id?: string | null
          crm_status?: string
          crm_synced_at?: string | null
          cta_id?: string | null
          cta_label?: string | null
          cta_page?: string | null
          cta_placement?: string | null
          duration_ms?: number
          email?: string | null
          empresa?: string | null
          error_message?: string | null
          fbc?: string | null
          fbclid?: string | null
          fbp?: string | null
          form_type?: string
          gbraid?: string | null
          gclid?: string | null
          http_status?: number | null
          id?: string
          landing_page?: string | null
          li_fat_id?: string | null
          lt_fbclid?: string | null
          lt_gbraid?: string | null
          lt_gclid?: string | null
          lt_landing_page?: string | null
          lt_li_fat_id?: string | null
          lt_referrer?: string | null
          lt_utm_campaign?: string | null
          lt_utm_content?: string | null
          lt_utm_medium?: string | null
          lt_utm_source?: string | null
          lt_utm_term?: string | null
          lt_wbraid?: string | null
          mensagem?: string | null
          nome?: string | null
          reference_id?: string
          referrer?: string | null
          segmento?: string | null
          source?: string | null
          status?: string
          tela?: string
          telefone?: string | null
          utm_campaign?: string | null
          utm_content?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          utm_term?: string | null
          wbraid?: string | null
        }
        Relationships: []
      }
      integration_events: {
        Row: {
          app_key: string
          created_at: string
          detail: NonNullable<Json>
          duration_ms: number
          environment: string
          error: string | null
          http_status: number | null
          id: string
          kind: string
          reason: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          app_key?: string
          created_at?: string
          detail?: NonNullable<Json>
          duration_ms?: number
          environment?: string
          error?: string | null
          http_status?: number | null
          id?: string
          kind: string
          reason?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          app_key?: string
          created_at?: string
          detail?: NonNullable<Json>
          duration_ms?: number
          environment?: string
          error?: string | null
          http_status?: number | null
          id?: string
          kind?: string
          reason?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: []
      }
      integration_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      product_capabilities: {
        Row: {
          category: string
          created_at: string
          description: string
          enabled: boolean
          id: string
          key: string
          name: string
          product_key: string
          required_entitlement_key: string | null
          sort_order: number
          updated_at: string
          visibility_scope: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string
          enabled?: boolean
          id?: string
          key: string
          name: string
          product_key: string
          required_entitlement_key?: string | null
          sort_order?: number
          updated_at?: string
          visibility_scope?: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          enabled?: boolean
          id?: string
          key?: string
          name?: string
          product_key?: string
          required_entitlement_key?: string | null
          sort_order?: number
          updated_at?: string
          visibility_scope?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_capabilities_product_key_fkey"
            columns: ["product_key"]
            isOneToOne: false
            referencedRelation: "catalog_products"
            referencedColumns: ["key"]
          },
        ]
      }
      product_images: {
        Row: {
          alt_text: string | null
          image_url: string
          slug: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          alt_text?: string | null
          image_url: string
          slug: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          alt_text?: string | null
          image_url?: string
          slug?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      provision_queue: {
        Row: {
          app_key: string
          attempts: number
          created_at: string
          delivered_at: string | null
          environment: string
          event: string
          id: string
          last_error: string | null
          next_attempt_at: string
          payload: NonNullable<Json>
          price_id: string | null
          status: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          app_key: string
          attempts?: number
          created_at?: string
          delivered_at?: string | null
          environment?: string
          event: string
          id?: string
          last_error?: string | null
          next_attempt_at?: string
          payload?: NonNullable<Json>
          price_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          app_key?: string
          attempts?: number
          created_at?: string
          delivered_at?: string | null
          environment?: string
          event?: string
          id?: string
          last_error?: string | null
          next_attempt_at?: string
          payload?: NonNullable<Json>
          price_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      sso_tokens: {
        Row: {
          app_key: string
          created_at: string
          created_by_admin: string | null
          expires_at: string
          id: string
          jti: string
          purpose: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          app_key: string
          created_at?: string
          created_by_admin?: string | null
          expires_at: string
          id?: string
          jti: string
          purpose?: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          app_key?: string
          created_at?: string
          created_by_admin?: string | null
          expires_at?: string
          id?: string
          jti?: string
          purpose?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      subscription_events: {
        Row: {
          created_at: string
          environment: string
          event_type: string
          id: string
          price_id: string | null
          reason: string | null
          stripe_subscription_id: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          environment?: string
          event_type: string
          id?: string
          price_id?: string | null
          reason?: string | null
          stripe_subscription_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          environment?: string
          event_type?: string
          id?: string
          price_id?: string | null
          reason?: string | null
          stripe_subscription_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          courtesy_note: string | null
          created_at: string | null
          credit_anchor: string | null
          credit_anchor_source: string | null
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          granted_by: string | null
          id: string
          is_courtesy: boolean
          last_event_created: string | null
          last_event_id: string | null
          price_id: string
          product_id: string
          seats_override: number | null
          seats_reported_at: string | null
          seats_reported_ts: string | null
          seats_used: number | null
          status: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          courtesy_note?: string | null
          created_at?: string | null
          credit_anchor?: string | null
          credit_anchor_source?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          granted_by?: string | null
          id?: string
          is_courtesy?: boolean
          last_event_created?: string | null
          last_event_id?: string | null
          price_id: string
          product_id: string
          seats_override?: number | null
          seats_reported_at?: string | null
          seats_reported_ts?: string | null
          seats_used?: number | null
          status?: string
          stripe_customer_id: string
          stripe_subscription_id: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          courtesy_note?: string | null
          created_at?: string | null
          credit_anchor?: string | null
          credit_anchor_source?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          granted_by?: string | null
          id?: string
          is_courtesy?: boolean
          last_event_created?: string | null
          last_event_id?: string | null
          price_id?: string
          product_id?: string
          seats_override?: number | null
          seats_reported_at?: string | null
          seats_reported_ts?: string | null
          seats_used?: number | null
          status?: string
          stripe_customer_id?: string
          stripe_subscription_id?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      support_sessions: {
        Row: {
          actor_email: string
          actor_id: string
          actor_name: string
          app_key: string
          created_at: string
          ended_at: string | null
          ended_reason: string | null
          environment: string
          id: string
          jti: string
          reason: string
          revoked_by: string | null
          role: string
          session_expires_at: string | null
          tenant_id: string
          ticket: string | null
          token_expires_at: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          actor_email: string
          actor_id: string
          actor_name?: string
          app_key: string
          created_at?: string
          ended_at?: string | null
          ended_reason?: string | null
          environment?: string
          id?: string
          jti: string
          reason: string
          revoked_by?: string | null
          role: string
          session_expires_at?: string | null
          tenant_id: string
          ticket?: string | null
          token_expires_at: string
          used_at?: string | null
        }
        Update: {
          actor_email?: string
          actor_id?: string
          actor_name?: string
          app_key?: string
          created_at?: string
          ended_at?: string | null
          ended_reason?: string | null
          environment?: string
          id?: string
          jti?: string
          reason?: string
          revoked_by?: string | null
          role?: string
          session_expires_at?: string | null
          tenant_id?: string
          ticket?: string | null
          token_expires_at?: string
          used_at?: string | null
        }
        Relationships: []
      }
      webhook_events: {
        Row: {
          attempts: number
          claimed_at: string
          created_at: string
          duration_ms: number
          environment: string
          error: string | null
          event_type: string
          id: string
          processed_at: string | null
          status: string
          stripe_event_id: string | null
          summary: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          claimed_at?: string
          created_at?: string
          duration_ms?: number
          environment?: string
          error?: string | null
          event_type: string
          id?: string
          processed_at?: string | null
          status?: string
          stripe_event_id?: string | null
          summary?: NonNullable<Json>
        }
        Update: {
          attempts?: number
          claimed_at?: string
          created_at?: string
          duration_ms?: number
          environment?: string
          error?: string | null
          event_type?: string
          id?: string
          processed_at?: string | null
          status?: string
          stripe_event_id?: string | null
          summary?: NonNullable<Json>
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_blog_schedule: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      hit_rate_limit: {
        Args: { _bucket: string; _limit: number }
        Returns: boolean
      }
      prune_operational_logs: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      verify_cron_key: {
        Args: { _name: string; _value: string }
        Returns: boolean
      }
    }
    Enums: {
      admin_role:
        | "superadmin"
        | "financeiro"
        | "comercial"
        | "suporte"
        | "produto"
      product_status:
        | "active"
        | "development"
        | "beta"
        | "paused"
        | "discontinued"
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
      admin_role: [
        "superadmin",
        "financeiro",
        "comercial",
        "suporte",
        "produto",
      ],
      product_status: [
        "active",
        "development",
        "beta",
        "paused",
        "discontinued",
      ],
    },
  },
} as const
