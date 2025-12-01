// ============================================================================
// Maple Calendar - Invite Code Generator Modal
// 초대 코드 생성 모달
// ============================================================================

'use client';

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { shareApi, SharePermission, InviteCodeResponse } from '@/api/share';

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
    maxWidth: '420px',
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
  permissionList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  },
  permissionOption: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '14px 16px',
    borderRadius: '14px',
    border: '2px solid',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  radio: {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    border: '2px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s ease',
  },
  radioInner: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
    transition: 'all 0.2s ease',
  },
  permissionContent: {
    flex: 1,
  },
  permissionName: {
    fontSize: '15px',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  permissionDesc: {
    fontSize: '12px',
    color: '#8B7355',
    marginTop: '2px',
  },
  inputRow: {
    display: 'flex',
    gap: '12px',
  },
  inputGroup: {
    flex: 1,
  },
  inputLabel: {
    fontSize: '13px',
    fontWeight: 500,
    color: '#6B5C4C',
    marginBottom: '8px',
    display: 'block',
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
  input: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid rgba(217, 119, 87, 0.2)',
    backgroundColor: '#FFFFFF',
    fontSize: '14px',
    outline: 'none',
  },
  createBtn: {
    width: '100%',
    padding: '16px',
    borderRadius: '16px',
    border: 'none',
    background: 'linear-gradient(135deg, #8B6914 0%, #6B5010 100%)',
    color: '#FFFFFF',
    fontSize: '16px',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    boxShadow: '0 4px 12px rgba(139, 105, 20, 0.3)',
  },
  resultBox: {
    textAlign: 'center' as const,
  },
  codeDisplay: {
    marginTop: '24px',
    marginBottom: '24px',
  },
  codeLabel: {
    fontSize: '12px',
    fontWeight: 600,
    color: '#8B6914',
    marginBottom: '12px',
    textTransform: 'uppercase' as const,
    letterSpacing: '0.5px',
  },
  codeValue: {
    display: 'flex',
    justifyContent: 'center',
    gap: '6px',
  },
  codeChar: {
    width: '44px',
    height: '56px',
    borderRadius: '12px',
    backgroundColor: '#FFFFFF',
    border: '2px solid rgba(139, 105, 20, 0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    fontWeight: 700,
    color: '#8B6914',
    fontFamily: 'monospace',
  },
  copySection: {
    marginTop: '20px',
    padding: '16px',
    borderRadius: '14px',
    backgroundColor: 'rgba(139, 105, 20, 0.05)',
    border: '1px solid rgba(139, 105, 20, 0.15)',
  },
  copyRow: {
    display: 'flex',
    gap: '10px',
    marginBottom: '12px',
  },
  copyBtn: {
    flex: 1,
    padding: '12px',
    borderRadius: '10px',
    border: '1px solid rgba(139, 105, 20, 0.2)',
    backgroundColor: '#FFFFFF',
    color: '#6B5C4C',
    fontSize: '13px',
    fontWeight: 500,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    transition: 'all 0.2s ease',
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    marginTop: '12px',
    fontSize: '12px',
    color: '#8B7355',
  },
  infoBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },
};

// ============================================================================
// Permission Config
// ============================================================================

const PERMISSIONS: { value: SharePermission; icon: string; name: string; desc: string; color: string }[] = [
  { value: 'view', icon: '👁️', name: '보기', desc: '일정 조회만 가능', color: '#2196F3' },
  { value: 'edit', icon: '✏️', name: '편집', desc: '일정 추가/수정 가능', color: '#4CAF50' },
  { value: 'admin', icon: '👑', name: '관리자', desc: '모든 권한 부여', color: '#FF9800' },
];

const EXPIRY_OPTIONS = [
  { value: 1, label: '1시간' },
  { value: 6, label: '6시간' },
  { value: 24, label: '24시간' },
  { value: 72, label: '3일' },
  { value: 168, label: '7일' },
];

// ============================================================================
// Component Props
// ============================================================================

interface InviteCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  calendarId: string;
  calendarName?: string;
}

// ============================================================================
// Component
// ============================================================================

