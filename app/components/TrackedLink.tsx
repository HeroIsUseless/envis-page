'use client'

import type { AnchorHTMLAttributes, MouseEventHandler } from 'react'
import { trackDownloadClick, trackStoreClick } from '../lib/daji-stat'

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'onClick'> & {
  stat?: 'download' | 'store'
  statTarget: string
  onClick?: MouseEventHandler<HTMLAnchorElement>
}

/** 需要统计点击的外链。点击时先记一条 daji 埋点再照常跳转。 */
export function TrackedLink({
  stat = 'download',
  statTarget,
  onClick,
  children,
  ...rest
}: Props) {
  return (
    <a
      {...rest}
      onClick={(event) => {
        onClick?.(event)
        if (stat === 'store') {
          trackStoreClick(statTarget)
        } else {
          trackDownloadClick(statTarget)
        }
      }}
    >
      {children}
    </a>
  )
}
