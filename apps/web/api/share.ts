// ============================================================================
// Maple Calendar - Share API Client
// 공유 링크 및 초대 코드 API
// ============================================================================

import { apiClient } from './client';

// ============================================================================
// Types
// ============================================================================

export type SharePermission = 'view' | 'edit' | 'admin';

// Share Link Types
export interface ShareLinkCreate {
  calendar_id: string;
  permission: SharePermission;
  expires_in_days?: number;
  max_uses?: number;
  password?: string;
  description?: string;
}

export interface ShareLinkResponse {
  id: string;
  calendar_id: string;
  share_url: string;
  permission: SharePermission;
  created_at: string;
  expires_at?: string;
  max_uses?: number;
  current_uses: number;
  is_active: boolean;
  is_password_protected: boolean;
  description?: string;
}

// Invite Code Types
export interface InviteCodeCreate {
  calendar_id: string;
  permission: SharePermission;
  expires_in_hours?: number;
  max_uses?: number;
  description?: string;
}

export interface InviteCodeResponse {
  id: string;
  code: string;
  calendar_id: string;
  permission: SharePermission;
  created_at: string;
  expires_at?: string;
  max_uses?: number;
  current_uses: number;
  is_active: boolean;
  description?: string;
}

export interface InviteCodeValidation {
  valid: boolean;
  calendar_name?: string;
  permission?: SharePermission;
  owner_name?: string;
  expires_at?: string;
  message?: string;
}

export interface JoinResult {
  success: boolean;
  calendar_id?: string;
  calendar_name?: string;
  permission?: SharePermission;
  message: string;
}

// ============================================================================
// Share Link API
// ============================================================================

export const shareApi = {
  // 공유 링크 생성
  createShareLink: async (data: ShareLinkCreate): Promise<ShareLinkResponse> => {
    const response = await apiClient.post('/share/links', data);
    return response.data;
  },

  // 공유 링크 정보 조회
  getShareLink: async (linkId: string): Promise<ShareLinkResponse> => {
    const response = await apiClient.get(`/share/links/${linkId}`);
    return response.data;
  },

  // 공유 링크 비활성화
  revokeShareLink: async (linkId: string): Promise<{ message: string }> => {
    const response = await apiClient.delete(`/share/links/${linkId}`);
    return response.data;
  },

  // 초대 코드 생성
  createInviteCode: async (data: InviteCodeCreate): Promise<InviteCodeResponse> => {
    const response = await apiClient.post('/share/codes', data);
    return response.data;
  },

  // 초대 코드 정보 조회
  getInviteCode: async (code: string): Promise<InviteCodeResponse> => {
    const response = await apiClient.get(`/share/codes/${code}`);
    return response.data;
  },

  // 초대 코드로 캘린더 참여
  joinWithCode: async (code: string): Promise<JoinResult> => {
    const response = await apiClient.post(`/share/codes/${code}/join`);
    return response.data;
  },

  // 초대 코드 유효성 검사
  validateCode: async (code: string): Promise<InviteCodeValidation> => {
    const response = await apiClient.get(`/share/codes/${code}/validate`);
    return response.data;
  },

  // 초대 코드 비활성화
  revokeInviteCode: async (code: string): Promise<{ message: string }> => {
    const response = await apiClient.delete(`/share/codes/${code}`);
    return response.data;
  },
};

export default shareApi;
