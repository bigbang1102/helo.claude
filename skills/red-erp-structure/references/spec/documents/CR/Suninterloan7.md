# Suninterloan7 — suninterloan7 / ฝ่ายประสานงานธนาคารประสานงานการประเมิณทรัพย์

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | Suninterloan7Facade |
| โมดูล | CR |
| ตารางหลัก | `suninterloan7suninterloan7` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `suninterloan7suninterloan7` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| confirmBy | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| confirmTime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| isApprove | Boolean | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| approveBy | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| approveTime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cus_code_finance | String | (ไม่มีคอลัมน์) |  |  |  | รหัสลูกหนี้ | labelTextL |  |  |
| cus_code | String | (ไม่มีคอลัมน์) |  |  |  | รหัสลูกค้า | labelTextL | Y |  |
| cus_language | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อเป็นภาษา | radio |  | opt: cus_language |
| cus_name_title | String | (ไม่มีคอลัมน์) |  |  |  | คำนำหน้า | radio |  | opt: cus_name_title |
| cus_name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อนามสกุลลูกค้า | labelTextL | Y |  |
| cus_tel1_1 | String | (ไม่มีคอลัมน์) |  |  |  | รหัสเบอร์โทรประเทศ | text |  |  |
| cus_tel1_2 | String | (ไม่มีคอลัมน์) |  |  |  | รหัสเบอร์โทรเมือง | text |  |  |
| cus_tel1_3 | String | (ไม่มีคอลัมน์) |  |  |  | เบอร์โทร | text |  |  |
| cus_tel2_1 | String | (ไม่มีคอลัมน์) |  |  |  | รหัสเบอร์โทรประเทศ | text |  |  |
| cus_tel2_2 | String | (ไม่มีคอลัมน์) |  |  |  | รหัสเบอร์โทรเมือง | text |  |  |
| cus_tel2_3 | String | (ไม่มีคอลัมน์) |  |  |  | เบอร์โทร | text |  |  |
| cus_email | String | (ไม่มีคอลัมน์) |  |  |  | E_Mail | text |  |  |
| work_1 | Boolean | (ไม่มีคอลัมน์) |  |  |  | ได้รับแจ้งจากธนาคารชื่อบริษัทประเมิณ | boolean | Y |  |
| work_2 | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่ ได้รับแจ้งจากธนาคาร | textDate |  |  |
| work_3 | Boolean | (ไม่มีคอลัมน์) |  |  |  | ติดต่อบริษัทประเมิณแล้ว | boolean | Y |  |
| work_4 | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่ ติดต่อบริษัทประเมิณ | textDate |  |  |
| work_5 | Boolean | (ไม่มีคอลัมน์) |  |  |  | ส่งตั้งเบิกค่าประเมิณไปฝ่ายการเงินแล้ว | boolean | Y |  |
| work_6 | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่ ส่งตั้งเบิกค่าประเมิณไปฝ่ายการเงิน | textDate |  |  |
| internal_name_require | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ของาน | text |  |  |
| internal_detail | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด | text |  |  |
| internal_name_recive | String | (ไม่มีคอลัมน์) |  |  |  | ฝ่าย ผู้รับงาน | text |  |  |
| internal_remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหตุ | text |  |  |
| flowrefdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| flowrefdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flowrefdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิง | textDate |  |  |
| doctime | Time | (ไม่มีคอลัมน์) |  |  |  | เวลาเอกสาร | textTimeHMS |  |  |
| cus_name_sale_surID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cus_name_sale_surCode | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อผู้วิจัย | text |  |  |
| cus_name_sale_surName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cus_name_sale_conID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cus_name_sale_conCode | String | (ไม่มีคอลัมน์) |  |  |  | รหัสชื่อผู้ดำเนินการ / Code | labelTextL |  |  |
| cus_name_sale_conName | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อชื่อผู้ดำเนินการ / Name | labelTextL |  |  |

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Suninterloan7
  standard
    states
    task-list
  business-document name=Suninterloan7 type=Suninterloan7 version=1
    states
    validation enable=true end-date=unbound start-date=03/10/2013 suspend=false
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
      init-attribute-member businessdocument-from=Suninterloan6 data-type=red.inf.suninterloan7.suninterloan7.Suninterloan7Model documenttype-from=Suninterloan6 item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-to=remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=work_1 data-type=java.lang.Boolean isGroup=false process-expression=false
        attribute data-to=work_2 data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=work_3 data-type=java.lang.Boolean isGroup=false process-expression=false
        attribute data-to=work_4 data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=work_5 data-type=java.lang.Boolean isGroup=false process-expression=false
        attribute data-to=work_6 data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=internal_name_require data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=internal_remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=cus_name_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`CRM_LOAN_7_SET_CURRENUSER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

