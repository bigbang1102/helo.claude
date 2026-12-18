# Adv — adv / FI-AP

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | AdvFacade |
| โมดูล | FI |
| ตารางหลัก | `advadv` (UAT ~0 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `advadv` (UAT ~0 แถว)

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
| deposit_amount | Double | decimal(21,5) | NO | 0.00000 |  | รวมยอดเบิกทดรอง / deposit_amount | labelNumber2pR |  |  |
| cheque_lotno | String | varchar(64) | NO |  |  | เล่มที่เช็ค / cheque_lotno | text |  |  |
| paymedium_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / paymedium_type | select |  | opt: paymedium_type |
| paymedium_code | String | varchar(64) | NO |  |  | เลขที่เช็ค / paymedium_code | text |  |  |
| paymedium_date | Date | date | NO |  |  | วันที่เช็ค / paymedium_date | textDate |  |  |
| medium_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงิน / medium_amount | textNumber2p |  |  |
| refno1 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง1 / refno1 | text |  |  |
| refno2 | String | varchar(64) | NO |  |  | เลขที่อ้างอิง2 / refno2 | text |  |  |
| payment_remark | String | varchar(64) | NO |  |  | คำอธิบายรายการจ่าย / payment_remark | text |  |  |
| fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่าธรรมเนียม / fee_amount | textNumber2p |  |  |
| purchase_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดรับ / purchase_discount_amount | textNumber2p |  |  |
| total_debit_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดรวมรายการตัดชำระทั้งหมด / total_debit_amount | textNumber2p |  |  |
| clear_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเคลียร์ / clear_amount | textNumber2p |  |  |
| paymentmethodID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| paymentmethodCode | String | varchar(64) | NO |  |  | วิธีการชำระเงิน / paymentmethod | text |  |  |
| paymentmethodName | String | varchar(64) | NO |  |  |  |  |  |  |
| employeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employeeCode | String | varchar(64) | NO |  |  | รหัสชื่อผู้ขอทดรอง / employeeCode | labelTextL |  |  |
| employeeName | String | varchar(64) | NO |  |  | ชื่อชื่อผู้ขอทดรอง / employeeName | labelTextL |  |  |
| vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendorCode | String | varchar(64) | NO |  |  | รหัสชื่อผู้ขาย / vendorCode | labelTextL |  |  |
| vendorName | String | varchar(64) | NO |  |  | ชื่อชื่อผู้ขาย / vendorName | labelTextL |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | แผนก / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE advadv_UIL(TXNO
)

### MaterialItem — `advadvmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| deposit_amount | Double | decimal(21,5) | NO | 0.00000 |  | รวมยอดเบิกทดรอง / deposit_amount | labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| clear_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเคลียร์ / clear_amount | textNumber2p |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการเบิกทดรอง / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ADVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ADV_UIL(ADVID
,DETAILORDERNO
) · UNIQUE PRIMARY(ADVID
,DETAILORDERNO
)

### GLItem — `advadvglitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dr | Double | decimal(21,5) | NO | 0.00000 |  | เดบิต / dr | eba_labelNumber2pR |  |  |
| cr | Double | decimal(21,5) | NO | 0.00000 |  | เครดิต / cr | eba_labelNumber2pR |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รหัสบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |
| posting_typeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| posting_typeCode | String | varchar(64) | NO |  |  | ประเภทการลงบัญชี / posting_type | labelText |  |  |
| posting_typeName | String | varchar(64) | NO |  |  |  |  |  |  |
| vendor_accountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vendor_accountCode | String | varchar(64) | NO |  |  | กลุ่มผู้ขาย / vendor_account | labelText |  |  |
| vendor_accountName | String | varchar(64) | NO |  |  |  |  |  |  |
| customer_accountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customer_accountCode | String | varchar(64) | NO |  |  | กลุ่มผู้ซื้อ / customer_account | labelText |  |  |
| customer_accountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ADVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ADV_UIL(ADVID
,DETAILORDERNO
) · UNIQUE PRIMARY(ADVID
,DETAILORDERNO
)

### OpenItem — `advadvopenitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelText |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / flow_refdocdate | labelDate |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดเงิน / netamount_after_vat | eba_labelNumber2pR |  |  |
| unpaid_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดค้างชำระ / unpaid_amount | eba_labelNumber2pR |  |  |
| pay_amount | Double | decimal(21,5) | NO | 0.00000 |  | ใช้ครั้งนี้ / pay_amount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | text |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงภายใน / internal_refdoctype | labelText |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | labelText |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ลูกหนี้ / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รหัสบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ADVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ADV_UIL(ADVID
,DETAILORDERNO
) · UNIQUE PRIMARY(ADVID
,DETAILORDERNO
)

### AttachItem — `advadvattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attach_file | String | varchar(64) | NO |  |  | ไฟล์แนบ / attach_file | labelText |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบายรายการ / description | labelText |  |  |
| attach_date | Date | date | NO |  |  | วันที่แนบ / attach_date | labelDate |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `ADVID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE ADV_UIL(ADVID
,DETAILORDERNO
) · UNIQUE PRIMARY(ADVID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Advclear_amount(){_setValue_From_Field('clear_amount', _get_Summation_Field('clear_amount','DeleteItemFormMaterialItem'));}

function Advtotal_debit_amount(){_setValue_From_Field('total_debit_amount', (_getValue_From_Field('medium_amount')*1.0)+(_getValue_From_Field('fee_amount')*1.0)+(_getValue_From_Field('discount_receive_amount')*1.0));}

function Advdeposit_amount(){_setValue_From_Field('deposit_amount', _get_Summation_Field('deposit_amount','DeleteItemFormMaterialItem'));}

function recal(field) {if(field=='all'){try {Advdeposit_amount(); }catch(Exception){}try {null(); }catch(Exception){}try {null(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.clear_amount'){Advclear_amount();}if(field == 'updateMaster.fee_amount'){Advtotal_debit_amount();}if(field == 'DeleteItemFormMaterialItem.deposit_amount'){Advdeposit_amount();}if(field == 'updateMaster.discount_receive_amount'){Advtotal_debit_amount();}if(field == 'updateMaster.medium_amount'){Advtotal_debit_amount();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Adv
  standard
    states
    task-list
  business-document name=Adv type=Adv version=1
    states
    validation enable=true end-date=unbound start-date=23/09/2014 suspend=false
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
    init-value
      init-attribute-member
        attributes class-name=red.inf.adv.adv.AdvMaterialItemModel name=MaterialItem
          attribute data-type=java.lang.String name=status process-expression=1
        attributes class-name=red.inf.adv.adv.AdvGLItemModel name=GLItem
        attributes class-name=red.inf.adv.adv.AdvOpenItemModel name=OpenItem
        attributes class-name=red.inf.adv.adv.AdvAttachItemModel name=AttachItem
```

