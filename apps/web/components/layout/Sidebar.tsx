'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Avatar, AvatarFallback } from '@/components/ui/Avatar';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-64
          bg-white dark:bg-gray-900
          border-r border-gray-200 dark:border-gray-800
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-gray-800">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🍁</span>
            <span className="text-xl font-bold text-[#E85D4C]">Maple</span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          {/* My Calendars Section */}
          <div className="mb-6">
            <h3 className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              내 캘린더
            </h3>
            <ul className="space-y-1">
              <SidebarItem
                href="/"
                icon={<CalendarIcon />}
                label="개인 일정"
                color="#3B82F6"
                isActive={pathname === '/'}
              />
              <SidebarItem
                href="/calendars/group"
                icon={<UsersIcon />}
                label="그룹 캘린더"
                color="#22C55E"
                isActive={pathname === '/calendars/group'}
              />
              <li>
                <Link
                  href="/calendars/new"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <PlusIcon />
                  <span className="text-sm">새 캘린더 만들기</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Subscribed Calendars Section */}
          <div className="mb-6">
            <h3 className="px-3 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
              구독한 캘린더
            </h3>
            <ul className="space-y-1">
              <SidebarItem
                href="#"
                icon={<span className="w-3 h-3 rounded-full bg-purple-500" />}
                label="LE SSERAFIM 스케줄"
                isActive={false}
                hasCheckbox
                checked
              />
              <SidebarItem
                href="#"
                icon={<span className="w-3 h-3 rounded-full bg-pink-500" />}
                label="NewJeans Schedule"
                isActive={false}
                hasCheckbox
              />
              <SidebarItem
                href="#"
                icon={<span className="w-3 h-3 rounded-full bg-violet-500" />}
                label="BTS Official"
                isActive={false}
                hasCheckbox
              />
              <li>
                <Link
                  href="/search"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <SearchIcon />
                  <span className="text-sm">캘린더 검색</span>
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <Link
            href="/profile"
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Avatar size="sm" className="bg-purple-500">
              <span className="text-white text-xs font-medium">G</span>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Grace</p>
              <p className="text-xs text-gray-500 truncate">grace@example.com</p>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}

interface SidebarItemProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  color?: string;
  isActive: boolean;
  hasCheckbox?: boolean;
  checked?: boolean;
}

function SidebarItem({
  href,
  icon,
  label,
  isActive,
  hasCheckbox,
  checked = false,
}: SidebarItemProps) {
  return (
    <li>
      <Link
        href={href}
        className={`
          flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
          ${isActive
            ? 'bg-[#E85D4C]/10 text-[#E85D4C]'
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
          }
        `}
      >
        {hasCheckbox ? (
          <input
            type="checkbox"
            defaultChecked={checked}
            className="w-4 h-4 rounded border-gray-300 text-[#E85D4C] focus:ring-[#E85D4C]"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          icon
        )}
        {hasCheckbox && icon}
        <span className="text-sm flex-1 truncate">{label}</span>
      </Link>
    </li>
  );
}

// Icons
function CalendarIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}
