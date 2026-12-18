# mapping F_53_03_PeriodEnd_LockPeriod

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_53_03_PeriodEnd_LockPeriod.xml`

- จาก `-` → `Fiscalyears`
- description: F_53_03_PeriodEnd_LockPeriod

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Fiscalyears`

- **ตารางลูก `PeriodItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `$DESTITEM.getInt("periodno")<=$M.getInt("period")` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| closing_status |  | `1` |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**PeriodItem** — refMasterField=FISCALYEARSID

