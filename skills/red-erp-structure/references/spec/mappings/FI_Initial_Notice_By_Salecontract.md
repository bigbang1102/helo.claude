# mapping FI_Initial_Notice_By_Salecontract

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Notice_By_Salecontract.xml`

- จาก `-` → `Notice`
- description: FI_Initial_Notice_By_Salecontract

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Notice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| contact_person |  | `คุณณัฏฐนันท์ ปฏิภาณพิพัฒน์` |  |
| contact_tel |  | `02-676-9606` |  |
| credit_term |  | `5` |  |
| createbyCode |  | `004003` |  |
| createbyName |  | `ดนัย คานดา` |  |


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
