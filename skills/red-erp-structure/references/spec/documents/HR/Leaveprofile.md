# Leaveprofile — Leave profile / ข้อมูลสิทธิการลาของระดับพนักงาน

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | LeaveprofileFacade |
| โมดูล | HR |
| ตารางหลัก | `leaveprofileleaveprofile` (UAT ~3 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `leaveprofileleaveprofile` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(250) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / Leaveprofile | labelTextL | Y |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | labelTextL |  |  |
| vacation | Double | decimal(21,5) | NO | 0.00000 |  | ลาพักร้อน | textNumber2p |  |  |
| casual | Double | decimal(21,5) | NO | 0.00000 |  | ลากิจ | textNumber2p |  |  |
| sick | Double | decimal(21,5) | NO | 0.00000 |  | ลาป่วย | textNumber2p |  |  |
| sterilization | Double | decimal(21,5) | NO | 0.00000 |  | ลาทำหมัน | textNumber2p |  |  |
| maternit | Double | decimal(21,5) | NO | 0.00000 |  | ลาคลอด | textNumber2p |  |  |
| marriage | Double | decimal(21,5) | NO | 0.00000 |  | ลาแต่งงาน | textNumber2p |  |  |
| military | Double | decimal(21,5) | NO | 0.00000 |  | ลารับราชการทหาร | textNumber2p |  |  |
| ordinate | Double | decimal(21,5) | NO | 0.00000 |  | ลาอุปสมบท | textNumber2p |  |  |
| funeral | Double | decimal(21,5) | NO | 0.00000 |  | ลาเพิ่อจัดงานศพ | textNumber2p |  |  |
| train | Double | decimal(21,5) | NO | 0.00000 |  | ลาฝึกอบรม | textNumber2p |  |  |
| other1 | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ1 | textNumber2p |  |  |
| other2 | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ2 | textNumber2p |  |  |
| other3 | Double | decimal(21,5) | NO | 0.00000 |  | ลาอื่นๆ3 | textNumber2p |  |  |
| vacation_doc | String | varchar(64) | NO |  |  | ลาพักร้อน | select |  | opt: vacation_doc |
| casual_doc | String | varchar(64) | NO |  |  | ลากิจ | select |  | opt: casual_doc |
| sick_doc | String | varchar(64) | NO |  |  | ลาป่วย | select |  | opt: sick_doc |
| sterilization_doc | String | varchar(64) | NO |  |  | ลาทำหมัน | select |  | opt: sterilization_doc |
| maternit_doc | String | varchar(64) | NO |  |  | ลาคลอด | select |  | opt: maternit_doc |
| marriage_doc | String | varchar(64) | NO |  |  | ลาแต่งงาน | select |  | opt: marriage_doc |
| military_doc | String | varchar(64) | NO |  |  | ลารับราชการทหาร | select |  | opt: military_doc |
| ordinate_doc | String | varchar(64) | NO |  |  | ลาอุปสมบท | select |  | opt: ordinate_doc |
| funeral_doc | String | varchar(64) | NO |  |  | ลาเพิ่อจัดงานศพ | select |  | opt: funeral_doc |
| train_doc | String | varchar(64) | NO |  |  | ลาฝึกอบรม | select |  | opt: train_doc |
| other1_doc | String | varchar(64) | NO |  |  | ลาอื่นๆ1 | select |  | opt: other1_doc |
| other2_doc | String | varchar(64) | NO |  |  | ลาอื่นๆ2 | select |  | opt: other2_doc |
| other3_doc | String | varchar(64) | NO |  |  | ลาอื่นๆ3 | select |  | opt: other3_doc |
| vacation_notice | Integer | decimal(10,0) | NO | 0 |  | ลาพักร้อน | textNumber |  |  |
| casual_notice | Integer | decimal(10,0) | NO | 0 |  | ลากิจ | textNumber |  |  |
| sick_notice | Integer | decimal(10,0) | NO | 0 |  | ลาป่วย | textNumber |  |  |
| sterilization_notice | Integer | decimal(10,0) | NO | 0 |  | ลาทำหมัน | textNumber |  |  |
| maternit_notice | Integer | decimal(10,0) | NO | 0 |  | ลาคลอด | textNumber |  |  |
| marriage_notice | Integer | decimal(10,0) | NO | 0 |  | ลาแต่งงาน | textNumber |  |  |
| military_notice | Integer | decimal(10,0) | NO | 0 |  | ลารับราชการทหาร | textNumber |  |  |
| ordinate_notice | Integer | decimal(10,0) | NO | 0 |  | ลาอุปสมบท | textNumber |  |  |
| funeral_notice | Integer | decimal(10,0) | NO | 0 |  | ลาเพิ่อจัดงานศพ | textNumber |  |  |
| train_notice | Integer | decimal(10,0) | NO | 0 |  | ลาฝึกอบรม | textNumber |  |  |
| other1_notice | Integer | decimal(10,0) | NO | 0 |  | ลาอื่นๆ1 | textNumber |  |  |
| other2_notice | Integer | decimal(10,0) | NO | 0 |  | ลาอื่นๆ2 | textNumber |  |  |
| other3_notice | Integer | decimal(10,0) | NO | 0 |  | ลาอื่นๆ3 | textNumber |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล | text | Y |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `TXTYPE` varchar(250)

index: UNIQUE PRIMARY(id
) · UNIQUE leaveprofileleaveprofile_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Leaveprofile
  standard
    states
    task-list
  business-document name=Leaveprofile type=Leaveprofile version=1
    states
    validation enable=true end-date=unbound start-date=13/12/2013 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-attribute
      init-attribute-member data-type=red.inf.leaveprofile.leaveprofile.LeaveprofileModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_LEAVEPROFILE
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_LEAVEPROFILE`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

