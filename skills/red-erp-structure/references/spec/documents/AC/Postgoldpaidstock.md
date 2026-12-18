# Postgoldpaidstock — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | backend |
| controller (EJB facade) | PostgoldpaidstockFacade |
| โมดูล | AC |
| ตารางหลัก | `postgoldpaidstockpostgoldpaidstock` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `postgoldpaidstockpostgoldpaidstock` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| processtime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| lockstatus | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txtype | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txno | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| txdate | Date | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| member | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartner | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| material | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| detailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dr | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cr | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dr2 | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cr2 | Double | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, None2Begin, None2Begin, None2Begin, MonthEnd, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, post_None2Begin, repost_None2Begin, unpost_None2Begin, monthEnd

