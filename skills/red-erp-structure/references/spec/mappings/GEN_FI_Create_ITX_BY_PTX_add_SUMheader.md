# mapping GEN_FI_Create_ITX_BY_PTX_add_SUMheader

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_Create_ITX_BY_PTX_add_SUMheader.xml`

- จาก `-` → `Inputtax`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Inputtax`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| netamount_before_vat | `GETSUMVALUE($M.getProperty("InputtaxItem"), "netamount_before_vat")` |  |  |
| vat_amount | `GETSUMVALUE($M.getProperty("InputtaxItem"), "vat_amount")` |  |  |
| claim_vat | `GETSUMVALUE($M.getProperty("InputtaxItem"), "claim_vat")` |  |  |
| unclaim_vat | `GETSUMVALUE($M.getProperty("InputtaxItem"), "unclaim_vat")` |  |  |
| prohibit_vat | `GETSUMVALUE($M.getProperty("InputtaxItem"), "prohibit_vat")` |  |  |

- **ตารางลูก `InputtaxItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vat_year | (ชื่อเดียวกัน) |  | Y |  |
| vat_month | (ชื่อเดียวกัน) |  | Y |  |
| vat_branchID | (ชื่อเดียวกัน) |  |  | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchCode | (ชื่อเดียวกัน) |  |  | reference=businessplacebusinessplace referenceName=businessplace |
| vat_branchName | (ชื่อเดียวกัน) |  |  | reference=businessplacebusinessplace referenceName=businessplace |

**InputtaxItem** — refMasterField=INPUTTAXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txdate | (ชื่อเดียวกัน) |  | Y |  |
| vendorID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| vendorName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
