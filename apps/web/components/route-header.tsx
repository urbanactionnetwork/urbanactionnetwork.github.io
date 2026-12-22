'use client'
import { usePathname } from 'next/navigation'
import { SiteHeader } from './site-header'
export function RouteHeader() {
  const pathname = usePathname()
  return pathname === '/' ? null : <SiteHeader />
}
