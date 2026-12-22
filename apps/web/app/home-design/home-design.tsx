'use client'
import { useEffect } from 'react'
import { mountHomepage } from './home-controller'
import { NEWS_ENDPOINT } from '@/app/news/cms-config'
export function HomeDesign({ html, css }: { html: string; css: string }) {
  useEffect(() => mountHomepage({ newsURL: NEWS_ENDPOINT }), [])
  return <><style dangerouslySetInnerHTML={{ __html: css }} /><div className="dosi-home" dangerouslySetInnerHTML={{ __html: html }} /></>
}
