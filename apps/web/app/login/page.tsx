'use client';

import { Button } from '@/components/ui';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo & Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white dark:bg-gray-900 rounded-2xl shadow-lg mb-4">
            <span className="text-5xl">🍁</span>
          </div>
          <h1 className="text-3xl font-bold text-[#E85D4C]">Maple</h1>
          <p className="mt-2 text-gray-500">
            캘린더 구독 & 스케줄 관리 플랫폼
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 p-8">
          <h2 className="text-xl font-semibold text-center mb-6">로그인</h2>

          {/* Social Login Buttons */}
          <div className="space-y-3">
            <Button
              fullWidth
              variant="outline"
              size="lg"
              leftIcon={<GoogleIcon />}
              className="justify-center"
            >
              Google로 계속하기
            </Button>

            <Button
              fullWidth
              variant="outline"
              size="lg"
              leftIcon={<AppleIcon />}
              className="justify-center"
            >
              Apple로 계속하기
            </Button>

            <Button
              fullWidth
              variant="outline"
              size="lg"
              leftIcon={<KakaoIcon />}
              className="justify-center bg-[#FEE500] hover:bg-[#FDD835] border-[#FEE500] text-black"
            >
              카카오로 계속하기
            </Button>
          </div>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-gray-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white dark:bg-gray-900 text-gray-500">또는</span>
            </div>
          </div>

          {/* Email Login (Optional) */}
          <Button
            fullWidth
            variant="ghost"
            size="lg"
            className="justify-center"
          >
            이메일로 로그인
          </Button>
        </div>

        {/* Description */}
        <p className="mt-6 text-center text-sm text-gray-500">
          로그인하면 공개 캘린더를 구독하고<br />
          아이돌 스케줄을 한 눈에 볼 수 있어요.
        </p>

        {/* Terms */}
        <p className="mt-4 text-center text-xs text-gray-400">
          계속 진행하면{' '}
          <a href="/terms" className="underline hover:text-gray-600">이용약관</a>
          {' '}및{' '}
          <a href="/privacy" className="underline hover:text-gray-600">개인정보처리방침</a>
          에 동의하게 됩니다.
        </p>
      </div>
    </div>
  );
}

// Icons
function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
    </svg>
  );
}

function KakaoIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 01-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3z"/>
    </svg>
  );
}
