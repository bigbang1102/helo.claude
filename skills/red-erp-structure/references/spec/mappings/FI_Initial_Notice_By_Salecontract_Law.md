# mapping FI_Initial_Notice_By_Salecontract_Law

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Notice_By_Salecontract_Law.xml`

- จาก `-` → `Notice`
- description: FI_Initial_Notice_By_Salecontract

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Notice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| outstanding_fromdate |  | `2011-01-01` |  |
| outstanding_todate |  | `2011-10-31` |  |
| contact_person |  | `คุณเสาว์ภา หนูสวัสดิ์` |  |
| contact_tel |  | `02-2379150-60 ต่อ 3313 และ เบอร์มือถือ 0846570038` |  |
| credit_term |  | `7` |  |
| createbyCode |  | `004004` |  |
| createbyName |  | `เสาว์ภา หนูสวัสดิ์` |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| tenantID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
