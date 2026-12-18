# Suninterloan1 — suninterloan1 / ยืนยันลูกค้าตกลงยื่นกู้จริง

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | Suninterloan1Facade |
| โมดูล | CRM |
| ตารางหลัก | `suninterloan1suninterloan1` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `suninterloan1suninterloan1` (UAT ~ไม่มีตาราง แถว)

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
| cus_code | String | (ไม่มีคอลัมน์) |  |  |  | รหัสลูกค้า | labelTextL |  |  |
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
| work_1 | String | (ไม่มีคอลัมน์) |  |  |  | วงเงินที่ต้องการขอกู้ | text | Y |  |
| work_2 | String | (ไม่มีคอลัมน์) |  |  |  | ผล Pre Loan ที่ได้รับ | text |  |  |
| work_3 | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่อนุมัติ | textDate |  |  |
| work_4 | String | (ไม่มีคอลัมน์) |  |  |  | แบบฟอร์มขอใช้บริการยื่นกู้จริง | upload | Y |  |
| downloadwork_4 | String | (ไม่มีคอลัมน์) |  |  |  | downloadแบบฟอร์มขอใช้บริการยื่นกู้จริง / download | downloadfromupload | Y | opt: downloadwork_4 |
| work_5 | String | (ไม่มีคอลัมน์) |  |  |  | ใบคำขอสินเชื่อสำหรับผู้ขอกู้ (สำเนา) | upload | Y |  |
| downloadwork_5 | String | (ไม่มีคอลัมน์) |  |  |  | downloadใบคำขอสินเชื่อสำหรับผู้ขอกู้ (สำเนา) / download | downloadfromupload | Y | opt: downloadwork_5 |
| work_6 | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทการกู้ | select |  | opt: work_6 |
| work_7 | Boolean | (ไม่มีคอลัมน์) |  |  |  | สำเนาสัญญาจะซื้อจะขาย / วางมัดจำ | boolean | Y |  |
| work_8 | Boolean | (ไม่มีคอลัมน์) |  |  |  | สำเนาโฉนดที่ดิน ที่มีสิ่งปลูกสร้าง | boolean | Y |  |
| work_9 | Boolean | (ไม่มีคอลัมน์) |  |  |  | สำเนาสัญญาซื้อขายที่ดิน (ทด.13) | boolean |  |  |
| work_10 | Boolean | (ไม่มีคอลัมน์) |  |  |  | สำเนาโฉนดที่ดิน | boolean |  |  |
| work_11 | Boolean | (ไม่มีคอลัมน์) |  |  |  | แบบบ้าน / แบบอาคาร | boolean | Y |  |
| work_12 | Boolean | (ไม่มีคอลัมน์) |  |  |  | ใบอนุญาติปลูกสร้าง | boolean | Y |  |
| work_13 | Boolean | (ไม่มีคอลัมน์) |  |  |  | สำเนาสัญญากู้เงิน และ สำเนาสัญญาจำนองกับสถาบันการเงินเดิม | boolean | Y |  |
| work_14 | Boolean | (ไม่มีคอลัมน์) |  |  |  | ใบเสร็จการผ่อนชำระ หรือบัญชีหมุนเวียน จากสถาบันการเงินเดิม | boolean |  |  |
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

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
var s_arrHidField = new Array();
					_set_Show_Field('work_7');
					_set_Hidden_Field('work_8');
					_set_Hidden_Field('work_9');
					_set_Hidden_Field('work_10');
					_set_Hidden_Field('work_11');
					_set_Hidden_Field('work_12');
					_set_Hidden_Field('work_13');
					_set_Hidden_Field('work_14');
					s_arrHidField[0] = "work_8";
					s_arrHidField[1] = "work_9";
					s_arrHidField[2] = "work_10";
					s_arrHidField[3] = "work_11";
					s_arrHidField[4] = "work_12";
					s_arrHidField[5] = "work_13";
					s_arrHidField[6] = "work_14";
					
					

	
					function Suninter1Visibility(objthis){	
						
					    if(objthis.value == "A" || objthis.value == "B" || objthis.value == "C" || objthis.value == "F"  || objthis.value == "H"   || objthis.value == "I"   || objthis.value == "J" ){			
_set_Show_Field('work_7');	
						_set_Hidden_Field('work_8');
						_set_Hidden_Field('work_9');
						_set_Hidden_Field('work_10');
						_set_Hidden_Field('work_11');
						_set_Hidden_Field('work_12');
						_set_Hidden_Field('work_13');
						_set_Hidden_Field('work_14');
	
						s_arrHidField = new Array();
						s_arrHidField[0] = "work_8";
						s_arrHidField[1] = "work_9";
						s_arrHidField[2] = "work_10";
						s_arrHidField[3] = "work_11";
						s_arrHidField[4] = "work_12";
						s_arrHidField[5] = "work_13";
						s_arrHidField[6] = "work_14";
	
					    }else if(objthis.value == "D" || objthis.value == "G"){					
_set_Hidden_Field('work_7');
						_set_Hidden_Field('work_8');
						_set_Show_Field('work_9');
						_set_Show_Field('work_10');
						_set_Show_Field('work_11');
						_set_Show_Field('work_12');
						_set_Hidden_Field('work_13');
						_set_Hidden_Field('work_14');
						s_arrHidField = new Array();
						s_arrHidField[0] = "work_7";
						s_arrHidField[1] = "work_8";
						s_arrHidField[2] = "work_13";
						s_arrHidField[3] = "work_14";
					    }else if(objthis.value == "E"){
	 					_set_Hidden_Field('work_7');
						_set_Show_Field('work_8');
						_set_Hidden_Field('work_9');
						_set_Hidden_Field('work_10');
						_set_Hidden_Field('work_11');
						_set_Hidden_Field('work_12');
						_set_Show_Field('work_13');
						_set_Show_Field('work_14');
						s_arrHidField = new Array();
						s_arrHidField[0] = "work_7";
						s_arrHidField[1] = "work_9";
						s_arrHidField[2] = "work_10";
						s_arrHidField[3] = "work_11";
						s_arrHidField[4] = "work_12";
					     }
	                            }
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Suninterloan1
  standard
    states
    task-list
  business-document name=Suninterloan1 type=Suninterloan1 version=1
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
      init-attribute-member businessdocument-from=Centercontactinter5 data-type=red.inf.suninterloan1.suninterloan1.Suninterloan1Model documenttype-from=Centercontactinter5 item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=refDocDate data-type=java.sql.Date isGroup=false
        attribute data-to=remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=work_1 data-type=java.lang.String default-value=  isGroup=false
        attribute data-to=internal_name_require data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=internal_remark data-type=java.lang.String default-value=  isGroup=false
        attribute data-from=txNo data-to=flowrefdocno data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flowrefdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flowrefdocdate data-type=java.sql.Date isGroup=false
        attribute data-to=cus_name_sale_conCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=cus_name_sale_conName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        init-attribute-display
          attribute caption=รหัสลูกค้า fieldname=cus_code
          attribute caption=ชื่อลูกค้า fieldname=cus_name
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`CRM_LOAN_1_SET_CURRENUSER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

