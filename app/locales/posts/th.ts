import type { PostLocalized, PostSlug } from '../../lib/post-types'

export const posts: Record<PostSlug, PostLocalized> = {
  'nodejs-versions': {
    title: 'เวอร์ชัน Node.js, npm และ Corepack: คู่มือการใช้งาน',
    description: 'ตั้งแต่การเลือก LTS หรือ Current ไปจนถึงรีลีสหลัก registry ของ npm, prefix แบบ global และ Corepack: ภาพรวมเชิงปฏิบัติของการจัดการสภาพแวดล้อม Node.js',
    lede: 'ทำความเข้าใจรอบการออกรีลีส ความสามารถสำคัญของรันไทม์ และแพ็กเกจ npm ถูกเก็บไว้ที่ใดจริงๆ',
    keywords: ['เวอร์ชัน Node.js', 'Node.js LTS', 'npm registry', 'npm prefix', 'Corepack', 'Envis'],
  },
  'quick-start': {
    title: 'เริ่มต้นใช้งาน Envis อย่างรวดเร็ว',
    description: 'คู่มือเริ่มต้นสำหรับการติดตั้ง Envis สร้างสภาพแวดล้อมแรกของคุณ และเพิ่มบริการ',
    lede: 'เริ่มใช้งาน Envis ในสามขั้นตอน: ติดตั้ง สร้างสภาพแวดล้อม และเพิ่มบริการ',
    keywords: ['เริ่มต้นใช้งาน Envis', 'บทช่วยสอน Envis', 'การจัดการสภาพแวดล้อม', 'สภาพแวดล้อมใหม่'],
  },
  'envis-intro': {
    title: 'การใช้งาน Envis',
    description: 'Envis คืออะไร แก้ปัญหาใด และสภาพแวดล้อม บริการ และการเปิดใช้งานทำงานอย่างไร',
    lede: 'ติดตั้ง ประกอบ และสลับเครื่องมือพัฒนาผ่านสภาพแวดล้อมที่ทำซ้ำได้: แนวคิดหลักและเวิร์กโฟลว์โดยทั่วไปของ Envis',
    keywords: ['คู่มือ Envis', 'บทช่วยสอน Envis', 'การจัดการสภาพแวดล้อมการพัฒนา', 'การแยกสภาพแวดล้อม', 'Node.js', 'Java', 'MySQL'],
  },
  'cli-commands': {
    title: 'คำสั่ง Envis CLI',
    description: 'การใช้งานเทอร์มินัลแบบครบถ้วนสำหรับ envis use, list, refresh และคำสั่งที่เกี่ยวข้อง พร้อมนามแฝงและตัวอย่าง',
    lede: 'นอกเหนือจาก GUI ให้สลับและตรวจสอบสภาพแวดล้อม Envis ด้วยคำสั่งในเทอร์มินัลเพียงไม่กี่คำสั่ง',
    keywords: ['Envis CLI', 'envis use', 'envis list', 'envis refresh', 'คำสั่งเทอร์มินัล'],
  },
  'modules': {
    title: 'Envis ทำงานอย่างไร',
    description: 'ตั้งแต่การแยกสภาพแวดล้อมและวงจรชีวิตของบริการ ไปจนถึง CLI และ IPC: พาทัวร์ว่า Envis ประกอบขึ้นมาอย่างไร',
    lede: 'เรียนรู้ว่า Envis จำลองสภาพแวดล้อม บริการ และข้อมูลบริการอย่างไร การเปิดใช้งานใน shell ทำงานอย่างไร และ Rust core, GUI และ CLI ทำงานร่วมกันอย่างไร',
    keywords: ['สถาปัตยกรรม Envis', 'การแยกสภาพแวดล้อม', 'Tauri', 'Rust', 'CLI', 'โมดูล'],
  },
}
