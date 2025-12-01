// ============================================================================
// Maple Calendar - Share Link Modal Component
// 공유 링크 생성 및 관리 모달
// ============================================================================

'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { shareApi, SharePermission, ShareLinkResponse } from '@/api/share';

// ============================================================================
// Styles
// ============================================================================

const styles = {
  overlay: {
    position: 'fixed' as const,
    inset: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    backdropFilter: 'blur(4px)',
  },
  modal: {
    width: '100%',
    maxWidth: '480px',
    background: 'linear-gradient(180deg, #FFFFFF 0%, #FEF7F3 100%)',
    borderRadius: '24px',
    boxShadow: '0 20px 50px rgba(217, 119, 87, 0.15)',
    overflow: 'hidden',
  },
  header: {
    padding: '24px',
    borderBottom: '1px solid rgba(217, 119, 87, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#2D1B14',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  closeBtn: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: 'none',
    backgroundColor: 'rgba(217, 119, 87, 0.1)',
    color: '#D97757',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
  },
  content: {
    padding: '24px',
  },
  section: {
    marginBottom: '24px',
  },
  sectionLabel: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#8B6914',
    marginBottom: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  permissionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '12px',
  },
  permissionCard: {
    padding: '16px',
    borderRadius: '16px',
    border: '2px solid',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textAlign: 'center' as const,
  },
  permissionIcon: {
    fontSize: '24px',
    marginBottom: '8px',
  },
  permissionName: {
    fontSize: '14px',
    fontWeight: 600,
    marginBottom: '4px',
  },
  permissionDesc: {
    fontSize: '11px',
    color: '#8B7355',
  },
  inputGroup: {
    marginBottom: '16px',
  },
  inputLabel: {
    fontSize: '13px',
    fontWeight: 500,
    color: '#6B5C4C',
    marginBottom: '8px',
    display: 'block',
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid rgba(217, 119, 87, 0.2)',
    backgroundColor: '#FFFFFF',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s ease',
  },
  select: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid rgba(217, 119, 87, 0.2)',
    backgroundColor: '#FFFFFF',
    fontSize: '14px',
    outline: 'none',
    cursor: 'pointer',
  },
  checkboxRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px',
    borderRadius: '12px',
    backgroundColor: 'rgba(217, 119, 87, 0.05)',
    marginBottom: '12px',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    accentColor: '#D97757',
  },
  createBtn: {
    width: '100%',
    padding: '16px',
    borderRadius: '16px',
    border: 'none',
    background: 'linear-gradient(135deg, #D97757 0%, #CD6344 100%)',
    color: '#FFFFFF',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    boxShadow: '0 4px 12px rgba(217, 119, 87, 0.3)',
  },
  resultBox: {
    padding: '20px',
    borderRadius: '16px',
    background: 'linear-gradient(135deg, rgba(139, 105, 20, 0.05) 0%, rgba(217, 119, 87, 0.08) 100%)',
    border: '1px solid rgba(139, 105, 20, 0.2)',
  },
  resultLabel: {
    fontSize: '12px',
    fontWeight: 600,
    color: '#8B6914',
    marginBottom: '8px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
  },
  linkBox: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '12px',
    backgroundColor: '#FFFFFF',
    border: '1px solid rgba(217, 119, 87, 0.2)',
  },
  linkText: {
    flex: 1,
    fontSize: '13px',
    color: '#4A3728',
    fontFamily: 'monospace',
    wordBreak: 'break-all' as const,
  },
  copyBtn: {
    padding: '8px 16px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#D97757',
    color: '#FFFFFF',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    whiteSpace: 'nowrap' as const,
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '12px',
    fontSize: '13px',
    color: '#6B5C4C',
  },
};

// ============================================================================
// Permission Config
// ============================================================================

