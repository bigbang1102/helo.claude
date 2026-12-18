# Outlet — CR-จุดขาย (Outlet) / จุดขาย

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | OutletFacade |
| โมดูล | CR |
| ตารางหลัก | `outletoutlet` (UAT ~9 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `outletoutlet` (UAT ~9 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(35) | YES |  | UNI | รหัส Outlet / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ Outlet / name | labelTextL | Y |  |
| initials | String | varchar(64) | NO |  |  | ชื่อย่อ (ไม่ควรเกิน 8 อักษร) / initials | text |  |  |
| usagestatus | String | varchar(64) | NO |  | MUL | สถานะการใช้งาน / usagestatus | select | Y | opt: usagestatus |
| report_name | String | varchar(64) | NO |  |  | ชื่อในรายงาน / report_name | labelTextL |  |  |
| valid_from | Date | date | NO |  |  | เริ่มใช้ตั้งแต่ / valid_from | textDate |  |  |
| have_valid_to | String | varchar(64) | NO |  |  | ระบุวันที่สิ้นสุดใช้งาน / have_valid_to | select |  | opt: have_valid_to |
| valid_to | Date | date | NO |  |  | ใช้ถึงวันที่ / valid_to | textDate |  |  |
| ext_str1 | String | varchar(64) | NO |  |  | TYPE / ext_str1 | text |  |  |
| ext_str2 | String | varchar(64) | NO |  |  | TYPEO / ext_str2 | text |  |  |
| ext_str3 | String | varchar(64) | NO |  |  | GROUP / ext_str3 | text |  |  |
| ext_str4 | String | varchar(64) | NO |  |  | GAN / ext_str4 | text |  |  |
| ext_str5 | String | varchar(64) | NO |  |  | STK_POS1 / ext_str5 | text |  |  |
| ext_str6 | String | varchar(64) | NO |  |  | PROV2 / ext_str6 | text |  |  |
| ext_str7 | String | varchar(64) | NO |  |  | SUPID0 / ext_str7 | text |  |  |
| ext_str8 | String | varchar(64) | NO |  |  | SUPID / ext_str8 | text |  |  |
| ext_str9 | String | varchar(64) | NO |  |  | SUPNAME / ext_str9 | text |  |  |
| ext_str10 | String | varchar(64) | NO |  |  | ROUTE / ext_str10 | text |  |  |
| ext_str11 | String | varchar(64) | NO |  |  | DROP / ext_str11 | text |  |  |
| ext_str12 | String | varchar(64) | NO |  |  | DROPSEQ / ext_str12 | text |  |  |
| ext_str13 | String | varchar(64) | NO |  |  | MEMTYPE / ext_str13 | text |  |  |
| ext_str14 | String | varchar(64) | NO |  |  | BANKID / ext_str14 | text |  |  |
| ext_str15 | String | varchar(64) | NO |  |  | COUNTRY / ext_str15 | text |  |  |
| ext_str16 | String | varchar(64) | NO |  |  | STK_CR / ext_str16 | text |  |  |
| ext_str17 | String | varchar(64) | NO |  |  | CTTYPE / ext_str17 | text |  |  |
| ext_str18 | String | varchar(64) | NO |  |  | CTCODE / ext_str18 | text |  |  |
| ext_str19 | String | varchar(64) | NO |  |  | CTPOS / ext_str19 | text |  |  |
| ext_str20 | String | varchar(64) | NO |  |  | GANX / ext_str20 | text |  |  |
| ext_str21 | String | varchar(64) | NO |  |  | MACNOX / ext_str21 | text |  |  |
| ext_str22 | String | varchar(64) | NO |  |  | CASH_BOOK / ext_str22 | text |  |  |
| ext_str23 | String | varchar(64) | NO |  |  | CREDIT_BOOK / ext_str23 | text |  |  |
| ext_str24 | String | varchar(64) | NO |  |  | PROV / ext_str24 | text |  |  |
| ext_str25 | String | varchar(64) | NO |  |  | PROVY / ext_str25 | text |  |  |
| ext_str26 | String | varchar(64) | NO |  |  | REGION / ext_str26 | text |  |  |
| ext_str27 | String | varchar(64) | NO |  |  | CENTER2NX / ext_str27 | text |  |  |
| ext_str28 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 28 (ตัวอักษร) / ext_str28 | text |  |  |
| ext_str29 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 29 (ตัวอักษร) / ext_str29 | text |  |  |
| ext_str30 | String | varchar(64) | NO |  |  | ข้อมูลเพิ่มเติม 30 (ตัวอักษร) / ext_str30 | text |  |  |
| ext_int1 | Integer | decimal(10,0) | NO | 0 |  | TG / ext_int1 | textNumber |  |  |
| ext_int2 | Integer | decimal(10,0) | NO | 0 |  | CTSEQ / ext_int2 | textNumber |  |  |
| ext_int3 | Integer | decimal(10,0) | NO | 0 |  | ข้อมูลเพิ่มเติม 3 (จำนวนเต็ม) / ext_int3 | textNumber |  |  |
| ext_int4 | Integer | decimal(10,0) | NO | 0 |  | ข้อมูลเพิ่มเติม 4 (จำนวนเต็ม) / ext_int4 | textNumber |  |  |
| ext_int5 | Integer | decimal(10,0) | NO | 0 |  | ข้อมูลเพิ่มเติม 5 (จำนวนเต็ม) / ext_int5 | textNumber |  |  |
| ext_double1 | Double | decimal(21,5) | NO | 0.00000 |  | ข้อมูลเพิ่มเติม 1 (ทศนิยม) / ext_double1 | textNumber2p |  |  |
| ext_double2 | Double | decimal(21,5) | NO | 0.00000 |  | ข้อมูลเพิ่มเติม 2 (ทศนิยม) / ext_double2 | textNumber2p |  |  |
| ext_double3 | Double | decimal(21,5) | NO | 0.00000 |  | ข้อมูลเพิ่มเติม 3 (ทศนิยม) / ext_double3 | textNumber2p |  |  |
| ext_double4 | Double | decimal(21,5) | NO | 0.00000 |  | ข้อมูลเพิ่มเติม 4 (ทศนิยม) / ext_double4 | textNumber2p |  |  |
| ext_double5 | Double | decimal(21,5) | NO | 0.00000 |  | ข้อมูลเพิ่มเติม 5 (ทศนิยม) / ext_double5 | textNumber2p |  |  |
| ext_date1 | Date | date | NO |  |  | CLOSDATE / ext_date1 | textDate |  |  |
| ext_date2 | Date | date | NO |  |  | OPENDATE / ext_date2 | textDate |  |  |
| ext_date3 | Date | date | NO |  |  | ข้อมูลเพิ่มเติม 3 (วันที่) / ext_date3 | textDate |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| saleorganizationID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| saleorganizationCode | String | varchar(64) | NO |  |  | รหัสหน่วยขาย / saleorganizationCode | labelTextL | Y |  |
| saleorganizationName | String | varchar(64) | NO |  |  | ชื่อหน่วยขาย / saleorganizationName | labelTextL | Y |  |
| branchID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| branchCode | String | varchar(50) | NO |  | MUL | รหัสสาขา / branchCode | labelTextL | Y |  |
| branchName | String | varchar(64) | NO |  |  | ชื่อสาขา / branchName | labelTextL | Y |  |
| distributionchannelID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| distributionchannelCode | String | varchar(64) | NO |  |  | ช่องทางจำหน่าย / distributionchannel | text | Y |  |
| distributionchannelName | String | varchar(64) | NO |  |  |  |  | Y |  |
| saleorghierarchyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| saleorghierarchyCode | String | varchar(64) | NO |  |  | รหัสโครงสร้างหน่วยงานขาย / saleorghierarchyCode | labelTextL | Y |  |
| saleorghierarchyName | String | varchar(64) | NO |  |  | ชื่อโครงสร้างหน่วยงานขาย / saleorghierarchyName | labelTextL | Y |  |
| businessplaceID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| businessplaceCode | String | varchar(64) | NO |  |  | สาขาจดทะเบียน / businessplace | text | Y |  |
| businessplaceName | String | varchar(64) | NO |  |  |  |  | Y |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / customer | text |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| storagelocationID | Integer | decimal(10,0) | NO | 0 | MUL |  |  | Y |  |
| storagelocationCode | String | varchar(50) | NO |  | MUL | สถานที่จัดเก็บหลัก / storagelocation | text | Y |  |
| storagelocationName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `DELIVERYPLACECODE` varchar(64), `DELIVERYPLACENAME` varchar(64), `DESCRIPTION` varchar(64), `DELIVERYPLACEID` decimal(10,0), `DIVISIONCODE` varchar(64), `DIVISIONNAME` varchar(64), `DIVISIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp, `EXT_INT6` decimal(10,0), `SUBTITLE` varchar(64)

index: UNIQUE PRIMARY(id
) · outlet_branchcode(BRANCHCODE
) · outlet_branchid(BRANCHID
) · outlet_removestatus(REMOVESTATUS
) · outlet_storagelocationid(STORAGELOCATIONID
) · outlet_usagestatus(USAGESTATUS
) · UNIQUE outletoutlet_UIL(CODE
) · outletoutlet_storagelocationcode(STORAGELOCATIONCODE
)

### SalegroupItem — `outletoutletsalegroupitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| salegroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| salegroupCode | String | varchar(64) | NO |  |  | กลุ่มการขาย / salegroup | labelText |  |  |
| salegroupName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTLETID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTLET_UIL(OUTLETID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTLETID
,DETAILORDERNO
)

### DivisionItem — `outletoutletdivisionitem` (UAT ~4 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| divisionID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| divisionCode | String | varchar(64) | NO |  |  | หน่วยธุรกิจ / division | labelText |  |  |
| divisionName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTLETID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTLET_UIL(OUTLETID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTLETID
,DETAILORDERNO
)

### ReceivemethodItem — `outletoutletreceivemethoditem` (UAT ~16 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| subcaption | String | varchar(64) | NO |  |  | ชื่อย่อ(6ตัวอักษร) / subcaption | labelText |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | eba_labelNumber2pR |  |  |
| receivemethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| receivemethodCode | String | varchar(64) | NO |  |  | ประเภทการรับเงิน / receivemethod | labelText |  |  |
| receivemethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTLETID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTLET_UIL(OUTLETID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTLETID
,DETAILORDERNO
)

### PaymentmethodItem — `outletoutletpaymentmethoditem` (UAT ~12 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |
| subcaption | String | varchar(64) | NO |  |  | ชื่อย่อ(6ตัวอักษร) / subcaption | labelText |  |  |
| payment_fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / payment_fee_amount | eba_labelNumber2pR |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | ประเภทการจ่ายเงิน / paymentmethod | labelText |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `OUTLETID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE OUTLET_UIL(OUTLETID
,DETAILORDERNO
) · UNIQUE PRIMARY(OUTLETID
,DETAILORDERNO
)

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
business-documents type=Outlet
  standard
    states
    task-list
  business-document name=Outlet type=Outlet version=1
    states
    validation enable=true end-date=unbound start-date=03/12/2013 suspend=false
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
      init-attribute-member data-type=red.inf.outlet.outlet.OutletModel
        predefine-mappings
          predefine-mapping ⇒ GEN_CR_INITIAL_OUTLET
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_CR_INITIAL_OUTLET`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

