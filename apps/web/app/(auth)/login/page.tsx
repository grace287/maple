"use client";

import { Button } from "@/components/ui/shadcn";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/shadcn";
import { useRouter } from "next/navigation";
import { Chrome, Sparkles } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const handleGoogleLogin = () => {
    // 실제 구현: OAuth 플로우
    router.push("/");
  };

  const handleKakaoLogin = () => {
    // 실제 구현: Kakao OAuth
    router.push("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: "linear-gradient(135deg, #FFFBF8 0%, #FEF7F3 50%, #F5F0EB 100%)" }}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D97757]/5 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#8B6914]/5 blur-3xl" />
      </div>

      <Card className="relative w-full max-w-[420px] shadow-2xl shadow-[#D97757]/10 border-[#E5DED6]/50 rounded-3xl overflow-hidden">
        {/* Top accent line */}
        <div className="h-1 bg-gradient-to-r from-[#D97757] via-[#8B6914] to-[#D97757]" />
        
        <CardHeader className="text-center space-y-5 pb-2 pt-8">
          {/* Logo */}
          <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-[#D97757] to-[#C86347] flex items-center justify-center shadow-xl shadow-[#D97757]/30">
            <Sparkles className="h-10 w-10 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-[#2D1B14] tracking-tight">Maple에 오신 것을 환영합니다</CardTitle>
            <p className="text-[#8B7355] mt-2 text-sm leading-relaxed">
              좋아하는 아이돌, 스포츠, 스트리머의<br />모든 일정을 한 곳에서
            </p>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 pt-4 pb-8 px-8">
          {/* Kakao Login - Primary */}
          <Button
            className="w-full h-13 text-base gap-3 bg-[#FEE500] text-[#3C1E1E] hover:bg-[#FDD835] rounded-xl font-semibold shadow-md shadow-[#FEE500]/30 transition-all hover:shadow-lg"
            onClick={handleKakaoLogin}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 0 1-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3z" />
            </svg>
            카카오로 시작하기
          </Button>

          {/* Google Login */}
          <Button
            variant="outline"
            className="w-full h-13 text-base gap-3 hover:bg-[#FEF7F3] rounded-xl border-[#E5DED6] text-[#2D1B14] font-medium transition-all hover:border-[#D97757]/30"
            onClick={handleGoogleLogin}
          >
            <Chrome className="h-5 w-5 text-[#6B5C4C]" />
            Google로 계속하기
          </Button>

          {/* Apple Login */}
          <Button
            variant="outline"
            className="w-full h-13 text-base gap-3 bg-[#1A1A1A] text-white hover:bg-[#2D2D2D] border-[#1A1A1A] rounded-xl font-medium transition-all"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            Apple로 계속하기
          </Button>

          {/* Divider */}
          <div className="relative py-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E5DED6]" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-[#8B7355] font-medium">또는</span>
            </div>
          </div>

          {/* Guest mode */}
          <Button
            variant="ghost"
            className="w-full text-[#D97757] hover:text-[#C86347] hover:bg-[#FEF7F3] rounded-xl font-medium"
            onClick={() => router.push("/")}
          >
            먼저 둘러보기
          </Button>

          {/* Terms */}
          <p className="text-xs text-center text-[#8B7355] pt-4 leading-relaxed">
            계속 진행하면{" "}
            <a href="/terms" className="underline hover:text-[#D97757] transition-colors">
              서비스 이용약관
            </a>
            과{" "}
            <a href="/privacy" className="underline hover:text-[#D97757] transition-colors">
              개인정보처리방침
            </a>
            에 동의하는 것으로 간주됩니다.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
