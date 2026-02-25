import type { AnalyticEvent } from '@repo/libs/web-analytics/core/models/analytic-event';
import { AnalyticsProvider } from '@repo/libs/web-analytics/core/analytics-provider';

import { ANALYTIC_EVENTS } from '@/constants/analytic-events';

export class GtmWrapper extends AnalyticsProvider {
  constructor(private analyticProvider: AnalyticsProvider) {
    super();
  }

  log(event: AnalyticEvent): void {
    switch (event.id) {
      case ANALYTIC_EVENTS.nothing.id:
        this.analyticProvider.log(event);
        break;
      default:
        event.match({
          event: ANALYTIC_EVENTS.login_completed,
          callback: (ev) => {
            const loginEvent = ev.extractProperties([
              'page_name',
              'slug',
              'source',
              'user_id',
              'name',
              'email',
              'user_account_status',
              'user_plan_period',
              'distinct_id',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'utm_plan',
              'utm_model',
              'user_plan',
              'device',
            ]);
            this.analyticProvider.log(loginEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.session_start,
          callback: (ev) => {
            const sessionStartEvent = ev.extractProperties([
              'page_name',
              'source',
              'slug',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'utm_plan',
              'utm_model',
              'device',
            ]);
            this.analyticProvider.log(sessionStartEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.signup_completed,
          callback: (ev) => {
            const signupEvent = ev.extractProperties([
              'page_name',
              'source',
              'slug',
              'user_id',
              'name',
              'email',
              'user_account_status',
              'user_plan_period',
              'distinct_id',
              'trigger',
              'signup_channel',
              'first_page_view',
              'signup_cta',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'utm_plan',
              'utm_model',
              'user_plan',
              'device',
            ]);
            this.analyticProvider.log(signupEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.add_to_cart,
          callback: (ev) => {
            const addToCartEvent = ev.extractProperties([
              'amount',
              'currency',
              'plan_period_clicked',
              'trigger',
              'page_name',
              'model_name',
              'atc_cta_source',
              'slug',
              'source',
              'email',
              'user_id',
              'user_account_status',
              'user_plan_period',
              'distinct_id',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'device',
            ]);
            this.analyticProvider.log(addToCartEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.purchased,
          callback: (ev) => {
            const purchasedEvent = ev.extractProperties([
              'amount_charged',
              'amount',
              'currency',
              'subscription_upgrade',
              'subscription_downgrade',
              'payment_method',
              'trigger',
              'page_name',
              'source',
              'slug',
              'email',
              'user_id',
              'user_account_status',
              'old_plan_period',
              'user_plan_period',
              'distinct_id',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'utm_plan',
              'utm_model',
              'user_plan',
              'tokens_amount',
              'device',
            ]);
            this.analyticProvider.log(purchasedEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.chat_generation,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'file_upload_type',
              'upload_used',
              'presets',
              'prompt_text',
              'processing_error',
              'processing_status',
              'page_name',
              'slug',
              'source',
              'email',
              'user_id',
              'regeneration',
              'user_account_status',
              'user_plan_period',
              'model',
              'message_id',
              'chat_id',
              'distinct_id',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'utm_plan',
              'utm_model',
              'user_plan',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.subscription_popup_action,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'trigger',
              'action',
              'type',
              'page_name',
              'source',
              'slug',
              'email',
              'user_id',
              'user_account_status',
              'user_plan_period',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'user_plan',
              'utm_plan',
              'utm_model',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });
        event.match({
          event: ANALYTIC_EVENTS.subscription_basic_to_standard,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'trigger',
              'action',
              'type',
              'page_name',
              'source',
              'slug',
              'email',
              'user_id',
              'user_account_status',
              'user_plan_period',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'user_plan',
              'utm_plan',
              'utm_model',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.error_log,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'error_message',
              'model',
              'error_digest',
              'stack_trace',
              'email',
              'user_id',
              'user_account_status',
              'user_plan_period',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.subscription_popup_open,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'type',
              'page_name',
              'source',
              'slug',
              'email',
              'user_id',
              'user_plan_period',
              'user_account_status',
              'user_plan',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.image_generation_v2,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'user_prompt_text',
              'enhanced_prompt_text',
              'preset_used',
              'preset_category',
              'model',
              'aspect_ratio',
              'processing_error',
              'processing_status',
              'intent_classification_status',
              'prompt_enhanced',
              'fal_api_generation',
              'fullview_remove_bg',
              'fullview_upscale',
              'user_model_selection',
              'ref_images_uploaded_count',
              'upload_used',
              'inspiration_used',
              'inspiration_category',
              'chat_id',
              'message_id',
              'email',
              'user_id',
              'page_name',
              'source',
              'slug',
              'user_account_status',
              'user_plan_period',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'utm_plan',
              'utm_model',
              'user_plan',
              'tokens_remaining',
              'device',
              'intent_type',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.export,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'feature',
              'trigger',
              'prompt_text',
              'upload_file_type',
              'source',
              'ai_chat_generations_remaining',
              'page_name',
              'ai_doc_queries_remaining',
              'image_credits_remaining',
              'email',
              'user_id',
              'user_account_status',
              'user_plan_period',
              'user_plan',
              'page_name',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'utm_plan',
              'utm_model',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.search_engine_generation,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'presets',
              'modes',
              'follow_up_query',
              'prompt_text',
              'processing_error',
              'processing_status',
              'email',
              'user_id',
              'chat_id',
              'message_id',
              'SE_generation_cta_source',
              'source',
              'page_name',
              'slug',
              'regeneration',
              'user_account_status',
              'user_plan_period',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'utm_plan',
              'utm_model',
              'user_plan',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.feedback_submitted,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'feedback',
              'page_name',
              'slug',
              'email',
              'user_id',
              'user_account_status',
              'user_plan_period',
              'utm_campaign',
              'utm_source',
              'utm_medium',
              'utm_term',
              'user_plan',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.image_gen_pageview,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'page_name',
              'slug',
              'email',
              'user_id',
              'source',
              'feature',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'user_plan',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.ai_docs_pageview,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'page_name',
              'slug',
              'email',
              'user_id',
              'source',
              'feature',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'user_plan',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.message_feedback,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'feedback_type',
              'dislike_reason',
              'other_reason',
              'prompt_text',
              'model',
              'chat_id',
              'message_id',
              'page_name',
              'source',
              'slug',
              'email',
              'user_id',
              'user_account_status',
              'user_plan_period',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'user_plan',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.logout,
          callback: (ev) => {
            const newEvent = ev.extractProperties([]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.signup_modal_opened,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'trigger',
              'signup_channel',
              'first_page_view',
              'signup_cta',
              'page_name',
              'source',
              'slug',
              'email',
              'user_account_status',
              'user_plan_period',
              'utm_campaign',
              'utm_term',
              'utm_source',
              'utm_medium',
              'user_plan',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.ai_docs_generation_v1,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'user_prompt_text',
              'processing_error',
              'processing_status',
              'no_of_files_uploaded',
              'upload_file_type',
              'upload_used',
              'inspiration_used',
              'inspiration_category',
              'template_name',
              'chat_id',
              'message_id',
              'user_id',
              'email',
              'user_account_status',
              'user_plan_period',
              'user_plan',
              'ai_doc_queries_remaining',
              'page_name',
              'source',
              'slug',
              'utm_term',
              'utm_source',
              'utm_medium',
              'utm_campaign',
              'utm_plan',
              'utm_model',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        event.match({
          event: ANALYTIC_EVENTS.ai_docs_session_completed,
          callback: (ev) => {
            const newEvent = ev.extractProperties([
              'user_edited_doc',
              'zoom_used',
              'font_used',
              'font_size',
              'bold_used',
              'italic_used',
              'underline_used',
              'strikethrough_used',
              'paragraph_allignment',
              'list_used',
              'increase_indent',
              'decrease_indent',
              'line_height',
              'template_name',
              'inspiration_used',
              'inspiration_category',
              'margin',
              'hyperlink_used',
              'image_upload_used',
              'table_insert',
              'table_size',
              'quick_actions',
              'table_options',
              'table_options_used',
              'ai_docs_generations_count',
              'email',
              'user_account_status',
              'user_plan_period',
              'user_plan',
              'tokens_consumed',
              'tokens_remaining',
              'utm_term',
              'utm_source',
              'utm_medium',
              'utm_campaign',
              'utm_plan',
              'utm_model',
              'device',
            ]);
            this.analyticProvider.log(newEvent);
          },
        });

        break;
    }
  }
}
