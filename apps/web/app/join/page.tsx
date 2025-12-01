// ============================================================================
// Maple Calendar - Join Calendar Page (via Invite Code)
// 초대 코드로 캘린더 참여 페이지
// ============================================================================

'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { InviteCodeInput } from '@/components/share';

// ============================================================================
// Styles
// ============================================================================

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #FEF7F3 0%, #FFF9F5 50%, #FFFBF8 100%)',
    padding: '40px 20px',
    display: 'flex',
    flexDirection: 'column' as const,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '32px',
  },
  logoIcon: {
    fontSize: '40px',
  },
  logoText: {
    fontSize: '28px',
    fontWeight: 700,
    background: 'linear-gradient(135deg, #D97757 0%, #8B6914 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  footer: {
    marginTop: '40px',
    textAlign: 'center' as const,
  },
  footerText: {
    fontSize: '13px',
    color: '#8B7355',
  },
  footerLink: {
    color: '#D97757',
    textDecoration: 'none',
    fontWeight: 500,
  },
};

// ============================================================================
// Page Component
// ============================================================================

export default function JoinPage() {
  const searchParams = useSearchParams();
  const codeFromUrl = searchParams.get('code') || '';

  const handleSuccess = (calendarId: string, calendarName: string) => {
    // 성공 시 캘린더 페이지로 이동 (InviteCodeInput 내부에서 처리)
    console.log('캘린더 참여 성공:', calendarId, calendarName);
  };

  return (
    <div style={styles.container}>
      {/* Logo */}
      <div style={styles.logo}>
        <span style={styles.logoIcon}>🍁</span>
        <span style={styles.logoText}>Maple Calendar</span>
      </div>

      {/* Invite Code Input */}
      <InviteCodeInput 
        initialCode={codeFromUrl}
        onSuccess={handleSuccess}
      />

      {/* Footer */}
      <div style={styles.footer}>
        <p style={styles.footerText}>
          Maple 계정이 없으신가요?{' '}
          <a href="/auth/signup" style={styles.footerLink}>회원가입</a>
        </p>
        <p style={{ ...styles.footerText, marginTop: '8px' }}>
          <a href="/" style={styles.footerLink}>홈으로 돌아가기</a>
        </p>
      </div>
    </div>
  );
}
