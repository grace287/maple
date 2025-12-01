// ============================================================================
// Maple Calendar - Share Settings Panel Component
// 캘린더 공유 설정 패널 (멤버 관리, 링크/코드 관리)
// ============================================================================

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShareLinkModal } from './ShareLinkModal';
import { InviteCodeModal } from './InviteCodeModal';

// ============================================================================
// Styles
// ============================================================================

const styles = {
  container: {
    width: '100%',
    maxWidth: '600px',
  },
  card: {
    background: 'linear-gradient(180deg, #FFFFFF 0%, #FEF7F3 100%)',
    borderRadius: '20px',
    boxShadow: '0 8px 32px rgba(217, 119, 87, 0.10)',
    border: '1px solid rgba(217, 119, 87, 0.1)',
    overflow: 'hidden',
  },
  header: {
    padding: '20px 24px',
    borderBottom: '1px solid rgba(217, 119, 87, 0.1)',
  },
  headerTitle: {
    fontSize: '18px',
    fontWeight: 700,
    color: '#2D1B14',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  headerDesc: {
    fontSize: '13px',
    color: '#8B7355',
    marginTop: '4px',
  },
  content: {
    padding: '20px 24px',
  },
  section: {
    marginBottom: '24px',
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '16px',
  },
  sectionTitle: {
    fontSize: '15px',
    fontWeight: 600,
    color: '#4A3728',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  actionBtn: {
    padding: '8px 16px',
    borderRadius: '10px',
    border: 'none',
    backgroundColor: '#D97757',
    color: '#FFFFFF',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  secondaryBtn: {
    padding: '8px 16px',
    borderRadius: '10px',
    border: '1px solid rgba(139, 105, 20, 0.3)',
    backgroundColor: 'transparent',
    color: '#8B6914',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },
  memberList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  },
  memberItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    padding: '14px 16px',
    borderRadius: '14px',
    backgroundColor: 'rgba(217, 119, 87, 0.03)',
    border: '1px solid rgba(217, 119, 87, 0.08)',
  },
  memberAvatar: {
    width: '44px',
    height: '44px',
    borderRadius: '12px',
    background: 'linear-gradient(135deg, #FFE4D6 0%, #FFDCC8 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: '15px',
    fontWeight: 600,
    color: '#2D1B14',
  },
  memberEmail: {
    fontSize: '12px',
    color: '#8B7355',
    marginTop: '2px',
  },
  memberBadge: {
    padding: '4px 10px',
    borderRadius: '6px',
    fontSize: '11px',
    fontWeight: 600,
    textTransform: 'uppercase' as const,
  },
  ownerBadge: {
    backgroundColor: 'rgba(255, 152, 0, 0.15)',
    color: '#E65100',
  },
  adminBadge: {
    backgroundColor: 'rgba(156, 39, 176, 0.15)',
    color: '#7B1FA2',
  },
  editBadge: {
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    color: '#2E7D32',
  },
  viewBadge: {
    backgroundColor: 'rgba(33, 150, 243, 0.15)',
    color: '#1565C0',
  },
  linkList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '10px',
  },
  linkItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 14px',
    borderRadius: '12px',
    backgroundColor: '#FFFFFF',
    border: '1px solid rgba(217, 119, 87, 0.12)',
  },
  linkIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '16px',
  },
  linkInfo: {
    flex: 1,
  },
  linkTitle: {
    fontSize: '14px',
    fontWeight: 500,
    color: '#2D1B14',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  linkMeta: {
    fontSize: '12px',
    color: '#8B7355',
    marginTop: '3px',
  },
  linkActions: {
    display: 'flex',
    gap: '8px',
  },
  iconBtn: {
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: 'rgba(217, 119, 87, 0.08)',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    transition: 'all 0.2s ease',
  },
  emptyState: {
    textAlign: 'center' as const,
    padding: '32px 20px',
    color: '#8B7355',
  },
  emptyIcon: {
    fontSize: '36px',
    marginBottom: '12px',
    opacity: 0.5,
  },
  emptyText: {
    fontSize: '14px',
  },
  quickShare: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '12px',
    marginTop: '16px',
  },
  quickShareCard: {
    padding: '20px',
    borderRadius: '16px',
    border: '2px solid',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    textAlign: 'center' as const,
  },
  quickShareIcon: {
    fontSize: '28px',
    marginBottom: '10px',
  },
  quickShareTitle: {
    fontSize: '15px',
    fontWeight: 600,
    marginBottom: '4px',
  },
  quickShareDesc: {
    fontSize: '12px',
    color: '#8B7355',
  },
};

