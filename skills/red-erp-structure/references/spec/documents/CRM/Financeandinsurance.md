# Financeandinsurance — รายการไฟแนนซ์ / ไฟแนนซ์

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | FinanceandinsuranceFacade |
| โมดูล | CRM |
| ตารางหลัก | `financeandinsurancefinanceandinsurance` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | FIN,Financeandinsurance |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `financeandinsurancefinanceandinsurance` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | decimal(10,0) | NO | 0 | PRI |  |  |  |  |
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
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| downpaymentmethod | String | varchar(64) | NO |  |  | วิธีการคำนวณเงินดาวน์ / downpaymentmethod | radio |  | opt: downpaymentmethod |
| finance_status | String | varchar(64) | NO |  |  | สถานะจัดไฟแนนซ์ / finance_status | radio |  | opt: finance_status |
| instalment | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนงวดที่ผ่อนทั้งหมด / instalment | textNumber2p |  |  |
| interest_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราดอกเบี้ย(%ต่อปี) / interest_rate | textNumber2p |  |  |
| addon_finance | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนเพิ่มบวกหัว / addon_finance | textNumber2p |  |  |
| downpayment_rate | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์เงินดาวน์(%) / downpayment_rate | textNumber2p |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินดาวน์ / amount | textNumber2p |  |  |
| discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดเงินดาวน์(ส่วนลดบวกหัว) / discount_amount | textNumber2p |  |  |
| other_discount_amount | Double | decimal(21,5) | NO | 0.00000 |  | ส่วนลดการขายอื่นๆ / other_discount_amount | textNumber2p |  |  |
| standard_sale_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายมาตรฐาน / standard_sale_price | textNumber2p |  |  |
| include_sale_price | Double | decimal(21,5) | NO | 0.00000 |  | ราคาขายรวมชุดอุปกรณ์ / include_sale_price | textNumber2p |  |  |
| finance_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดไฟแนนซ์รวมภาษี / finance_after_vat | textNumber2p |  |  |
| interest_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนดอกเบี้ยทั้งหมด / interest_amount | textNumber2p |  |  |
| total_finance_amount | Double | decimal(21,5) | NO | 0.00000 |  | จำนวนเงินส่งไฟแนนซ์ทั้งหมด / total_finance_amount | textNumber2p |  |  |
| installment_amount | Double | decimal(21,5) | NO | 0.00000 |  | ค่างวด(ต่อเดือน) / installment_amount | textNumber2p |  |  |
| finance_packege_name | String | varchar(64) | NO |  |  | ชื่อแพ็กเกจไฟแนนซ์ / finance_packege_name | text |  |  |
| reservation_discount_amount_after_vat | String | varchar(64) | NO |  |  | หักยอดจอง(รวม VAT) / reservation_discount_amount_after_vat | text |  |  |
| discount_topup_amount | String | varchar(64) | NO |  |  | หักส่วนลดMarkup / discount_topup_amount | text |  |  |
| discount_old_car | String | varchar(64) | NO |  |  | หักราคารถยนต์เก่า(ถ้ามี) / discount_old_car | text |  |  |
| addon_finance_remark | String | varchar(64) | NO |  |  | อธิบายส่วนเพิ่มบวกหัว / addon_finance_remark | text |  |  |
| borrower | String | varchar(64) | NO |  |  | ชื่อผู้กู้ / borrower | text |  |  |
| borrower_address | String | text | NO |  |  | ที่อยู่ผู้กู้ / borrower_address | textarea | Y |  |
| suggester | String | text | NO |  |  | ผู้แนะนำ / suggester | textarea |  |  |
| loantypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| loantypeCode | String | varchar(64) | NO |  |  | รูปแบบสินเชื่อ / loantype | text |  |  |
| loantypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| finance_companyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| finance_companyCode | String | varchar(64) | NO |  |  | บริษัทไฟแนนซ์ / finance_company | text |  |  |
| finance_companyName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE financeandinsurancefinanceandinsurance_UIL(TXNO
)

### InsuranceItem — `financeandinsurancefinanceandinsuranceinsuranceitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| premium_amount | Double | decimal(21,5) | NO | 0.00000 |  | เบี้ยสุทธิ / premium_amount | eba_labelNumber2pR |  |  |
| insurance_companyID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| insurance_companyCode | String | varchar(64) | NO |  |  | บริษัทประกันภัย / insurance_company | labelText | Y |  |
| insurance_companyName | String | varchar(64) | NO |  |  |  |  | Y |  |
| insurancetypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| insurancetypeCode | String | varchar(64) | NO |  |  | ประเภทประกันภัย / insurancetype | labelText |  |  |
| insurancetypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FINANCEANDINSURANCEID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FINANCEANDINSURANCE_UIL(FINANCEANDINSURANCEID
,DETAILORDERNO
) · UNIQUE PRIMARY(FINANCEANDINSURANCEID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Financeandinsuranceborrower_address(){_setValue_From_Field('borrower_address', FURMULA);}

/*constrain*/function Financeandinsuranceborrowerconstrain(){
try {
 if(CONSTRAIN){
  removeConstrainError('borrower','CONSTRAIN');
 }else{
  addConstrainError('borrower','CONSTRAIN');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Financeandinsuranceborrower_address(); }catch(Exception){}} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.borrower') {
  Financeandinsuranceborrowerconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
Financeandinsuranceborrowerconstrain();/*validate*/}
 function viewConstrain() {
}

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
business-documents type=Financeandinsurance
  standard
    states
    task-list
  business-document name=Financeandinsurance type=Financeandinsurance version=1
    states
    validation enable=true end-date=unbound start-date=26/04/2022 suspend=false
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
  business-document name=FIN type=FIN version=1
    states
    validation enable=true end-date=unbound start-date=26/04/2022 suspend=false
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
      init-attribute-member data-type=red.inf.financeandinsurance.financeandinsurance.FinanceandinsuranceModel
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression="SO"
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
```

