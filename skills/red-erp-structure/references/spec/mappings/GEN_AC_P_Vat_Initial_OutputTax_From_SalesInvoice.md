# mapping GEN_AC_P_Vat_Initial_OutputTax_From_SalesInvoice

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_Vat_Initial_OutputTax_From_SalesInvoice.xml`

- จาก `-` → `Outputtax`
- description: GEN_AC_P_Vat_Initial_OutputTax_From_SalesInvoice

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Outputtax`

- **ตารางลูก `OutputtaxItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| vat_year | (ชื่อเดียวกัน) |  | Y |  |
| vat_month | (ชื่อเดียวกัน) |  | Y |  |

**OutputtaxItem** — refMasterField=OUTPUTTAXID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| taxinvoice_txdate | (ชื่อเดียวกัน) |  | Y |  |
| customerID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| customerName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
