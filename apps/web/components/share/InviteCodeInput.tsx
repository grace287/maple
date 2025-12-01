// ============================================================================
// Maple Calendar - Invite Code Input Component
// 초대 코드 입력 및 참여 UI
// ============================================================================

'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { shareApi, InviteCodeValidation } from '@/api/share';

// ============================================================================
// Styles
// ============================================================================

const styles = {
  container: {
    width: '100%',
    maxWidth: '400px',
    margin: '0 auto',
  },
  card: {
    background: 'linear-gradient(180deg, #FFFFFF 0%, #FEF7F3 100%)',
    borderRadius: '24px',
    padding: '32px',
    boxShadow: '0 8px 32px rgba(217, 119, 87, 0.12)',
    border: '1px solid rgba(217, 119, 87, 0.1)',
  },
  header: {
    textAlign: 'center' as const,
    marginBottom: '28px',
  },
  icon: {
    fontSize: '48px',
    marginBottom: '16px',
  },
  title: {
    fontSize: '22px',
    fontWeight: 700,
    color: '#2D1B14',
    marginBottom: '8px',
  },
  subtitle: {
    fontSize: '14px',
    color: '#8B7355',
  },
  inputSection: {
    marginBottom: '24px',
  },
  codeInputContainer: {
    display: 'flex',
    gap: '8px',
    justifyContent: 'center',
    marginBottom: '16px',
  },
  codeInput: {
    width: '44px',
    height: '56px',
    borderRadius: '12px',
    border: '2px solid',
    backgroundColor: '#FFFFFF',
    fontSize: '20px',
    fontWeight: 700,
    textAlign: 'center' as const,
    outline: 'none',
    textTransform: 'uppercase' as const,
    transition: 'all 0.2s ease',
  },
  orDivider: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    margin: '20px 0',
  },
  dividerLine: {
    flex: 1,
    height: '1px',
    backgroundColor: 'rgba(217, 119, 87, 0.2)',
  },
  dividerText: {
    fontSize: '12px',
    color: '#8B7355',
    fontWeight: 500,
  },
  fullInput: {
    width: '100%',
    padding: '14px 16px',
    borderRadius: '12px',
    border: '2px solid rgba(217, 119, 87, 0.2)',
    backgroundColor: '#FFFFFF',
    fontSize: '16px',
    fontWeight: 500,
    textAlign: 'center' as const,
    outline: 'none',
    textTransform: 'uppercase' as const,
    letterSpacing: '4px',
  },
  submitBtn: {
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
    transition: 'all 0.2s ease',
  },
  disabledBtn: {
    background: '#E0D5CC',
    boxShadow: 'none',
    cursor: 'not-allowed',
  },
  validationCard: {
    padding: '20px',
    borderRadius: '16px',
    backgroundColor: 'rgba(139, 105, 20, 0.05)',
    border: '1px solid rgba(139, 105, 20, 0.2)',
    marginBottom: '20px',
  },
  validationHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px',
  },
  validationIcon: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '20px',
  },
  validationTitle: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#2D1B14',
  },
  validationOwner: {
    fontSize: '13px',
    color: '#8B7355',
  },
  validationInfo: {
    display: 'flex',
    flexWrap: 'wrap' as const,
    gap: '12px',
    marginTop: '12px',
  },
  validationBadge: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    borderRadius: '8px',
    backgroundColor: '#FFFFFF',
    fontSize: '13px',
    color: '#6B5C4C',
  },
  errorBox: {
    padding: '16px',
    borderRadius: '12px',
    backgroundColor: 'rgba(220, 53, 69, 0.1)',
    border: '1px solid rgba(220, 53, 69, 0.2)',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '14px',
    color: '#DC3545',
  },
  successBox: {
    textAlign: 'center' as const,
    padding: '24px',
  },
  successIcon: {
    fontSize: '64px',
    marginBottom: '16px',
  },
  successTitle: {
    fontSize: '20px',
    fontWeight: 700,
    color: '#2D1B14',
    marginBottom: '8px',
  },
  successDesc: {
    fontSize: '14px',
    color: '#8B7355',
    marginBottom: '20px',
  },
};

// ============================================================================
// Component Props
// ============================================================================

interface InviteCodeInputProps {
  onSuccess?: (calendarId: string, calendarName: string) => void;
  initialCode?: string;
}

// ============================================================================
// Component
// ============================================================================

