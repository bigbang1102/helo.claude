# mapping GEN_AC_P_023_Create_Lockdata

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_AC_P_023_Create_Lockdata.xml`

- จาก `-` → `Lockdata`
- description: AC_Create_Lockdata

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Lockdata`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$M.getProperty("fiscalyear")` |  |  |
| name | `$M.getProperty("fiscalyear")` |  |  |
| processyear | `$M.getProperty("fiscalyear")` |  |  |

- **ตารางลูก `PeriodItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| processmonth | `$M.getProperty("period")` |  |  |
| description | `$M.getProperty("period").equals($DESTITEM.{"processmonth"})?null:$M.getProperty("period")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |

**PeriodItem** — refMasterField=LOCKDATAID

