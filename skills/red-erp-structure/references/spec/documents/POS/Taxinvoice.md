# Taxinvoice — taxinvoice / ใบกำกับภาษีซื้อ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | TaxinvoiceFacade |
| โมดูล | POS |
| ตารางหลัก | `taxinvoicetaxinvoice` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | PT,PTA,PTC,PurchaseInvoice,ST,STA,STC,SalesInvoice,Taxinvoice |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `taxinvoicetaxinvoice` (UAT ~0 แถว)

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
| taxinvoice_txdate | String | varchar(64) | YES |  |  | วันที่ใบกำกับภาษี | labelTextL | Y |  |
| taxinvoice_txno | String | varchar(64) | YES |  |  | เลขที่ใบกำกับภาษี | labelTextL | Y |  |
| netamount_before_vat | Double | decimal(21,5) | NO | 0.00000 |  | ยอดที่คำนวณภาษี | textNumber2p |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม | labelNumber2pR |  |  |
| netamount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี | labelNumber2pR |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| vat_year | Integer | decimal(10,0) | NO | 0 |  | ปีที่ยื่นภาษี | textNumber |  |  |
| vat_month | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ยื่นภาษี | textNumber |  |  |
| taxinvoice_vendorID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_vendorCode | String | varchar(64) | NO |  |  | ผู้ออกใบกำกับภาษี | text |  |  |
| taxinvoice_vendorName | String | varchar(64) | NO |  |  |  |  |  |  |
| taxinvoice_customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| taxinvoice_customerCode | String | varchar(64) | NO |  |  | ชื่อลูกค้าตามใบกำกับภาษี | text |  |  |
| taxinvoice_customerName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | รหัสแผนก/หน่วยงาน / Code | labelTextL |  |  |
| departmentName | String | varchar(64) | NO |  |  | ชื่อแผนก/หน่วยงาน / Name | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE taxinvoicetaxinvoice_UIL(TXNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function TaxinvoicedepartmentName(){_setValue_From_Field('departmentName', _get_Round_Number((_getValue_From_Field('netamount_before_value'))+(_getValue_From_Field('vat_amount'))));}

function TaxinvoicedepartmentID(){_setValue_From_Field('departmentID', _get_Round_Number((_getValue_From_Field('netamount_before_value'))+(_getValue_From_Field('vat_amount'))));}

function TaxinvoicedepartmentCode(){_setValue_From_Field('departmentCode', _get_Round_Number((_getValue_From_Field('netamount_before_value'))+(_getValue_From_Field('vat_amount'))));}

function Taxinvoicenetamount_after_vat(){_setValue_From_Field('netamount_after_vat', _get_Round_Number(((_getValue_From_Field('vat_value')).indexOf("%"))<0?(_getValue_From_Field('vat_value')*1.0):(((_getValue_From_Field('vat_value')).substr(0,(_getValue_From_Field('vat_value')).indexOf("%"))*0.01)*(_getValue_From_Field('netamount_before_vat')*1.0))));}

function recal(field) {if(field=='all'){try {TaxinvoicedepartmentCode(); }catch(Exception){}try {Taxinvoicenetamount_after_vat(); }catch(Exception){}try {TaxinvoicedepartmentID(); }catch(Exception){}try {TaxinvoicedepartmentName(); }catch(Exception){}}if(field == 'updateMaster.netamount_before_value'){TaxinvoicedepartmentName();TaxinvoicedepartmentID();TaxinvoicedepartmentCode();}if(field == 'updateMaster.vat_value'){Taxinvoicenetamount_after_vat();}if(field == 'updateMaster.vat_amount'){TaxinvoicedepartmentName();TaxinvoicedepartmentID();TaxinvoicedepartmentCode();}if(field == 'updateMaster.netamount_before_vat'){Taxinvoicenetamount_after_vat();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();
 try { backupAllField('updateMaster'); } catch (Exception){ } ;return true;}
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
business-documents type=Taxinvoice
  standard
    states
    task-list
  business-document name=Taxinvoice type=Taxinvoice version=1
    validation enable=true end-date=unbound start-date=01/07/2014 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.taxinvoice.taxinvoice.TaxinvoiceModel
        attribute hiddentype=hide name=securityaccesskey
  business-document name=PurchaseInvoice type=PurchaseInvoice version=1
    validation enable=true end-date=unbound start-date=01/07/2014 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.taxinvoice.taxinvoice.TaxinvoiceModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=taxinvoice_customerID
        attribute hiddentype=hide name=taxinvoice_customerCode
        attribute hiddentype=hide name=taxinvoice_customerName
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attribute hiddentype=hide name=securityaccesskey
  business-document name=SalesInvoice type=SalesInvoice version=1
    validation enable=true end-date=unbound start-date=01/07/2014 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.taxinvoice.taxinvoice.TaxinvoiceModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=taxinvoice_vendorID
        attribute hiddentype=hide name=taxinvoice_vendorCode
        attribute hiddentype=hide name=taxinvoice_vendorName
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attribute hiddentype=hide name=securityaccesskey
  business-document name=PT type=PT version=1
    validation enable=true end-date=unbound start-date=01/07/2014 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.taxinvoice.taxinvoice.TaxinvoiceModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=taxinvoice_customerID
        attribute hiddentype=hide name=taxinvoice_customerCode
        attribute hiddentype=hide name=taxinvoice_customerName
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attribute hiddentype=hide name=securityaccesskey
  business-document name=ST type=ST version=1
    validation enable=true end-date=unbound start-date=01/07/2014 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.taxinvoice.taxinvoice.TaxinvoiceModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=taxinvoice_vendorID
        attribute hiddentype=hide name=taxinvoice_vendorCode
        attribute hiddentype=hide name=taxinvoice_vendorName
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attribute hiddentype=hide name=securityaccesskey
  business-document name=PTA type=PTA version=1
    validation enable=true end-date=unbound start-date=01/07/2014 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.taxinvoice.taxinvoice.TaxinvoiceModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=taxinvoice_customerID
        attribute hiddentype=hide name=taxinvoice_customerCode
        attribute hiddentype=hide name=taxinvoice_customerName
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attribute hiddentype=hide name=securityaccesskey
  business-document name=STA type=STA version=1
    validation enable=true end-date=unbound start-date=01/07/2014 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.taxinvoice.taxinvoice.TaxinvoiceModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=taxinvoice_vendorID
        attribute hiddentype=hide name=taxinvoice_vendorCode
        attribute hiddentype=hide name=taxinvoice_vendorName
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attribute hiddentype=hide name=securityaccesskey
  business-document name=PTC type=PTC version=1
    validation enable=true end-date=unbound start-date=01/07/2014 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.taxinvoice.taxinvoice.TaxinvoiceModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=taxinvoice_customerID
        attribute hiddentype=hide name=taxinvoice_customerCode
        attribute hiddentype=hide name=taxinvoice_customerName
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attribute hiddentype=hide name=securityaccesskey
  business-document name=STC type=STC version=1
    validation enable=true end-date=unbound start-date=01/07/2014 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.taxinvoice.taxinvoice.TaxinvoiceModel
        attribute hiddentype=hide name=txType
        attribute hiddentype=hide name=txNo
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=taxinvoice_vendorID
        attribute hiddentype=hide name=taxinvoice_vendorCode
        attribute hiddentype=hide name=taxinvoice_vendorName
        attribute hiddentype=hide name=departmentID
        attribute hiddentype=hide name=departmentCode
        attribute hiddentype=hide name=departmentName
        attribute hiddentype=hide name=securityaccesskey
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_AC_P_Vat_Create_TaxInvoice_Purchase`, `GEN_AC_P_Vat_Create_TaxInvoice_Sales`, `GEN_AC_P_Vat_Update_TaxInvoice_From_InputTax`, `GEN_AC_P_Vat_Update_TaxInvoice_From_InputTax_Undo`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

