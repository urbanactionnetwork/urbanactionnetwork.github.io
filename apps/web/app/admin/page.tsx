'use client'
import { useEffect } from 'react'
import { ADMIN_URL } from '@/app/news/cms-config'
export default function AdminPage() {
  useEffect(() => { window.location.replace(ADMIN_URL) }, [])
  return <section className="mx-auto max-w-2xl px-6 py-16"><h1 className="mb-4 text-2xl font-semibold">도시연대 공지사항 관리</h1><p className="mb-6">관리자 로그인 화면으로 연결합니다.</p><a className="underline" href={ADMIN_URL}>관리자 화면 열기</a></section>
}
