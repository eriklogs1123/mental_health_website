import { api } from "@/api/api";
import type {
  AiChatSession,
  AiChatSessionListParams,
  CreateAiChatSessionPayload,
  SendChatMessageResult,
} from "@/interface/ai-chat";
import type {
  ApiPaginatedResponse,
  ApiSuccessResponse,
} from "@/interface/common";

export async function getAiChatSessionsPaginatedApi(
  params: AiChatSessionListParams = {},
): Promise<ApiPaginatedResponse<AiChatSession>> {
  const result = await api.get<ApiPaginatedResponse<AiChatSession>>(
    "ai-chat/sessions",
    { params },
  );
  return result as unknown as ApiPaginatedResponse<AiChatSession>;
}

export async function getAiChatSessionApi(
  sessionId: number,
): Promise<AiChatSession> {
  const result = await api.get<ApiSuccessResponse<{ session: AiChatSession }>>(
    `ai-chat/sessions/${sessionId}`,
  );
  const body = result as unknown as ApiSuccessResponse<{ session: AiChatSession }>;
  return body.data.session;
}

export async function createAiChatSessionApi(
  payload: CreateAiChatSessionPayload = {},
): Promise<AiChatSession> {
  const result = await api.post<ApiSuccessResponse<{ session: AiChatSession }>>(
    "ai-chat/sessions",
    payload,
  );
  const body = result as unknown as ApiSuccessResponse<{ session: AiChatSession }>;
  return body.data.session;
}

export async function sendAiChatMessageApi(
  sessionId: number,
  message: string,
): Promise<SendChatMessageResult> {
  const result = await api.post<ApiSuccessResponse<SendChatMessageResult>>(
    `ai-chat/sessions/${sessionId}/messages`,
    { message },
  );
  const body = result as unknown as ApiSuccessResponse<SendChatMessageResult>;
  return body.data;
}

export async function endAiChatSessionApi(
  sessionId: number,
): Promise<AiChatSession> {
  const result = await api.post<ApiSuccessResponse<{ session: AiChatSession }>>(
    `ai-chat/sessions/${sessionId}/end`,
  );
  const body = result as unknown as ApiSuccessResponse<{ session: AiChatSession }>;
  return body.data.session;
}
