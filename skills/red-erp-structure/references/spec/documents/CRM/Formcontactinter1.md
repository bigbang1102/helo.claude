# Formcontactinter1 — formcontactinter1 / รับชำระค่าบริการ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | Formcontactinter1Facade |
| โมดูล | CRM |
| ตารางหลัก | `formcontactinter1formcontactinter1` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `formcontactinter1formcontactinter1` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| cus_code | String | varchar(64) | YES |  |  | รหัสลูกค้า | labelTextL | Y |  |
| cus_language | String | varchar(64) | NO |  |  | ชื่อเป็นภาษา | radio |  | opt: cus_language |
| cus_name_title | String | varchar(64) | NO |  |  | คำนำหน้า | radio |  | opt: cus_name_title |
| cus_name | String | varchar(64) | YES |  |  | ชื่อนามสกุลลูกค้า | labelTextL | Y |  |
| cus_tel1_1 | String | varchar(64) | NO |  |  | รหัสเบอร์โทรประเทศ | text |  |  |
| cus_tel1_2 | String | varchar(64) | NO |  |  | รหัสเบอร์โทรเมือง | text |  |  |
| cus_tel1_3 | String | varchar(64) | NO |  |  | เบอร์โทร | text |  |  |
| cus_tel2_1 | String | varchar(64) | NO |  |  | รหัสเบอร์โทรประเทศ | text |  |  |
| cus_tel2_2 | String | varchar(64) | NO |  |  | รหัสเบอร์โทรเมือง | text |  |  |
| cus_tel2_3 | String | varchar(64) | NO |  |  | เบอร์โทร | text |  |  |
| cus_email | String | varchar(64) | NO |  |  | E_Mail | text |  |  |
| work_1 | String | varchar(64) | NO |  |  | Slip นำฝากค่าบริการ | upload |  |  |
| downloadwork_1 | String | varchar(64) | NO |  |  | downloadSlip นำฝากค่าบริการ / download | downloadfromupload |  | opt: downloadwork_1 |
| work_2 | String | varchar(64) | NO |  |  | ใบขอใช้บริการ | upload |  |  |
| downloadwork_2 | String | varchar(64) | NO |  |  | downloadใบขอใช้บริการ / download | downloadfromupload |  | opt: downloadwork_2 |
| internal_name_require | String | varchar(64) | NO |  |  | ผู้ของาน | text |  |  |
| internal_detail | String | varchar(64) | NO |  |  | รายละเอียด | text |  |  |
| internal_name_recive | String | varchar(64) | NO |  |  | ฝ่าย ผู้รับงาน | text |  |  |
| internal_remark | String | varchar(64) | NO |  |  | หมายเหตุ | text |  |  |
| flowrefdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| flowrefdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flowrefdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง | textDate |  |  |
| doctime | Time | time | NO |  |  | เวลาเอกสาร | textTimeHMS |  |  |
| cus_name_sale_surID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_name_sale_surCode | String | varchar(64) | NO |  |  | ชื่อผู้วิจัย | text |  |  |
| cus_name_sale_surName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_name_sale_conID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_name_sale_conCode | String | varchar(64) | NO |  |  | รหัสชื่อ Customer Service / Code | labelTextL |  |  |
| cus_name_sale_conName | String | varchar(64) | NO |  |  | ชื่อชื่อ Customer Service / Name | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE formcontactinter1formcontactinter1_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Formcontactinter1
  standard
    states
    task-list
  business-document name=Formcontactinter1 type=Formcontactinter1 version=1
    states
    validation enable=true end-date=unbound start-date=16/08/2013 suspend=false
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
      init-attribute-member businessdocument-from=Surveyquestionsinter data-type=red.inf.formcontactinter1.formcontactinter1.Formcontactinter1Model documenttype-from=Surveyquestionsinter item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=cus_code data-to=cus_code data-type=java.lang.String isGroup=false
        attribute data-from=cus_language data-to=cus_language data-type=java.lang.String isGroup=false
        attribute data-from=cus_name_title data-to=cus_name_title data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=cus_name data-type=java.lang.String isGroup=false
        attribute data-from=cus_tel1_1 data-to=cus_tel1_1 data-type=java.lang.String isGroup=false
        attribute data-from=cus_tel1_2 data-to=cus_tel1_2 data-type=java.lang.String isGroup=false
        attribute data-from=cus_tel1_3 data-to=cus_tel1_3 data-type=java.lang.String isGroup=false
        attribute data-from=cus_tel2_1 data-to=cus_tel2_1 data-type=java.lang.String isGroup=false
        attribute data-from=cus_tel2_2 data-to=cus_tel2_2 data-type=java.lang.String isGroup=false
        attribute data-from=cus_tel2_3 data-to=cus_tel2_3 data-type=java.lang.String isGroup=false
        attribute data-from=cus_email data-to=cus_email data-type=java.lang.String isGroup=false
        attribute data-to=internal_name_require data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=doctime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-from=cus_name_saleID data-to=cus_name_sale_surID data-type=java.lang.Integer isGroup=false
        attribute data-from=cus_name_saleCode data-to=cus_name_sale_surCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name_saleName data-to=cus_name_sale_surName data-type=java.lang.String isGroup=false
        attribute data-to=cus_name_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`FORM_INTER_1_SET_CURRENUSER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

