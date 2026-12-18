# Postion — postion / postion

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PostionFacade |
| โมดูล | HR |
| ตารางหลัก | `postionpostion` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `postionpostion` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัสตำแหน่ง / code | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อตำแหน่ง / name | labelTextL | Y |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบาย / description | text |  |  |
| employee_level | String | (ไม่มีคอลัมน์) |  |  |  | พนักงานระดับ / employee_level | select |  | opt: employee_level |
| competency_ratio | Double | (ไม่มีคอลัมน์) |  |  |  | สัดส่วนคุณลักษณะส่วนบุคคล / competency_ratio | textNumber2p |  |  |
| kpi_ratio | Double | (ไม่มีคอลัมน์) |  |  |  | สัดส่วนผลการทำงาน / kpi_ratio | textNumber2p |  |  |
| attendace_ratio | Double | (ไม่มีคอลัมน์) |  |  |  | สัดส่วนสถิติการมาทำงาน / attendace_ratio | textNumber2p |  |  |
| comander_position1ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| comander_position1Code | String | (ไม่มีคอลัมน์) |  |  |  | ผู้บังคับบัญชาโดยตรง / comander_position1 | text |  |  |
| comander_position1Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| comander_position2ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| comander_position2Code | String | (ไม่มีคอลัมน์) |  |  |  | ผู้บังคับบัญชาระดับสูง / comander_position2 | text |  |  |
| comander_position2Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| departmentID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| departmentCode | String | (ไม่มีคอลัมน์) |  |  |  | หน่วยงานสังกัด / department | text |  |  |
| departmentName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### WelfareItem — `postionpostionwelfareitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบาย / description | text |  |  |
| welfare_condition | String | (ไม่มีคอลัมน์) |  |  |  | เงื่อนไขการเบิก / welfare_condition | labelText |  |  |
| max_per_year | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราสวัสดิการที่ได้รับไม่เกิน/ปี / max_per_year | eba_labelNumber2pR |  |  |
| max_per_month | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราสวัสดิการที่ได้รับไม่เกิน/เดือน / max_per_month | eba_labelNumber2pR |  |  |
| max_per_time | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราสวัสดิการที่ได้รับไม่เกิน/ครั้ง / max_per_time | eba_labelNumber2pR |  |  |
| time_per_year | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนครั้งที่สามารถเบิกได้ต่อปี / time_per_year | eba_labelNumber2pR |  |  |
| welfareID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| welfareCode | String | (ไม่มีคอลัมน์) |  |  |  | สวัสดิการที่ได้รับ / welfare | labelText |  |  |
| welfareName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CompetencyItem — `postionpostioncompetencyitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบาย / description | text |  |  |
| competencyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| competencyCode | String | (ไม่มีคอลัมน์) |  |  |  | คุณลักษณะ / competency | labelText |  |  |
| competencyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### KpilevelItem — `postionpostionkpilevelitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | คำอธิบาย / description | text |  |  |
| level_ratio | Double | (ไม่มีคอลัมน์) |  |  |  | สัดส่วนน้ำหนักประเมิน / level_ratio | eba_labelNumber2pR |  |  |
| kpilevelID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| kpilevelCode | String | (ไม่มีคอลัมน์) |  |  |  | ระดับขั้นการประเมิน / kpilevel | labelText |  |  |
| kpilevelName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### KpitopicItem — `postionpostionkpitopicitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| kpilevelID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| kpilevelCode | String | (ไม่มีคอลัมน์) |  |  |  | ระดับขั้นการประเมิน / kpilevel | labelText |  |  |
| kpilevelName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| kpitopicID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| kpitopicCode | String | (ไม่มีคอลัมน์) |  |  |  | หัวข้อการประเมิน / kpitopic | labelText |  |  |
| kpitopicName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### RolepositionItem — `postionpostionrolepositionitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| rolepositionname | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อตำแหน่งงาน / rolepositionname | labelText |  |  |

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Postion
  standard
    states
    task-list
  business-document name=Postion type=Postion version=1
    states
    validation enable=true end-date=unbound start-date=07/02/2014 suspend=false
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
```

