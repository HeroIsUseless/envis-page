import type { ServiceUi } from '../../lib/service-types'

export const serviceUi: ServiceUi = {
  navServices: 'บริการ',
  hubMetaTitle: 'บริการ',
  hubMetaDescription:
    'รันไทม์ ฐานข้อมูล เซิร์ฟเวอร์ และเครื่องมือในเครื่องที่ Envis ติดตั้ง ตั้งค่า และแยกสภาพแวดล้อมได้บน macOS, Windows และ Linux',
  hubTitle: 'บริการที่ Envis จัดการได้',
  hubLede:
    'Envis ติดตั้ง ตั้งค่า และแยกสภาพแวดล้อมรันไทม์ ฐานข้อมูล เซิร์ฟเวอร์ และเครื่องมือในเครื่องที่โปรเจกต์ของคุณต้องการ เลือกบริการเพื่อดูว่าแผงควบคุมของบริการนั้นจัดการอะไรบ้าง และทำงานร่วมกับสภาพแวดล้อมอย่างไร',
  hubRunnableTitle: 'บริการที่รันได้',
  hubRunnableDescription:
    'บริการที่รันได้สามารถเริ่ม หยุด และเริ่มใหม่ได้จาก Envis โดยแต่ละบริการมีไดเรกทอรีข้อมูล พอร์ต และการตั้งค่าของตัวเองภายในสภาพแวดล้อม',
  hubToolchainTitle: 'บริการแบบชุดเครื่องมือ',
  hubToolchainDescription:
    'บริการแบบชุดเครื่องมือจะถูกติดตั้งและตั้งค่าโดย Envis แต่ไม่ได้ทำงานเป็นดีมอน การเปิดใช้งานสภาพแวดล้อมจะเพิ่มไบนารีของบริการเหล่านี้ลงใน PATH ของเทอร์มินัล และส่งออกตัวแปรสภาพแวดล้อมที่เกี่ยวข้อง',
  hubCategories: {
    Languages: 'ภาษา',
    Databases: 'ฐานข้อมูล',
    Servers: 'เซิร์ฟเวอร์',
    'Custom & tools': 'กำหนดเองและเครื่องมือ',
  },
  hubResources: 'แหล่งข้อมูลเพิ่มเติม',
  serviceKindLabels: {
    Runnable: 'รันได้',
    Toolchain: 'ชุดเครื่องมือ',
  },
  service: 'บริการ',
  category: 'หมวดหมู่',
  type: 'ประเภท',
  updated: 'อัปเดตเมื่อ',
  whatEnvisManages: 'สิ่งที่ Envis จัดการ',
  configuration: 'การตั้งค่า',
  gettingStarted: 'เริ่มต้นใช้งาน',
  notes: 'หมายเหตุ',
  faq: 'คำถามที่พบบ่อย',
  furtherReading: 'อ่านเพิ่มเติม',
  relatedServices: 'บริการที่เกี่ยวข้อง',
  allServices: 'บริการทั้งหมด',
  versionDownloads: 'ดาวน์โหลดเวอร์ชันเก่า',
  allVersionDownloads: 'ดาวน์โหลดทุกเวอร์ชัน',
  docs: 'เอกสาร Envis',
  guides: 'คู่มือ Envis',
  corepackGuide: 'คู่มือ Corepack',
  npmGuide: 'คู่มือ npm registry',
}
