'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { trackPageview } from '../lib/daji-stat'

// 网页端 PV 上报：挂在根布局里，每次页面加载或客户端路由切换记一条 event 5。
// 同一路径不重复上报。
export function DajiAnalytics() {
  const pathname = usePathname()
  const lastPath = useRef('')

  useEffect(() => {
    if (!pathname || pathname === lastPath.current) return
    lastPath.current = pathname
    trackPageview(pathname)
  }, [pathname])

  return null
}
