export interface NodejsArticleContent {
  intro: {
    heading: string
    body: string
    ltsBody: string
    currentBody: string
    note: string
    schedule: string
  }
  releases: {
    heading: string
    intro: string
    items: { date: string; detail: string }[]
    appleTitle: string
    appleBody: string
  }
  registry: {
    heading: string
    body: string
    official: string
    npmmirror: string
    tencent: string
    envBody: string
  }
  packages: {
    heading: string
    body: string
    macLinux: string
    windows: string
    nvm: string
    note: string
  }
  prefix: {
    heading: string
    body1: string
    body2: string
  }
  corepack: {
    heading: string
    body: string
  }
}
