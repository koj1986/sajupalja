import type { User as SupabaseUser } from "@supabase/supabase-js";

// 프로젝트 전반 호환을 위해 AuthClaims를 Supabase User로 매핑
// getClaims() 반환값에 맞게 수정
// getClaims() 반환값에 맞게 수정 (Supabase JwtClaims 기반)
export interface AuthClaims {
  iss: string;
  sub: string;
  aud: string | string[];
  exp: number;
  iat: number;
  email: string;
  phone: string;
  app_metadata?: {
    provider?: string;
    providers?: string[];
    [key: string]: any;
  };
  user_metadata?: {
    [key: string]: any;
  };
  role: string;
  aal: "aal1" | "aal2";
  amr?: { method: string; timestamp: number }[];
  session_id: string;
  is_anonymous: boolean;
  jti?: string;
  nbf?: number;
  ref?: string; // Only in anon/service role tokens
  id: string; // services/user.ts에서 sub 값을 id로 매핑하여 사용함
  created_at?: string;
  updated_at?: string;
  last_sign_in_at?: string;
}

export interface RegisterUserInput {
  email: string;
  username: string;
  password: string;
  name: string;
  marketingConsent?: boolean;
  referralCode?: string;
}

export interface SigninUserInput {
  email: string;
  password: string;
}

export interface UpdateUserInput {
  email: string;
  username: string;
  name: string;
  avatar_url?: string;
  marketing_consent?: boolean;
}

export interface AvatarUploadResult {
  url: string;
  path: string;
}

/**
 * 사용자 구독 정보 타입 (JSON으로 저장)
 */
export interface UserSubscription {
  id?: string | null;
  status?: string | null;
  product_id?: string | null;
  product_name?: string | null;
  amount?: number | null;
  currency?: string | null;
  interval?: string | null;
  current_period_start?: string | null;
  current_period_end?: string | null;
  canceled_at?: string | null;
}

/**
 * Creem 체크아웃 옵션
 */
export interface CreemCheckoutOptions {
  productId: string;
  userId: string;
  email: string;
  successUrl: string;
  units?: number;
  discountCode?: string;
  metadata?: Record<string, any>;
}
