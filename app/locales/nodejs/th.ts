import type { NodejsArticleContent } from '../../lib/nodejs-types'

export const nodejs: NodejsArticleContent = {
  intro: {
    heading: 'Node.js และสายรีลีส',
    body: 'Node.js คือรันไทม์ JavaScript ที่สร้างบนเอนจิน V8 ของ Chrome ถูกใช้อย่างแพร่หลายสำหรับเครื่องมือบนเว็บ แอปพลิเคชันเซิร์ฟเวอร์ และระบบอัตโนมัติ เว็บไซต์อย่างเป็นทางการมักมีทั้งสายรีลีส LTS และ Current ให้เลือก',
    ltsBody: 'รีลีสแบบ Long Term Support เน้นความเสถียรและการอัปเดตความปลอดภัย และเป็นตัวเลือกที่แนะนำสำหรับการใช้งานจริง Envis มีให้เฉพาะรีลีส LTS เท่านั้น',
    currentBody: 'Current ส่งมอบฟีเจอร์ใหม่ได้เร็วขึ้น อัปเดตบ่อยกว่า มีอายุขัยสั้นกว่า และอาจต้องทำงานด้านความเข้ากันได้มากกว่า เหมาะสำหรับการประเมินและทดสอบมากที่สุด',
    note: 'กำหนดการออกรีลีสของ Node.js อาจเปลี่ยนแปลงได้ โปรดเลือกรีลีสตามสถานะ LTS และวันที่บำรุงรักษาบนหน้า Releases อย่างเป็นทางการ แทนที่จะอาศัยเพียงความสอดคล้องของเลขเวอร์ชัน',
    schedule: 'ตามแผนที่ประกาศไว้ Node.js 27 จะยุติการแยก Current และ LTS ตามเลขคี่-เลขคู่ มีแผนออกรีลีสหลักหนึ่งครั้งทุกเดือนเมษายน โดยเลขรีลีสหลักจะเรียงตามปี: Node.js 27 ในปี 2027, Node.js 28 ในปี 2028 และเป็นเช่นนี้ต่อไป โปรดตรวจสอบสถานะสุดท้ายกับกำหนดการอย่างเป็นทางการเสมอ',
  },
  releases: {
    heading: 'จาก Node.js 14 ถึง 26',
    intro: 'Envis มี Node.js ตั้งแต่ 14 ไปจนถึงรีลีส LTS ล่าสุดที่รองรับ รีลีสเก่าถูกละเว้นเนื่องจากมีการใช้งานน้อย นี่คือความสามารถที่โดดเด่นในแต่ละสายรีลีสหลัก',
    items: [
      { date: 'เมษายน 2020', detail: 'เพิ่ม optional chaining (?.) และ nullish coalescing (??) พร้อมปรับปรุงการรองรับ ES module อย่างมาก และไม่ต้องใช้แฟล็ก --experimental-modules อีกต่อไป' },
      { date: 'เมษายน 2021', detail: 'เพิ่มบิลด์ Apple Silicon อย่างเป็นทางการ และเปิดตัว Corepack สำหรับจัดการตัวจัดการแพ็กเกจอย่าง Yarn และ pnpm' },
      { date: 'เมษายน 2022', detail: 'รวม Fetch API ที่ใช้ Undici และ Web Streams API ส่งเสริมโปรโตคอล node: สำหรับโมดูลในตัว และย้ายไปใช้ OpenSSL 3.0' },
      { date: 'เมษายน 2023', detail: 'ทำให้ test runner เสถียร เพิ่ม Single Executable Applications (SEA) และเปิดใช้ Fetch และ WASI โดยค่าเริ่มต้น' },
      { date: 'เมษายน 2024', detail: 'เพิ่มการรองรับ require() ของ ESM แบบซิงโครนัส ทำให้ Watch Mode (--watch) เสถียร เปิดตัว WebSocket client และอัปเกรดเป็น V8 12.4' },
      { date: 'พฤษภาคม 2025', detail: 'รวม OpenSSL 3.5 รองรับ import attributes สำหรับโมดูล JSON ขยาย test runner และอัปเกรดเป็น V8 13.x' },
      { date: 'พฤษภาคม 2026', detail: 'เดินหน้าด้วย V8 รุ่นใหม่และฟีเจอร์ภาษา JavaScript ต่อไป พร้อมลบ API ที่เลิกใช้แล้ว โปรดดูบันทึกการออกรีลีสอย่างเป็นทางการสำหรับฟีเจอร์และระดับความเสถียรที่แน่นอน' },
    ],
    appleTitle: 'Node.js 14 บน Apple Silicon',
    appleBody: 'Node.js 14 ไม่มีบิลด์ macOS ARM64 อย่างเป็นทางการ Envis จึงมีให้บิลด์ x64 บน Mac ที่ใช้ Apple Silicon ให้รันเทอร์มินัล x64 ผ่าน Rosetta 2: เปิด Finder → Applications → Utilities เปิด Get Info ของ Terminal เปิดใช้ “Open using Rosetta” แล้วเปิด Terminal ใหม่ Envis จะแสดงคำเตือนความเข้ากันได้เมื่อตรวจพบการใช้งานร่วมกันนี้',
  },
  registry: {
    heading: 'npm registry: แพ็กเกจมาจากไหน',
    body: 'npm คือตัวจัดการแพ็กเกจเริ่มต้นที่ติดตั้งมาพร้อม Node.js npm registry คือบริการกลางสำหรับเผยแพร่แพ็กเกจ JavaScript เมื่อคุณรัน `npm install <package>` ไคลเอนต์จะดาวน์โหลดแพ็กเกจจาก registry ที่ตั้งค่าไว้',
    official: 'Registry อย่างเป็นทางการ: ',
    npmmirror: 'npmmirror: ',
    tencent: 'มิเรอร์ของ Tencent Cloud: ',
    envBody: 'ตัวแปรสภาพแวดล้อม `NPM_CONFIG_REGISTRY` ใช้เลือก registry ชั่วคราว การตั้งค่าตัวแปรนี้ใน shell profile ของคุณจะทำให้มีผลกับคำสั่งถัดไป Envis ใช้ตัวแปรนี้เพื่อให้สลับ registry ได้ในคลิกเดียว',
  },
  packages: {
    heading: 'แพ็กเกจ local, แพ็กเกจ global และการ resolve โมดูล',
    body: 'dependency ของโปรเจกต์จะถูกติดตั้งไว้ใน `node_modules/` ของโปรเจกต์ปัจจุบัน แพ็กเกจที่ติดตั้งด้วย `npm install -g <package>` จะไปยังตำแหน่ง global ซึ่งกำหนดโดยการตั้งค่า prefix ของ npm',
    macLinux: 'ตำแหน่งทั่วไปบน macOS/Linux: ',
    windows: 'ตำแหน่งทั่วไปบน Windows: ',
    nvm: 'เมื่อใช้ nvm: ',
    note: 'อย่าสับสนระหว่างตำแหน่งที่ติดตั้ง npm กับการ resolve โมดูลของ Node.js การ import/require ปกติจะค้นหา node_modules จากไดเรกทอรีปัจจุบันขึ้นไปยังไดเรกทอรีหลัก แต่จะไม่ค้นหา node_modules ส่วน global โดยค่าเริ่มต้น การติดตั้งแบบ global มีประโยชน์หลักกับเครื่องมือบรรทัดคำสั่ง',
  },
  prefix: {
    heading: 'NPM_CONFIG_PREFIX และ PATH',
    body1: 'ตัวแปรสภาพแวดล้อม `NPM_CONFIG_PREFIX` เปลี่ยน prefix ที่ใช้สำหรับการติดตั้ง npm แบบ global ชั่วคราว บน macOS/Linux แพ็กเกจมักอยู่ใต้ `<prefix>/lib/node_modules/` และลิงก์ไฟล์ปฏิบัติการอยู่ใต้ `<prefix>/bin/` บน Windows แพ็กเกจจะอยู่ใต้ `<prefix>\\node_modules\\` และไฟล์ปฏิบัติการจะอยู่ใต้ `<prefix>\\` โดยตรง',
    body2: 'การเปลี่ยน prefix ไม่ได้ย้ายรันไทม์ Node.js หากต้องการเรียกคำสั่งที่ติดตั้งแบบ global โดยตรง ให้เพิ่ม `<prefix>/bin` ลงใน PATH บน macOS/Linux หรือเพิ่ม `<prefix>` บน Windows Envis จะอัปเดต PATH โดยอัตโนมัติเมื่อคุณเปลี่ยน prefix ผ่านหน้าจอ',
  },
  corepack: {
    heading: 'Corepack',
    body: 'Corepack คือพร็อกซีตัวจัดการแพ็กเกจที่แจกพร้อมรีลีส Node.js บางรุ่น และเปิดตัวใน Node.js 16.9.0 โปรเจกต์สามารถประกาศ Yarn หรือ pnpm และเวอร์ชันผ่านฟิลด์ packageManager ใน package.json และ Corepack จะเตรียมเวอร์ชันนั้นให้โดยไม่ต้องติดตั้งแบบ global ด้วยมือ การรวมมาให้และการเปิดใช้งานโดยค่าเริ่มต้นแตกต่างกันไปตามรีลีส Node.js ดังนั้นควรตรวจสอบด้วย `corepack --version` ก่อนพึ่งพามัน',
  },
}
