# mapping SD_Update_Billing_DocItemstatus_By_Invoice

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SD_Update_Billing_DocItemstatus_By_Invoice.xml`

- จาก `-` → `Billing`
- description: Update_Billing_DocItemStatus_By_Invoice

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Billing`

- **ตารางลูก `BillingDocItem`** ← แถวต้นทาง = `$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `$DESTITEM.{"detailOrderNo"}.equals($ITEM.{"refdetailorderno"})` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status |  | `0` |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**BillingDocItem** — refMasterField=BILLINGID