export function InviteCodeModal({ 
  isOpen, 
  onClose, 
  calendarId, 
  calendarName = '캘린더' 
}: InviteCodeModalProps) {
  // State
  const [permission, setPermission] = useState<SharePermission>('view');
  const [expiryHours, setExpiryHours] = useState<number>(24);
  const [maxUses, setMaxUses] = useState<string>('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<InviteCodeResponse | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  // Create Invite Code
  const handleCreate = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await shareApi.createInviteCode({
        calendar_id: calendarId,
        permission,
        expires_in_hours: expiryHours,
        max_uses: maxUses ? parseInt(maxUses) : undefined,
        description: description || undefined,
      });
      setResult(response);
    } catch (error) {
      console.error('초대 코드 생성 실패:', error);
    } finally {
      setIsLoading(false);
    }
  }, [calendarId, permission, expiryHours, maxUses, description]);

  // Copy Code
  const handleCopyCode = useCallback(() => {
    if (result?.code) {
      navigator.clipboard.writeText(result.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  }, [result]);

  // Copy Message
  const handleCopyMessage = useCallback(() => {
    if (result?.code) {
      const message = `🍁 Maple 캘린더 초대\n\n"${calendarName}" 캘린더에 초대합니다!\n\n초대 코드: ${result.code}\n\n앱에서 초대 코드를 입력해주세요.`;
      navigator.clipboard.writeText(message);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    }
  }, [result, calendarName]);

  // Reset on close
  const handleClose = useCallback(() => {
    setResult(null);
    setPermission('view');
    setExpiryHours(24);
    setMaxUses('');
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
              <span>🎫</span>
              초대 코드 생성
            </div>
            <button style={styles.closeBtn} onClick={handleClose}>×</button>
          </div>

          {/* Content */}
          <div style={styles.content}>
            {!result ? (
              <>
                {/* Calendar Info */}
                <div style={{ 
                  textAlign: 'center', 
                  padding: '16px', 
                  backgroundColor: 'rgba(139, 105, 20, 0.05)', 
                  borderRadius: '12px',
                  marginBottom: '24px'
                }}>
                  <span style={{ fontSize: '14px', color: '#6B5C4C' }}>초대할 캘린더</span>
                  <div style={{ fontSize: '18px', fontWeight: 600, color: '#2D1B14', marginTop: '4px' }}>
                    📅 {calendarName}
                  </div>
                </div>

                {/* Permission Selection */}
                <div style={styles.section}>
                  <div style={styles.sectionLabel}>
                    <span>🔐</span>
                    부여할 권한
                  </div>
                  <div style={styles.permissionList}>
                    {PERMISSIONS.map((p) => (
                      <div
                        key={p.value}
                        style={{
                          ...styles.permissionOption,
                          borderColor: permission === p.value ? p.color : 'rgba(217, 119, 87, 0.15)',
                          backgroundColor: permission === p.value ? `${p.color}08` : '#FFFFFF',
                        }}
                        onClick={() => setPermission(p.value)}
                      >
                        <div style={{
                          ...styles.radio,
                          borderColor: permission === p.value ? p.color : '#C4B8A8',
                        }}>
                          {permission === p.value && (
                            <motion.div
                              style={{ ...styles.radioInner, backgroundColor: p.color }}
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                            />
                          )}
                        </div>
                        <div style={styles.permissionContent}>
                          <div style={{
                            ...styles.permissionName,
                            color: permission === p.value ? p.color : '#4A3728',
                          }}>
                            <span>{p.icon}</span>
                            {p.name}
                          </div>
                          <div style={styles.permissionDesc}>{p.desc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expiry & Limits */}
                <div style={styles.section}>
                  <div style={styles.sectionLabel}>
                    <span>⏱️</span>
                    유효 기간 & 사용 제한
                  </div>
                  <div style={styles.inputRow}>
                    <div style={styles.inputGroup}>
                      <label style={styles.inputLabel}>만료 시간</label>
                      <select
                        style={styles.select}
                        value={expiryHours}
                        onChange={(e) => setExpiryHours(Number(e.target.value))}
                      >
                        {EXPIRY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                    <div style={styles.inputGroup}>
                      <label style={styles.inputLabel}>최대 인원</label>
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

                {/* Description */}
                <div style={{ ...styles.inputGroup, marginBottom: '24px' }}>
                  <label style={styles.inputLabel}>메모 (선택)</label>
                  <input
                    type="text"
                    style={styles.input}
                    placeholder="예: 팀 회의용"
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
                      <span>🎫</span>
                      초대 코드 생성
                    </>
                  )}
                </motion.button>
              </>
            ) : (
              /* Result View */
              <motion.div
                style={styles.resultBox}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', bounce: 0.5 }}
                  style={{ fontSize: '48px', marginBottom: '12px' }}
                >
                  🎉
                </motion.div>
                <div style={{ fontSize: '18px', fontWeight: 600, color: '#2D1B14', marginBottom: '8px' }}>
                  초대 코드가 생성되었습니다!
                </div>
                <div style={{ fontSize: '14px', color: '#8B7355' }}>
                  아래 코드를 공유해주세요
                </div>

                {/* Code Display */}
                <div style={styles.codeDisplay}>
                  <div style={styles.codeLabel}>초대 코드</div>
                  <div style={styles.codeValue}>
                    {result.code.split('').map((char, index) => (
                      <motion.div
                        key={index}
                        style={styles.codeChar}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {char}
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Copy Buttons */}
                <div style={styles.copySection}>
                  <div style={styles.copyRow}>
                    <motion.button
                      style={styles.copyBtn}
                      onClick={handleCopyCode}
                      whileHover={{ backgroundColor: 'rgba(139, 105, 20, 0.08)' }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {copiedCode ? '✓ 복사됨' : '📋 코드 복사'}
                    </motion.button>
                    <motion.button
                      style={styles.copyBtn}
                      onClick={handleCopyMessage}
                      whileHover={{ backgroundColor: 'rgba(139, 105, 20, 0.08)' }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {copiedMessage ? '✓ 복사됨' : '💬 메시지로 공유'}
                    </motion.button>
                  </div>
                  <div style={styles.infoRow}>
                    <div style={styles.infoBadge}>
                      <span>🔐</span>
                      {PERMISSIONS.find(p => p.value === result.permission)?.name}
                    </div>
                    {result.expires_at && (
                      <div style={styles.infoBadge}>
                        <span>⏱️</span>
                        {new Date(result.expires_at).toLocaleString('ko-KR', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}까지
                      </div>
                    )}
                    {result.max_uses && (
                      <div style={styles.infoBadge}>
                        <span>👥</span>
                        최대 {result.max_uses}명
                      </div>
                    )}
                  </div>
                </div>

                <motion.button
                  style={{ ...styles.createBtn, marginTop: '20px' }}
                  onClick={handleClose}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  완료
                </motion.button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default InviteCodeModal;
