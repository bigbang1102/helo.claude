# mapping SD_Update_DailyCheck_from_uploadCSV

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SD_Update_DailyCheck_from_uploadCSV.xml`

- จาก `-` → `Dailycheck`
- description: SDUpdate_DailyCheck_from_uploadCSV

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Dailycheck`

- **ตารางลูก `RecordItem`** ← แถวต้นทาง = `QUERYDATA("select ROOM, ISVALID, if(ISVALID="Y" or ISVALID="",1,OPEN_ROUND) AS OPEN_ROUND, if(ISVALID="Y" or ISVALID="",6,CLOSE_ROUND) AS CLOSE_ROUND, ROUND1, ROUND2, ROUND3, ROUND4, ROUND5, ROUND6, REMARK from initdailycheck where DAILYCHECKTXNO='"+$M.getProperty("txNo")+"' order by ROOM", "")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `clear`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| remark |  | `clear` |  |

  - กลุ่ม `2` — order-no `2` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| room | `$ITEM.getProperty("ROOM")` |  |  |
| isvalid | `$ITEM.getProperty("ISVALID")` |  |  |
| open_round | `$ITEM.getProperty("OPEN_ROUND")` |  |  |
| close_round | `$ITEM.getProperty("CLOSE_ROUND")` |  |  |
| remark | `$ITEM.getProperty("REMARK")` |  |  |
| round1 | `$ITEM.getProperty("ROUND1")` |  |  |
| round2 | `$ITEM.getProperty("ROUND2")` |  |  |
| round3 | `$ITEM.getProperty("ROUND3")` |  |  |
| round4 | `$ITEM.getProperty("ROUND4")` |  |  |
| round5 | `$ITEM.getProperty("ROUND5")` |  |  |
| round6 | `$ITEM.getProperty("ROUND6")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recordbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recordbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recordbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**RecordItem** — refMasterField=DAILYCHECKID

