# Powerofattorney — เอกสารมอบอำนาจนิติกรรม / เอกสารมอบอำนาจนิติกรรม

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PowerofattorneyFacade |
| โมดูล | CRM |
| ตารางหลัก | `powerofattorneypowerofattorney` (UAT ~5 แถว) |
| รุ่นย่อย (businessdocumentextend) | PA,Powerofattorney |
| ใช้ใน BP | GEN_SUN_001_PowerOfAttorney |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `powerofattorneypowerofattorney` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| room_number | String | varchar(64) | NO |  |  | ห้องชุดเลขที่ / room_number | labelTextL |  |  |
| floor | String | varchar(64) | NO |  |  | ชั้นที่ / floor | text |  |  |
| building_number | String | varchar(64) | NO |  |  | อาคารเลขที่ / building_number | text |  |  |
| building_registration_number | String | varchar(64) | NO |  |  | ทะเบียนอาคารชุดเลขที่ / building_registration_number | labelTextL |  |  |
| building_name | String | text | NO |  |  | ชื่ออาคารชุด / building_name | textarea |  |  |
| area | String | varchar(64) | NO |  |  | เนื้อที่ประมาณ / area | text |  |  |
| suite_title_deed | String | varchar(64) | NO |  |  | โฉนดที่ดินเลขที่ / suite_title_deed | text |  |  |
| suite_sub_district | String | varchar(64) | NO |  |  | ตำบล / suite_sub_district | text |  |  |
| suite_district | String | varchar(64) | NO |  |  | อำเภอ / suite_district | text |  |  |
| suite_province | String | varchar(64) | NO |  |  | จังหวัด / suite_province | text |  |  |
| suite_village_no | String | varchar(64) | NO |  |  | หมู่ / suite_village_no | text |  |  |
| cadastral_map | String | varchar(64) | NO |  |  | ระวาง / cadastral_map | labelTextL |  |  |
| land_number | String | varchar(64) | NO |  |  | เลขที่ดิน / land_number | text |  |  |
| dealing_file_number | String | varchar(64) | NO |  |  | หน้าสำรวจ / dealing_file_number | text |  |  |
| land_with_structure | String | varchar(64) | NO |  |  | พร้อมสิ่งปลูกสร้าง / land_with_structure | text |  |  |
| lws_title_deed | String | varchar(64) | NO |  |  | โฉนดที่ดินเลขที่ / lws_title_deed | text |  |  |
| lws_sub_district | String | varchar(64) | NO |  |  | ตำบล / lws_sub_district | text |  |  |
| lws_district | String | varchar(64) | NO |  |  | อำเภอ / lws_district | text |  |  |
| lws_province | String | varchar(64) | NO |  |  | จังหวัด / lws_province | text |  |  |
| lws_village_no | String | varchar(64) | NO |  |  | หมู่ / lws_village_no | labelTextL |  |  |
| titledeedtype | String | varchar(64) | NO |  |  | ประเภทเอกสารสิทธิ์ / titledeedtype | labelTextL |  | opt: titledeedtype |
| titledeedno | Integer | decimal(10,0) | NO | 0 |  | เลขที่เอกสารสิทธิ์ / titledeedno | textNumber |  |  |
| documentno | String | varchar(64) | NO |  |  | หมายเลข / documentno | text |  |  |
| subject | String | text | NO |  |  | เรื่อง/ทำนิติกรรมประเภท / subject | textarea |  |  |
| write_at | String | text | NO |  |  | เขียนที่ / write_at | textarea |  |  |
| write_date | Integer | decimal(10,0) | NO | 0 |  | วัน / write_date | textNumber |  |  |
| write_month | String | varchar(64) | NO |  |  | เดือน(สะกดตัวเต็ม) / write_month | text |  |  |
| buddhist_era | String | varchar(64) | NO |  |  | พุทธศักราช / buddhist_era | labelTextL |  |  |
| thai_borrower | String | text | NO |  |  | ข้าพเจ้า(คนไทย) / thai_borrower | labelTextL |  |  |
| thai_taxid | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชน / thai_taxid | text |  |  |
| thai_age | Double | decimal(21,5) | NO | 0.00000 |  | อายุ / thai_age | textNumber2p |  |  |
| thai_race | String | varchar(64) | NO |  |  | เชื้อชาติ / thai_race | text |  |  |
| thai_nationality | String | varchar(64) | NO |  |  | สัญชาติ / thai_nationality | text |  |  |
| thai_parent_name | String | text | NO |  |  | บิดา-มารดา ชื่อ / thai_parent_name | textarea |  |  |
| thai_house_number | String | varchar(64) | NO |  |  | บ้านเลขที่(ของผู้กู้คนไทย) / thai_house_number | text |  |  |
| thai_village_no | String | varchar(64) | NO |  |  | หมู่ / thai_village_no | text |  |  |
| thai_soi | String | varchar(64) | NO |  |  | ตรอก/ซอย / thai_soi | text |  |  |
| thai_road | String | varchar(64) | NO |  |  | ถนน / thai_road | text |  |  |
| thai_sub_district | String | varchar(64) | NO |  |  | ตำบล / thai_sub_district | text |  |  |
| thai_district | String | varchar(64) | NO |  |  | อำเภอ / thai_district | text |  |  |
| thai_province | String | varchar(64) | NO |  |  | จังหวัด / thai_province | text |  |  |
| thai_phone | String | varchar(64) | NO |  |  | โทรศัพท์ / thai_phone | labelTextL |  |  |
| partner_name | String | text | NO |  |  | ข้าพเจ้า(คู่สมรส) / partner_name | textarea |  |  |
| attorney_name | String | text | NO |  |  | ชื่อ-สกุล ผู้รับมอบอำนาจ / attorney_name | labelTextL |  |  |
| attorney_taxid | String | varchar(64) | NO |  |  | เลขที่บัตรประชาชน / attorney_taxid | text |  |  |
| attorney_age | Double | decimal(21,5) | NO | 0.00000 |  | อายุ / attorney_age | textNumber2p |  |  |
| attorney_race | String | varchar(64) | NO |  |  | เชื้อชาติ / attorney_race | text |  |  |
| attorney_nationality | String | varchar(64) | NO |  |  | สัญชาติ / attorney_nationality | text |  |  |
| attorney_parent_name | String | text | NO |  |  | บิดา-มารดา ชื่อ / attorney_parent_name | textarea |  |  |
| attorney_house_number | String | varchar(64) | NO |  |  | บ้านเลขที่ / attorney_house_number | text |  |  |
| attorney_village_no | String | varchar(64) | NO |  |  | หมู่ / attorney_village_no | text |  |  |
| attorney_soi | String | varchar(64) | NO |  |  | ตรอก/ซอย / attorney_soi | text |  |  |
| attorney_road | String | varchar(64) | NO |  |  | ถนน / attorney_road | text |  |  |
| attorney_sub_district | String | varchar(64) | NO |  |  | ตำบล / attorney_sub_district | text |  |  |
| attorney_district | String | varchar(64) | NO |  |  | อำเภอ / attorney_district | text |  |  |
| attorney_province | String | varchar(64) | NO |  |  | จังหวัด / attorney_province | text |  |  |
| attorney_phone | String | varchar(64) | NO |  |  | โทรศัพท์ / attorney_phone | text |  |  |
| debt_insurance | String | text | NO |  |  | ประกันหนี้ซึ่ง / debt_insurance | labelTextL |  |  |
| loan_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดวงเงินกู้ / loan_amount | textNumber2p |  |  |
| loan_amount_text | String | text | NO |  |  | ตัวอักษร(วงเงินกู้) / loan_amount_text | labelTextL |  |  |
| property_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาทรัพย์ / property_price | textNumber2p |  |  |
| property_price_text | String | text | NO |  |  | ตัวอักษร(ราคาทรัพย์) / property_price_text | textarea |  |  |
| mortgage_date | Date | date | NO |  |  | สัญญาจำนองฉบับลงวันที่ / mortgage_date | textDate |  |  |
| provide_charm_name | String | text | NO |  |  | ชื่อผู้ให้ที่ดินพร้อมสิ่งปลูกสร้าง / provide_charm_name | textarea |  |  |
| range_date | Date | date | NO |  |  | วันที่ / range_date | textDate |  |  |
| range_attorney | String | varchar(64) | NO |  |  | ขอมอบอำนาจให้ / range_attorney | text |  |  |
| range_idcard | String | varchar(64) | NO |  |  | ถือบัตรประชาชนเลขที่ / range_idcard | text |  |  |
| range_address | String | varchar(64) | NO |  |  | บ้านเลขที่ / range_address | text |  |  |
| range_soi | String | varchar(64) | NO |  |  | ตรอก/ซอย / range_soi | text |  |  |
| range_road | String | varchar(64) | NO |  |  | ถนน / range_road | text |  |  |
| range_sub_district | String | varchar(64) | NO |  |  | แขวง/ตำบล / range_sub_district | text |  |  |
| range_district | String | varchar(64) | NO |  |  | เขต/อำเภอ / range_district | text |  |  |
| range_province | String | varchar(64) | NO |  |  | จังหวัด / range_province | text |  |  |
| range_attestor1 | String | varchar(64) | NO |  |  | พยาน1 / range_attestor1 | text |  |  |
| range_attestor2 | String | varchar(64) | NO |  |  | พยาน2 / range_attestor2 | text |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / movementtypeCode | labelTextL |  |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / movementtypeName | labelTextL |  |  |
| create_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| create_byCode | String | varchar(64) | NO |  |  | รหัสผู้จัดทำ / create_byCode | labelTextL |  |  |
| create_byName | String | varchar(64) | NO |  |  | ชื่อผู้จัดทำ / create_byName | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE powerofattorneypowerofattorney_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Powerofattorney
  standard
    states
    task-list
  business-document name=Powerofattorney type=Powerofattorney version=1
    states
    validation enable=true end-date=unbound start-date=22/03/2021 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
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
  business-document name=PA type=PA version=1
    validation enable=true end-date=unbound start-date=22/03/2021 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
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
      init-attribute-member data-type=red.inf.powerofattorney.powerofattorney.PowerofattorneyModel
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression="PA-01"
        attribute data-to=create_byCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=create_byName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
    states
    hidden
      attribute-member data-type=red.inf.powerofattorney.powerofattorney.PowerofattorneyModel
        attribute hiddentype=hide name=subject
```

