export interface ApiSuccessResponse<T = unknown> {
  success: true;
  message: string;
  data: T;
}

export type ApiValidationErrors = Record<string, string[]>;

export interface ApiErrorResponse<TErrors = ApiValidationErrors | null> {
  success: false;
  message: string;
  errors?: TErrors;
}

export type ApiResponse<TData = unknown, TErrors = ApiValidationErrors | null> =
  | ApiSuccessResponse<TData>
  | ApiErrorResponse<TErrors>;

export interface ApiPaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  per_page: number;
  to: number | null;
  total: number;
}

export interface ApiPaginatedResponse<T = unknown> {
  success: true;
  message: string;
  data: T[];
  meta: ApiPaginationMeta;
}

export type ApiAxiosError = {
  response?: {
    status?: number;
    data?: ApiErrorResponse;
  };
};
