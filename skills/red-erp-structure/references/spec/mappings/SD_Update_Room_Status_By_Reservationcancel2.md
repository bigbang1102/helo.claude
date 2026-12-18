# mapping SD_Update_Room_Status_By_Reservationcancel2

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/SD_Update_Room_Status_By_Reservationcancel2.xml`

- จาก `-` → `Room`
- description: Update_Room_Status_By_ReservationCancel2

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Room`

- **ตารางลูก `RoomStatusItem`** ← แถวต้นทาง = `QUERYDATA("select c.code as room, '002' as room_status from reservationcancelreservationcancel as a ,reservationcancelreservationcancelreservationcancelroomitem as b,roomroom as c,reservationreservationreservationroomitem as d,reservationreservation as e where a.id=b.reservationcancelid and b.roomid=c.id and c.id=d.roomid and d.reservationid=e.id and a.txno='"+$M.{"txNo"}+"' and e.txno <> '"+$M.{"flow_refdocno"}+"' and (e.status='success' or e.status='new') order by room_status desc","")` 
  - กลุ่ม `1` — order-no `1` ; condition `$P.getProperty("code").equals($ITEM.{"room"}) && $DESTITEM.getProperty("roomstatusCode").equals("reserve")` ; condition-type `update` ; lookup `nolookup`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| roomstatusvalueCode | `$ITEM.{"room_status"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| projectsiteID | (ชื่อเดียวกัน) |  |  | reference=projectsiteprojectsite referenceName=projectsite |
| projectsiteCode | (ชื่อเดียวกัน) |  |  | reference=projectsiteprojectsite referenceName=projectsite |
| projectsiteName | (ชื่อเดียวกัน) |  |  | reference=projectsiteprojectsite referenceName=projectsite |
| water_meterID | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| water_meterCode | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| water_meterName | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| power_meterID | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| power_meterCode | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| power_meterName | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| other_meterID | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| other_meterCode | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| other_meterName | (ชื่อเดียวกัน) |  |  | reference=metermeter referenceName=meter |
| roomtypeID | (ชื่อเดียวกัน) |  |  | reference=roomtyperoomtype referenceName=roomtype |
| roomtypeCode | (ชื่อเดียวกัน) |  |  | reference=roomtyperoomtype referenceName=roomtype |
| roomtypeName | (ชื่อเดียวกัน) |  |  | reference=roomtyperoomtype referenceName=roomtype |
| floorID | (ชื่อเดียวกัน) |  |  | reference=floorfloor referenceName=floor |
| floorCode | (ชื่อเดียวกัน) |  |  | reference=floorfloor referenceName=floor |
| floorName | (ชื่อเดียวกัน) |  |  | reference=floorfloor referenceName=floor |

**ContractItem** — refMasterField=ROOMID


**AvailabilityItem** — refMasterField=ROOMID


**RoomStatusItem** — refMasterField=ROOMID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| roomstatusID | (ชื่อเดียวกัน) |  |  | reference=roomstatusroomstatus referenceName=roomstatus |
| roomstatusCode | (ชื่อเดียวกัน) |  |  | reference=roomstatusroomstatus referenceName=roomstatus |
| roomstatusName | (ชื่อเดียวกัน) |  |  | reference=roomstatusroomstatus referenceName=roomstatus |
| roomstatusvalueID | (ชื่อเดียวกัน) |  |  | reference=roomstatusvalueroomstatusvalue referenceName=roomstatusvalue |
| roomstatusvalueCode | (ชื่อเดียวกัน) |  |  | reference=roomstatusvalueroomstatusvalue referenceName=roomstatusvalue |
| roomstatusvalueName | (ชื่อเดียวกัน) |  |  | reference=roomstatusvalueroomstatusvalue referenceName=roomstatusvalue |