export function InviteCodeInput({ onSuccess, initialCode = '' }: InviteCodeInputProps) {
  // State
  const [codeChars, setCodeChars] = useState<string[]>(
    initialCode.padEnd(8, '').slice(0, 8).split('')
  );
  const [fullCode, setFullCode] = useState(initialCode);
  const [isValidating, setIsValidating] = useState(false);
  const [isJoining, setIsJoining] = useState(false);
  const [validation, setValidation] = useState<InviteCodeValidation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ calendarId: string; calendarName: string } | null>(null);

  // Refs for individual inputs
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Get current code
  const currentCode = codeChars.join('').trim() || fullCode.trim();

  // Handle individual char input
  const handleCharChange = (index: number, value: string) => {
    const char = value.slice(-1).toUpperCase();
    const newChars = [...codeChars];
    newChars[index] = char;
    setCodeChars(newChars);
    setFullCode('');
    setValidation(null);
    setError(null);

    // Auto-focus next input
    if (char && index < 7) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle backspace
  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !codeChars[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle paste
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData('text').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    const newChars = pastedText.padEnd(8, '').split('');
    setCodeChars(newChars);
    setFullCode('');
    setValidation(null);
    setError(null);
  };

  // Handle full code input
  const handleFullCodeChange = (value: string) => {
    const cleaned = value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    setFullCode(cleaned);
    setCodeChars(cleaned.padEnd(8, '').split(''));
    setValidation(null);
    setError(null);
  };

  // Validate code
  const validateCode = useCallback(async () => {
    if (currentCode.length !== 8) return;

    setIsValidating(true);
    setError(null);

    try {
      const result = await shareApi.validateCode(currentCode);
      setValidation(result);
      if (!result.valid) {
        setError(result.message || '유효하지 않은 초대 코드입니다.');
      }
    } catch (err) {
      setError('코드 검증 중 오류가 발생했습니다.');
    } finally {
      setIsValidating(false);
    }
  }, [currentCode]);

  // Auto-validate when code is complete
  useEffect(() => {
    if (currentCode.length === 8 && !validation) {
      const timer = setTimeout(validateCode, 500);
      return () => clearTimeout(timer);
    }
  }, [currentCode, validation, validateCode]);

  // Join with code
  const handleJoin = async () => {
    if (!validation?.valid) return;

    setIsJoining(true);
    setError(null);

    try {
      const result = await shareApi.joinWithCode(currentCode);
      if (result.success) {
        setSuccess({
          calendarId: result.calendar_id!,
          calendarName: result.calendar_name!,
        });
        onSuccess?.(result.calendar_id!, result.calendar_name!);
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError('참여 중 오류가 발생했습니다.');
    } finally {
      setIsJoining(false);
    }
  };

  // Permission label
  const getPermissionLabel = (permission?: string) => {
    switch (permission) {
      case 'view': return '보기';
      case 'edit': return '편집';
      case 'admin': return '관리자';
      default: return permission;
    }
  };

  // Render Success State
  if (success) {
    return (
      <div style={styles.container}>
        <motion.div
          style={styles.card}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <div style={styles.successBox}>
            <motion.div
              style={styles.successIcon}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', bounce: 0.5, delay: 0.2 }}
            >
              🎉
            </motion.div>
            <div style={styles.successTitle}>캘린더에 참여했습니다!</div>
            <div style={styles.successDesc}>
              <strong>{success.calendarName}</strong> 캘린더를 이제 확인할 수 있어요.
            </div>
            <motion.button
              style={styles.submitBtn}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.location.href = `/calendar/${success.calendarId}`}
            >
              📅 캘린더 보기
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.icon}>🎫</div>
          <div style={styles.title}>초대 코드로 참여</div>
          <div style={styles.subtitle}>8자리 초대 코드를 입력하세요</div>
        </div>

        {/* Code Input - Individual Characters */}
        <div style={styles.inputSection}>
          <div style={styles.codeInputContainer}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((index) => (
              <motion.input
                key={index}
                ref={(el) => { inputRefs.current[index] = el; }}
                type="text"
                maxLength={1}
                style={{
                  ...styles.codeInput,
                  borderColor: codeChars[index] 
                    ? '#D97757' 
                    : 'rgba(217, 119, 87, 0.2)',
                }}
                value={codeChars[index] || ''}
                onChange={(e) => handleCharChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                whileFocus={{ scale: 1.05 }}
              />
            ))}
          </div>

          {/* Or Divider */}
          <div style={styles.orDivider}>
            <div style={styles.dividerLine} />
            <span style={styles.dividerText}>또는</span>
            <div style={styles.dividerLine} />
          </div>

          {/* Full Code Input */}
          <input
            type="text"
            style={styles.fullInput}
            placeholder="코드 입력"
            value={fullCode}
            onChange={(e) => handleFullCodeChange(e.target.value)}
            onPaste={handlePaste}
          />
        </div>

        {/* Error Message */}
        <AnimatePresence>
          {error && (
            <motion.div
              style={styles.errorBox}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <span>⚠️</span>
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Validation Result */}
        <AnimatePresence>
          {validation?.valid && (
            <motion.div
              style={styles.validationCard}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
            >
              <div style={styles.validationHeader}>
                <div style={{ 
                  ...styles.validationIcon, 
                  backgroundColor: 'rgba(76, 175, 80, 0.1)' 
                }}>
                  ✅
                </div>
                <div>
                  <div style={styles.validationTitle}>{validation.calendar_name}</div>
                  <div style={styles.validationOwner}>
                    {validation.owner_name}님의 캘린더
                  </div>
                </div>
              </div>
              <div style={styles.validationInfo}>
                <div style={styles.validationBadge}>
                  🔐 {getPermissionLabel(validation.permission)} 권한
                </div>
                {validation.expires_at && (
                  <div style={styles.validationBadge}>
                    ⏱️ {new Date(validation.expires_at).toLocaleDateString('ko-KR')}까지
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit Button */}
        <motion.button
          style={{
            ...styles.submitBtn,
            ...((!validation?.valid || isJoining) ? styles.disabledBtn : {}),
          }}
          disabled={!validation?.valid || isJoining}
          onClick={handleJoin}
          whileHover={validation?.valid ? { scale: 1.02 } : undefined}
          whileTap={validation?.valid ? { scale: 0.98 } : undefined}
        >
          {isValidating ? (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              >
                🔄
              </motion.span>
              코드 확인 중...
            </>
          ) : isJoining ? (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
              >
                ⏳
              </motion.span>
              참여 중...
            </>
          ) : (
            <>
              <span>🚀</span>
              캘린더 참여하기
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}

export default InviteCodeInput;
