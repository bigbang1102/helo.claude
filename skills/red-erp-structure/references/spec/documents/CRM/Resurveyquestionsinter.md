# Resurveyquestionsinter — resurveyquestionsinter / เปลี่ยนสถานะลูกค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | ResurveyquestionsinterFacade |
| โมดูล | CRM |
| ตารางหลัก | `resurveyquestionsinterresurveyquestionsinter` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `resurveyquestionsinterresurveyquestionsinter` (UAT ~0 แถว)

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
| cus_county | String | varchar(64) | NO |  |  | ประเทศ | select |  | opt: cus_county |
| cus_code | String | varchar(64) | YES |  |  | รหัสลูกค้า | labelTextL | Y |  |
| cus_language | String | varchar(64) | NO |  |  | ชื่อเป็นภาษา | radio |  | opt: cus_language |
| cus_name_title | String | varchar(64) | NO |  |  | คำนำหน้า | radio |  | opt: cus_name_title |
| cus_name | String | varchar(64) | YES |  |  | ชื่อนามสกุลลูกค้า | labelTextL | Y |  |
| cus_special | String | varchar(64) | NO |  |  | ลูกค้าที่ผ่าน Preloan แล้ว | radio |  | opt: cus_special |
| cus_tel1_1 | String | varchar(64) | NO |  |  | รหัสเบอร์โทรประเทศ | text |  |  |
| cus_tel1_2 | String | varchar(64) | NO |  |  | รหัสเบอร์โทรเมือง | text |  |  |
| cus_tel1_3 | String | varchar(64) | NO |  |  | เบอร์โทรหลัก (มือถือ) | text |  |  |
| cus_tel2_1 | String | varchar(64) | NO |  |  | รหัสเบอร์โทรประเทศ | text |  |  |
| cus_tel2_2 | String | varchar(64) | NO |  |  | รหัสเบอร์โทรเมือง | text |  |  |
| cus_tel2_3 | String | varchar(64) | NO |  |  | เบอร์โทรสำรอง (บ้าน) | text |  |  |
| cus_email | String | varchar(64) | NO |  |  | E_Mail | text |  |  |
| cus_fax | String | varchar(64) | NO |  |  | FAX | text |  |  |
| cus_age | String | varchar(64) | NO |  |  | อายุ | radio |  | opt: cus_age |
| cus_sex | String | varchar(64) | NO |  |  | เพศ | radio |  | opt: cus_sex |
| cus_status | String | varchar(64) | NO |  |  | สถานะ | radio |  | opt: cus_status |
| cus_mate | String | varchar(64) | NO |  |  | สมรสกับ | radio |  | opt: cus_mate |
| cus_marriage | String | varchar(64) | NO |  |  | การจดทะเบียนสมรส | select |  | opt: cus_marriage |
| cus_address | String | varchar(64) | NO |  |  | ที่อยู่ที่ใช้ในการจัดส่งเอกสาร | text |  |  |
| cus_addressstreet | String | varchar(64) | NO |  |  | Street | text |  |  |
| cus_addresscity | String | varchar(64) | NO |  |  | City | text |  |  |
| cus_addressstate | String | varchar(64) | NO |  |  | State | text |  |  |
| cus_addresscountry | String | varchar(64) | NO |  |  | Country | text |  |  |
| cus_addresszipcode | String | varchar(64) | NO |  |  | Zip Code | text |  |  |
| mcutcomfortbletelcallback | String | varchar(64) | NO |  |  | เวลาสะดวกที่ลูกค้าให้ติดต่อกลับ | text |  |  |
| mcutquotableinthai | String | varchar(64) | NO |  |  | บุคคลที่สามารถติดต่อได้ในไทย | text |  |  |
| mcutrelate | String | varchar(64) | NO |  |  | เกี่ยวข้องเป็น | text |  |  |
| mcutrelatetel | String | varchar(64) | NO |  |  | เบอร์โทร | text |  |  |
| contact_time | Time | time | NO |  |  | เวลาติดต่อ | textTimeHMS |  |  |
| surveyq1 | String | varchar(64) | NO |  |  | <b>ขออนุญาตสัมภาษณ์ สอบถามความคิดเห็นลูกค้าสัก 5 นาที เพื่อเป็นประโยชน์ต่อการพัฒนาโครงการฯ และเพื่อสามารถให้คำแนะนำแก่พี่ได้อย่างเหมาะสม</b><br>1 ). ไปทำงาน หรือย้ายภูมิลำเนาตามครอบครัวไป | radio |  | opt: surveyq1 |
| surveyq2 | String | varchar(64) | NO |  |  | อาศัยนานหรือยัง (ปี) | radio |  | opt: surveyq2 |
| surveyq3 | String | varchar(64) | NO |  |  | คิดอย่างไรกับการกู้สินเชื่อคนไทยที่อยู่เมืองนอก ขอสินเชื่อได้ไหม | radio |  | opt: surveyq3 |
| surveyq4 | String | varchar(64) | NO |  |  | จะกู้ได้กี่เปอร์เซ็นต์ (%) | radio |  | opt: surveyq4 |
| surveyq5 | String | varchar(64) | NO |  |  | เคยมีประสบการณ์หรือเข้าใจเกี่ยวกับการกู้สินเชื่อ | radio |  | opt: surveyq5 |
| surveyq6 | String | varchar(64) | NO |  |  | เคยมีประสบการณ์อย่างไร | text |  |  |
| surveyq7 | String | varchar(64) | NO |  |  | ความตั้งใจ อยากจะกู้ไปทำอะไร | radio |  | opt: surveyq7 |
| surveyq8 | String | varchar(64) | NO |  |  | มีทรัพย์ที่สนใจแล้วหรือไม่ | radio |  | opt: surveyq8 |
| surveyq9 | String | varchar(64) | NO |  |  | มีแบบแล้วหรือไม่ | radio |  | opt: surveyq9 |
| surveyq10 | String | varchar(64) | NO |  |  | ข้อมูลทรัพย์ที่สนใจ | text |  |  |
| surveyq11 | String | varchar(64) | NO |  |  | โครงการทรัพย์ | text |  |  |
| surveyq12 | String | varchar(64) | NO |  |  | จังหวัด | text |  |  |
| surveyq13 | String | varchar(64) | NO |  |  | สถานะทรัพย์ | radio |  | opt: surveyq13 |
| surveyq14 | String | varchar(64) | NO |  |  | ทรัพย์สร้างเสร็จภายใน (เดือน) | select |  | opt: surveyq14 |
| surveyq14_2 | String | varchar(64) | NO |  |  | ทรัพย์สร้างเสร็จภายใน (ปี) | select |  | opt: surveyq14_2 |
| surveyq15 | String | varchar(64) | NO |  |  | วงเงินที่อยากขอกู้ (ล้านบาท) | text |  |  |
| surveyq16 | String | varchar(64) | NO |  |  | อยากกู้ตอนนี้เลยหรือไม่ หรือภายในช่วงกี่เดือน | radio |  | opt: surveyq16 |
| surveyq17 | String | varchar(64) | NO |  |  | รายได้ต่อเดือน (บาท) | radio |  | opt: surveyq17 |
| surveyq18 | String | varchar(64) | NO |  |  | รายได้ต่อเดือน คู่สมรส (บาท) | radio |  | opt: surveyq18 |
| surveyq19 | String | varchar(64) | NO |  |  | อาชีพ | text |  |  |
| surveyq20 | String | varchar(64) | NO |  |  | อาชีพ คู่สมรส | text |  |  |
| surveyq21 | String | varchar(64) | NO |  |  | ทำงานมาแล้วกี่ปี | radio |  | opt: surveyq21 |
| surveyq22 | String | varchar(64) | NO |  |  | ทำงานมาแล้วกี่ปี คู่สมรส | radio |  | opt: surveyq22 |
| surveyq23 | String | varchar(64) | NO |  |  | ค่าใช้จ่ายส่วนตัว (บาท) | radio |  | opt: surveyq23 |
| surveyq24 | String | varchar(64) | NO |  |  | ค่าใช้จ่ายทั้งครอบครัว (บาท) | radio |  | opt: surveyq24 |
| surveyq25 | String | varchar(64) | NO |  |  | รายได้รับเป็น | radio |  | opt: surveyq25 |
| surveyq26 | String | varchar(64) | NO |  |  | มี Pay Slip | radio |  | opt: surveyq26 |
| surveyq27 | String | varchar(64) | NO |  |  | มีหนังสือรับรองการทำงานหรือเงินเดือนหรือไม่ | radio |  | opt: surveyq27 |
| surveyq28 | String | varchar(64) | NO |  |  | มีการเสียภาษีหรือไม่ | radio |  | opt: surveyq28 |
| surveyq29 | String | varchar(64) | NO |  |  | เคยจองหรือซื้อบ้านที่เมืองไทยหรือไม่ | radio |  | opt: surveyq29 |
| surveyq30 | String | varchar(64) | NO |  |  | อย่างไร | text |  |  |
| surveyq31 | String | varchar(64) | NO |  |  | เคยได้ยินข่าวเกี่ยวกับการซื้อบ้านในประเทศไทยหรือไม่ | radio |  | opt: surveyq31 |
| surveyq32 | String | varchar(64) | NO |  |  | อย่างไร | text |  |  |
| surveyq33 | String | varchar(64) | NO |  |  | สนใจบริการที่ปรึกษาด้านสินเชื่อและนิติกรรมเบื้องต้น | radio |  | opt: surveyq33 |
| surveyq34 | String | varchar(64) | NO |  |  | เคยติด Black List หรือไม่ | radio |  | opt: surveyq34 |
| doccontactsuccesscall | String | varchar(64) | NO |  |  | Success Call | select |  | opt: doccontactsuccesscall |
| doctypecontact | String | varchar(64) | NO |  |  | ประเภทการติดต่อ | select |  | opt: doctypecontact |
| doccontactdetail96 | String | varchar(64) | NO |  |  | รายละเอียดการติดต่อ | text |  |  |
| docnextstep | String | varchar(64) | NO |  |  | Next Step | text |  |  |
| docfirstdate | Date | date | NO |  |  | วันที่ติดต่อครั้งแรก | textDate |  |  |
| docpreparationdate | Date | date | NO |  |  | Preparation Date | textDate |  |  |
| docpreparationtime | Time | time | NO |  |  | Preparation Time | textTimeHMS |  |  |
| doctimebegin | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาเริ่มต้น key Data | textDateTimeHMS |  |  |
| doctimefinish | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาสิ้นสุด key Data | textDateTimeHMS |  |  |
| docactualdatcall | Date | date | NO |  |  | Actual Date Call | textDate |  |  |
| doccontactactualtimecall | Time | time | NO |  |  | Actual Time Call | textTimeHMS |  |  |
| surveyrefdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| surveyrefdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| surveyrefdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง | textDate |  |  |
| flowrefdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| flowrefdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flowrefdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิง | textDate |  |  |
| cus_sourcesID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_sourcesCode | String | varchar(64) | NO |  |  | แหล่งที่มาของลูกค้า | text |  |  |
| cus_sourcesName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_name_saleID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_name_saleCode | String | varchar(64) | NO |  |  | ชื่อผู้วิจัย | text |  |  |
| cus_name_saleName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_name_csID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_name_csCode | String | varchar(64) | NO |  |  | ชื่อ CS ผู้รับผิดชอบ | text |  |  |
| cus_name_csName | String | varchar(64) | NO |  |  |  |  |  |  |
| dockeynextstepID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| dockeynextstepCode | String | varchar(64) | NO |  |  | Key Next Step | text |  |  |
| dockeynextstepName | String | varchar(64) | NO |  |  |  |  |  |  |
| doccontacttypecallID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| doccontacttypecallCode | String | varchar(64) | NO |  |  | Type Call | text |  |  |
| doccontacttypecallName | String | varchar(64) | NO |  |  |  |  |  |  |
| cus_name_prospectID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_name_prospectCode | String | varchar(64) | NO |  |  | ชื่อนามสกุลลูกค้า Prospect | text |  |  |
| cus_name_prospectName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE resurveyquestionsinterresurveyquestionsinter_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Resurveyquestionsinter
  standard
    states
    task-list
  business-document name=Resurveyquestionsinter type=Resurveyquestionsinter version=1
    states
    validation enable=true end-date=unbound start-date=04/12/2013 suspend=false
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
      init-attribute-member businessdocument-from=Resurveyquestionsinter data-type=red.inf.resurveyquestionsinter.resurveyquestionsinter.ResurveyquestionsinterModel documenttype-from=Resurveyquestionsinter item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=docpreparationdate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=docpreparationtime data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-to=doctimebegin data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=doctimefinish data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=docactualdatcall data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=doccontactactualtimecall data-type=java.sql.Time isGroup=false process-expression=CURRENTTIME()
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=cus_name_saleCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_saleName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=cus_name_csCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_csName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
    init-attribute
      init-attribute-member businessdocument-from=Surveyquestionsinter data-type=red.inf.resurveyquestionsinter.resurveyquestionsinter.ResurveyquestionsinterModel documenttype-from=Surveyquestionsinter item-from=Master
        attribute data-to=txDate data-type=java.sql.Date isGroup=false process-expression=CURRENTDATE()
        attribute data-to=confirmTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-to=approveTime data-type=java.sql.Timestamp isGroup=false process-expression=CURRENTTIMES()
        attribute data-from=docfirstdate data-to=docfirstdate data-type=java.sql.Date isGroup=false
        attribute data-from=txNo data-to=surveyrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=surveyrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=surveyrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=cus_name_saleCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_saleName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=cus_name_csCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_csName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
```

