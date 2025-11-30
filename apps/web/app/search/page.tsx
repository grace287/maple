'use client';

import { useState } from 'react';
import { AppShell } from '@/components/layout';
import { Button, Input, Card } from '@/components/ui';

interface SearchResult {
  id: string;
  name: string;
  owner: string;
  isPublic: boolean;
  subscriberCount: number;
  color: string;
  isSubscribed: boolean;
}

// Mock Data
const mockResults: SearchResult[] = [
  {
    id: '1',
    name: 'LE SSERAFIM Official',
    owner: 'HYBE',
    isPublic: true,
    subscriberCount: 125000,
    color: '#A855F7',
    isSubscribed: true,
  },
  {
    id: '2',
    name: 'NewJeans Schedule',
    owner: 'ADOR',
    isPublic: true,
    subscriberCount: 98000,
    color: '#EC4899',
    isSubscribed: false,
  },
  {
    id: '3',
    name: 'BTS Official',
    owner: 'BIGHIT',
    isPublic: true,
    subscriberCount: 500000,
    color: '#8B5CF6',
    isSubscribed: false,
  },
  {
    id: '4',
    name: 'IVE 다이브 캘린더',
    owner: 'STARSHIP',
    isPublic: true,
    subscriberCount: 75000,
    color: '#F97316',
    isSubscribed: true,
  },
];

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>(mockResults);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Filter mock data for demo
    const filtered = mockResults.filter(
      (r) =>
        r.name.toLowerCase().includes(query.toLowerCase()) ||
        r.owner.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  };

  const toggleSubscribe = (id: string) => {
    setResults((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, isSubscribed: !r.isSubscribed } : r
      )
    );
  };

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto">
        {/* Search Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">캘린더 검색</h1>
          <p className="text-gray-500">
            아이돌, 팬 커뮤니티의 공개 캘린더를 찾아 구독하세요
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex gap-3">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="아이돌명, 닉네임으로 검색..."
              leftIcon={<SearchIcon />}
              className="flex-1"
            />
            <Button type="submit">검색</Button>
          </div>
        </form>

        {/* Results */}
        <div className="space-y-4">
          {results.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">검색 결과가 없습니다</p>
            </div>
          ) : (
            results.map((result) => (
              <Card key={result.id} hover className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {/* Color Badge */}
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: result.color + '20' }}
                  >
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: result.color }}
                    />
                  </div>
                  
                  {/* Info */}
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{result.name}</h3>
                      {result.isPublic && (
                        <span className="px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">
                          공개
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">
                      {result.owner} · 구독자 {formatNumber(result.subscriberCount)}명
                    </p>
                  </div>
                </div>

                {/* Subscribe Button */}
                <Button
                  variant={result.isSubscribed ? 'secondary' : 'primary'}
                  size="sm"
                  onClick={() => toggleSubscribe(result.id)}
                >
                  {result.isSubscribed ? '구독중' : '구독'}
                </Button>
              </Card>
            ))
          )}
        </div>
      </div>
    </AppShell>
  );
}

function formatNumber(num: number): string {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '만';
  }
  return num.toLocaleString();
}

function SearchIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}
