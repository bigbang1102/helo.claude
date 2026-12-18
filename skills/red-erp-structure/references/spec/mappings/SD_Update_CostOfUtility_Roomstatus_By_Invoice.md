# mapping SD_Update_CostOfUtility_Roomstatus_By_Invoice

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SD_Update_CostOfUtility_Roomstatus_By_Invoice.xml`

- จาก `-` → `Costofutility`
- description: Update_CostOfUtility_Roomstatus_By_Invoice

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Costofutility`

- **ตารางลูก `RoomItem`** ← แถวต้นทาง = `$M.{"MaterialItem"}` 
  - กลุ่ม `1` — order-no `1` ; condition `$DESTITEM.getProperty("detailOrderNo").equals($ITEM.getProperty("refdetailorderno"))` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| status |  | `0` |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**CostofutilityItem** — refMasterField=COSTOFUTILITYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| meterID | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| meterCode | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| meterName | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |

**RoomItem** — refMasterField=COSTOFUTILITYID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomID | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomCode | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
| roomName | (ชื่อเดียวกัน) |  |  | reference=roomroom referenceName=room |
