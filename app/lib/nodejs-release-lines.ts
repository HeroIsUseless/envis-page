export type NodejsReleaseStatus = 'activeLts' | 'maintenanceLts' | 'current' | 'endOfLife'

export interface NodejsReleaseLine {
  version: string
  status: NodejsReleaseStatus
  released: string
  lts: string
  eol: string
}

/** Dates from https://github.com/nodejs/Release — update when a release line changes. */
export const NODEJS_RELEASE_LINES: NodejsReleaseLine[] = [
  { version: 'v26', status: 'activeLts', released: '2026-05-05', lts: '2026-10-28', eol: '2029-04-30' },
  { version: 'v24', status: 'maintenanceLts', released: '2025-05-06', lts: '2025-10-28', eol: '2028-04-30' },
  { version: 'v22', status: 'maintenanceLts', released: '2024-04-24', lts: '2024-10-29', eol: '2027-04-30' },
  { version: 'v20', status: 'endOfLife', released: '2023-04-18', lts: '2023-10-24', eol: '2026-04-30' },
  { version: 'v18', status: 'endOfLife', released: '2022-04-19', lts: '2022-10-25', eol: '2025-04-30' },
]
