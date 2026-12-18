# mapping update_taxinvoiceinfo_by_pdpa

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/update_taxinvoiceinfo_by_pdpa.xml`

- จาก `-` → `Taxinvoiceinfo`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Taxinvoiceinfo`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| pdpatxno | `$M.getString("txNo")` |  |  |
| pdpatxtype | `$M.getString("txType")` |  |  |
| agreement_message | `$M.getString("agreement_message")` |  |  |

- **ตารางลูก `ProductItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| reportname | (ชื่อเดียวกัน) |  | Y |  |
| occupationID | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationCode | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |
| occupationName | (ชื่อเดียวกัน) |  |  | reference=occupationoccupation referenceName=occupation |

**ProductItem** — refMasterField=TAXINVOICEINFOID