// ============================================================================
// Mock Data (실제로는 API에서 가져옴)
// ============================================================================

const MOCK_MEMBERS = [
  { id: '1', name: '김철수', email: 'chulsoo@example.com', role: 'owner', avatar: '👨‍💼' },
  { id: '2', name: '이영희', email: 'younghee@example.com', role: 'admin', avatar: '👩‍💻' },
  { id: '3', name: '박민수', email: 'minsoo@example.com', role: 'edit', avatar: '👨‍🎨' },
  { id: '4', name: '정수진', email: 'soojin@example.com', role: 'view', avatar: '👩‍🔬' },
];

const MOCK_LINKS = [
  { id: '1', type: 'link', permission: 'view', createdAt: '2024-01-15', uses: 3, maxUses: 10, description: '팀 공유용' },
  { id: '2', type: 'code', permission: 'edit', createdAt: '2024-01-20', code: 'ABC12345', uses: 1, maxUses: 5 },
];

// ============================================================================
// Component Props
// ============================================================================

interface ShareSettingsPanelProps {
  calendarId: string;
  calendarName?: string;
}

// ============================================================================
// Component
// ============================================================================

export function ShareSettingsPanel({ 
  calendarId, 
  calendarName = '내 캘린더' 
}: ShareSettingsPanelProps) {
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'members' | 'links'>('members');

  // Role badge style
  const getRoleBadgeStyle = (role: string) => {
    switch (role) {
      case 'owner': return { ...styles.memberBadge, ...styles.ownerBadge };
      case 'admin': return { ...styles.memberBadge, ...styles.adminBadge };
      case 'edit': return { ...styles.memberBadge, ...styles.editBadge };
      default: return { ...styles.memberBadge, ...styles.viewBadge };
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'owner': return '소유자';
      case 'admin': return '관리자';
      case 'edit': return '편집';
      default: return '보기';
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerTitle}>
            <span>👥</span>
            공유 설정
          </div>
          <div style={styles.headerDesc}>
            {calendarName}의 공유 및 권한을 관리합니다
          </div>
        </div>

        <div style={styles.content}>
          {/* Quick Share Options */}
          <div style={styles.section}>
            <div style={styles.sectionTitle}>
              <span>✨</span>
              빠른 공유
            </div>
            <div style={styles.quickShare}>
              <motion.div
                style={{
                  ...styles.quickShareCard,
                  borderColor: 'rgba(217, 119, 87, 0.3)',
                  backgroundColor: 'rgba(217, 119, 87, 0.03)',
                }}
                whileHover={{ 
                  borderColor: '#D97757',
                  backgroundColor: 'rgba(217, 119, 87, 0.08)',
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowLinkModal(true)}
              >
                <div style={styles.quickShareIcon}>🔗</div>
                <div style={{ ...styles.quickShareTitle, color: '#D97757' }}>공유 링크</div>
                <div style={styles.quickShareDesc}>링크로 간편하게 공유</div>
              </motion.div>

              <motion.div
                style={{
                  ...styles.quickShareCard,
                  borderColor: 'rgba(139, 105, 20, 0.3)',
                  backgroundColor: 'rgba(139, 105, 20, 0.03)',
                }}
                whileHover={{ 
                  borderColor: '#8B6914',
                  backgroundColor: 'rgba(139, 105, 20, 0.08)',
                  scale: 1.02,
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowCodeModal(true)}
              >
                <div style={styles.quickShareIcon}>🎫</div>
                <div style={{ ...styles.quickShareTitle, color: '#8B6914' }}>초대 코드</div>
                <div style={styles.quickShareDesc}>8자리 코드로 초대</div>
              </motion.div>
            </div>
          </div>

          {/* Tab Buttons */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            <motion.button
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: activeTab === 'members' ? '#D97757' : 'rgba(217, 119, 87, 0.1)',
                color: activeTab === 'members' ? '#FFFFFF' : '#8B7355',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
              onClick={() => setActiveTab('members')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              👥 멤버 ({MOCK_MEMBERS.length})
            </motion.button>
            <motion.button
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: activeTab === 'links' ? '#D97757' : 'rgba(217, 119, 87, 0.1)',
                color: activeTab === 'links' ? '#FFFFFF' : '#8B7355',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
              onClick={() => setActiveTab('links')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              🔗 링크/코드 ({MOCK_LINKS.length})
            </motion.button>
          </div>

          {/* Members Tab */}
          <AnimatePresence mode="wait">
            {activeTab === 'members' && (
              <motion.div
                key="members"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
              >
                <div style={styles.memberList}>
                  {MOCK_MEMBERS.map((member) => (
                    <motion.div
                      key={member.id}
                      style={styles.memberItem}
                      whileHover={{ backgroundColor: 'rgba(217, 119, 87, 0.06)' }}
                    >
                      <div style={styles.memberAvatar}>{member.avatar}</div>
                      <div style={styles.memberInfo}>
                        <div style={styles.memberName}>{member.name}</div>
                        <div style={styles.memberEmail}>{member.email}</div>
                      </div>
                      <span style={getRoleBadgeStyle(member.role)}>
                        {getRoleLabel(member.role)}
                      </span>
                      {member.role !== 'owner' && (
                        <motion.button
                          style={styles.iconBtn}
                          whileHover={{ backgroundColor: 'rgba(220, 53, 69, 0.1)' }}
                          whileTap={{ scale: 0.9 }}
                        >
                          ✕
                        </motion.button>
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Links Tab */}
            {activeTab === 'links' && (
              <motion.div
                key="links"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div style={styles.linkList}>
                  {MOCK_LINKS.map((link) => (
                    <motion.div
                      key={link.id}
                      style={styles.linkItem}
                      whileHover={{ borderColor: 'rgba(217, 119, 87, 0.3)' }}
                    >
                      <div style={{
                        ...styles.linkIcon,
                        backgroundColor: link.type === 'link' 
                          ? 'rgba(217, 119, 87, 0.1)' 
                          : 'rgba(139, 105, 20, 0.1)',
                      }}>
                        {link.type === 'link' ? '🔗' : '🎫'}
                      </div>
                      <div style={styles.linkInfo}>
                        <div style={styles.linkTitle}>
                          {link.type === 'link' ? '공유 링크' : `코드: ${link.code}`}
                          <span style={{
                            ...styles.memberBadge,
                            ...(link.permission === 'edit' ? styles.editBadge : styles.viewBadge),
                          }}>
                            {link.permission === 'edit' ? '편집' : '보기'}
                          </span>
                        </div>
                        <div style={styles.linkMeta}>
                          {new Date(link.createdAt).toLocaleDateString('ko-KR')} 생성 · 
                          {link.uses}/{link.maxUses || '∞'} 사용
                          {link.description && ` · ${link.description}`}
                        </div>
                      </div>
                      <div style={styles.linkActions}>
                        <motion.button
                          style={styles.iconBtn}
                          whileHover={{ backgroundColor: 'rgba(217, 119, 87, 0.15)' }}
                          whileTap={{ scale: 0.9 }}
                          title="복사"
                        >
                          📋
                        </motion.button>
                        <motion.button
                          style={styles.iconBtn}
                          whileHover={{ backgroundColor: 'rgba(220, 53, 69, 0.1)' }}
                          whileTap={{ scale: 0.9 }}
                          title="삭제"
                        >
                          🗑️
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Modals */}
      <ShareLinkModal
        isOpen={showLinkModal}
        onClose={() => setShowLinkModal(false)}
        calendarId={calendarId}
        calendarName={calendarName}
      />
      <InviteCodeModal
        isOpen={showCodeModal}
        onClose={() => setShowCodeModal(false)}
        calendarId={calendarId}
        calendarName={calendarName}
      />
    </div>
  );
}

export default ShareSettingsPanel;
