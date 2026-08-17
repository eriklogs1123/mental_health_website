import type { CrisisAlert } from "@/interface/crisis";

export type ChatSessionStatus = "active" | "ended" | "escalated";

export type ChatSenderRole = "user" | "assistant";

export interface ChatMessage {
  id: number;
  ai_chat_session_id: number;
  sender_role: ChatSenderRole;
  content: string;
  gemini_model?: string | null;
  prompt_tokens?: number | null;
  completion_tokens?: number | null;
  crisis_keywords_detected?: string[] | null;
  created_at?: string;
}

export interface AiChatSession {
  id: number;
  user_id: number;
  title: string;
  status: ChatSessionStatus;
  pathway?: string;
  crisis_flagged?: boolean;
  message_count?: number;
  ended_at?: string | null;
  messages?: ChatMessage[];
  created_at?: string;
  updated_at?: string;
}

export interface AiChatSessionListParams {
  page?: number;
  per_page?: number;
}

export interface CreateAiChatSessionPayload {
  title?: string;
  pathway?: "ai_support" | "doctor_referral";
}

export interface SendChatMessagePayload {
  message: string;
}

export interface SendChatMessageResult {
  user_message: ChatMessage;
  assistant_message: ChatMessage;
  crisis_alert: CrisisAlert | null;
}