const PERMISSIONS: { value: SharePermission; icon: string; name: string; desc: string; color: string }[] = [
  { value: 'view', icon: '👁️', name: '보기', desc: '일정 조회만', color: '#2196F3' },
  { value: 'edit', icon: '✏️', name: '편집', desc: '일정 추가/수정', color: '#4CAF50' },
  { value: 'admin', icon: '👑', name: '관리자', desc: '모든 권한', color: '#FF9800' },
];

const EXPIRY_OPTIONS = [
  { value: 0, label: '만료 없음' },
  { value: 1, label: '1일' },
  { value: 7, label: '7일' },
  { value: 30, label: '30일' },
  { value: 90, label: '90일' },
];

// ============================================================================
// Component Props
// ============================================================================

interface ShareLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  calendarId: string;
  calendarName?: string;
}

// ============================================================================
// Component
// ============================================================================

export function ShareLinkModal({ 
  isOpen, 
  onClose, 
  calendarId, 
  calendarName = '캘린더' 
}: ShareLinkModalProps) {
  // State
  const [permission, setPermission] = useState<SharePermission>('view');
  const [expiryDays, setExpiryDays] = useState<number>(7);
  const [maxUses, setMaxUses] = useState<string>('');
  const [usePassword, setUsePassword] = useState(false);
  const [password, setPassword] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ShareLinkResponse | null>(null);
  const [copied, setCopied] = useState(false);

  // Create Share Link
  const handleCreate = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await shareApi.createShareLink({
        calendar_id: calendarId,
        permission,
        expires_in_days: expiryDays || undefined,
        max_uses: maxUses ? parseInt(maxUses) : undefined,
        password: usePassword ? password : undefined,
        description: description || undefined,
      });
      setResult(response);
    } catch (error) {
      console.error('공유 링크 생성 실패:', error);
    } finally {
      setIsLoading(false);
    }
  }, [calendarId, permission, expiryDays, maxUses, usePassword, password, description]);

  // Copy to Clipboard
  const handleCopy = useCallback(() => {
    if (result?.share_url) {
      navigator.clipboard.writeText(result.share_url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [result]);

  // Reset on close
  const handleClose = useCallback(() => {
    setResult(null);
    setPermission('view');
    setExpiryDays(7);
    setMaxUses('');
    setUsePassword(false);
    setPassword('');
    setDescription('');
    onClose();
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        style={styles.overlay}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
      >
        <motion.div
          style={styles.modal}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div style={styles.header}>
            <div style={styles.title}>
              <span>🔗</span>
              공유 링크 만들기
            </div>
            <button style={styles.closeBtn} onClick={handleClose}>×</button>
          </div>

          {/* Content */}
          <div style={styles.content}>
            {!result ? (
              <>
                {/* Calendar Info */}
                <div style={{ ...styles.section, textAlign: 'center', padding: '16px', backgroundColor: 'rgba(217, 119, 87, 0.05)', borderRadius: '12px' }}>
                  <span style={{ fontSize: '14px', color: '#6B5C4C' }}>공유할 캘린더</span>
                  <div style={{ fontSize: '18px', fontWeight: 600, color: '#2D1B14', marginTop: '4px' }}>
                    📅 {calendarName}
                  </div>
                </div>

                {/* Permission Selection */}
                <div style={styles.section}>
                  <div style={styles.sectionLabel}>
                    <span>🔐</span>
                    권한 설정
                  </div>
                  <div style={styles.permissionGrid}>
                    {PERMISSIONS.map((p) => (
                      <div
                        key={p.value}
                        style={{
                          ...styles.permissionCard,
                          borderColor: permission === p.value ? p.color : 'rgba(217, 119, 87, 0.2)',
                          backgroundColor: permission === p.value ? `${p.color}10` : '#FFFFFF',
                        }}
                        onClick={() => setPermission(p.value)}
                      >
                        <div style={styles.permissionIcon}>{p.icon}</div>
                        <div style={{ ...styles.permissionName, color: permission === p.value ? p.color : '#4A3728' }}>
                          {p.name}
                        </div>
                        <div style={styles.permissionDesc}>{p.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expiry & Limits */}
                <div style={styles.section}>
                  <div style={styles.sectionLabel}>
                    <span>⏱️</span>
                    유효 기간 & 제한
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div style={styles.inputGroup}>
                      <label style={styles.inputLabel}>만료 기간</label>
                      <select
                        style={styles.select}
                        value={expiryDays}
                        onChange={(e) => setExpiryDays(Number(e.target.value))}
                      >
                        {EXPIRY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                    <div style={styles.inputGroup}>
                      <label style={styles.inputLabel}>최대 사용 횟수</label>
                      <input
                        type="number"
                        style={styles.input}
                        placeholder="무제한"
                        value={maxUses}
                        onChange={(e) => setMaxUses(e.target.value)}
                        min={1}
                      />
                    </div>
                  </div>
                </div>

                {/* Password Protection */}
                <div style={styles.section}>
                  <div style={styles.checkboxRow}>
                    <input
                      type="checkbox"
                      style={styles.checkbox}
                      checked={usePassword}
                      onChange={(e) => setUsePassword(e.target.checked)}
                      id="usePassword"
                    />
                    <label htmlFor="usePassword" style={{ flex: 1, cursor: 'pointer' }}>
                      <span style={{ fontWeight: 500, color: '#4A3728' }}>🔒 비밀번호 보호</span>
                      <span style={{ display: 'block', fontSize: '12px', color: '#8B7355' }}>
                        링크 접근 시 비밀번호 입력 필요
                      </span>
                    </label>
                  </div>
                  {usePassword && (
                    <input
                      type="password"
                      style={styles.input}
                      placeholder="비밀번호 입력"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  )}
                </div>

                {/* Description */}
                <div style={styles.inputGroup}>
                  <label style={styles.inputLabel}>메모 (선택)</label>
                  <input
                    type="text"
                    style={styles.input}
                    placeholder="이 링크에 대한 설명"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                {/* Create Button */}
                <motion.button
                  style={styles.createBtn}
                  onClick={handleCreate}
                  disabled={isLoading}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isLoading ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      >
                        ⏳
                      </motion.span>
                      생성 중...
                    </>
                  ) : (
                    <>
                      <span>✨</span>
                      공유 링크 생성
                    </>
                  )}
                </motion.button>
              </>
            ) : (
              /* Result View */
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', bounce: 0.5 }}
                    style={{ fontSize: '48px', marginBottom: '12px' }}
                  >
                    🎉
                  </motion.div>
                  <div style={{ fontSize: '18px', fontWeight: 600, color: '#2D1B14' }}>
                    공유 링크가 생성되었습니다!
                  </div>
                </div>

                <div style={styles.resultBox}>
                  <div style={styles.resultLabel}>공유 링크</div>
                  <div style={styles.linkBox}>
                    <span style={styles.linkText}>{result.share_url}</span>
                    <motion.button
                      style={styles.copyBtn}
                      onClick={handleCopy}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {copied ? '✓ 복사됨' : '복사'}
                    </motion.button>
                  </div>
                  
                  <div style={styles.infoRow}>
                    <span>🔐</span>
                    <span>권한: {PERMISSIONS.find(p => p.value === result.permission)?.name}</span>
                  </div>
                  {result.expires_at && (
                    <div style={styles.infoRow}>
                      <span>⏱️</span>
                      <span>만료: {new Date(result.expires_at).toLocaleDateString('ko-KR')}</span>
                    </div>
                  )}
                  {result.max_uses && (
                    <div style={styles.infoRow}>
                      <span>👥</span>
                      <span>최대 사용: {result.max_uses}회</span>
                    </div>
                  )}
                  {result.is_password_protected && (
                    <div style={styles.infoRow}>
                      <span>🔒</span>
                      <span>비밀번호 보호됨</span>
                    </div>
                  )}
                </div>

                <motion.button
                  style={{ ...styles.createBtn, marginTop: '20px' }}
                  onClick={handleClose}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  닫기
                </motion.button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default ShareLinkModal;
