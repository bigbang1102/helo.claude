# Chequebook — chequebook / สมุดเช็ค

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | ChequebookFacade |
| โมดูล | FI |
| ตารางหลัก | `chequebookchequebook` (UAT ~3 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `chequebookchequebook` (UAT ~3 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  | opt: status |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | เล่มที่เช็ค / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | คำอธิบาย / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| no_of_cheque | Integer | decimal(10,0) | NO | 0 |  | จำนวนเช็คทั้งหมด / no_of_cheque | textNumber |  |  |
| first_no | String | varchar(64) | NO |  |  | เลขที่เช็คแรก / first_no | text |  |  |
| last_no | String | varchar(64) | NO |  |  | เลขที่เช็คสุดท้าย / last_no | labelTextL |  |  |
| current_no | String | varchar(64) | NO |  |  | เลขที่เช็คใช้ไปล่าสุด / current_no | labelTextL |  |  |
| cheque_use | Integer | decimal(10,0) | NO | 0 |  | จำนวนเช็คที่ใช้ไป / cheque_use | labelNumberR |  |  |
| is_block | Boolean | char(1) | NO | N |  | ระงับใช้งาน / is_block | boolean |  |  |
| is_complete | Boolean | char(1) | NO | N |  | ใช้เช็คหมดเล่มแล้ว / is_complete | boolean |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| bankbookID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| bankbookCode | String | varchar(64) | NO |  |  | บัญชีธนาคาร / bankbook | text |  |  |
| bankbookName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `CHEQUE_VOID` decimal(10,0), `CHQUE_REMAIN` decimal(10,0), `CHEQUE_REMAIN` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE chequebookchequebook_UIL(CODE
)

### ChequeItem — `chequebookchequebookchequeitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| cheque_no | String | varchar(64) | NO |  |  | เลขที่เช็ค / cheque_no | labelText |  |  |
| cheque_date | Date | date | YES |  |  | วันที่เช็ค / cheque_date | labelDate |  |  |
| cheque_amount | Double | decimal(21,5) | YES | 0.00000 |  | จำนวนเงิน / cheque_amount | eba_labelNumber2pR |  |  |
| cheque_type | String | varchar(64) | NO |  |  | ประเภทเช็ค / cheque_type | select |  | opt: cheque_type |
| status | String | varchar(64) | NO |  |  | สถานะ / Status | labelText |  | opt: status |
| voidreason | String | varchar(64) | NO |  |  | สาเหตุยกเลิก / voidreason | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | labelText |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelText |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / flow_refdetailorderno | eba_labelNumberR |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | จ่ายให้ / businesspartner | labelText |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| payeeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| payeeCode | String | varchar(64) | NO |  |  | ชื่อที่แสดงในเช็ค / payee | labelText |  |  |
| payeeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CHEQUEBOOKID` decimal(10,0), `PARTY_NAME` varchar(64), `PARTYCODE` varchar(64), `PARTYNAME` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CHEQUEBOOK_UIL(CHEQUEBOOKID
,DETAILORDERNO
) · UNIQUE PRIMARY(CHEQUEBOOKID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*calculate*/function Chequebookno_of_cheque(){_setValue_From_Field('no_of_cheque', (_getValue_From_Field('last_no')*1.0)-(_getValue_From_Field('first_no')*1.0)+1);}

/*constrain*/function Chequebooklast_noconstrain(){
try {
 if((_getValue_From_Field('last_no')*1.0)>=(_getValue_From_Field('first_no')*1.0)){
  removeConstrainError('last_no','($last_no$*1.0)>=($first_no$*1.0)');
 }else{
  addConstrainError('last_no','($last_no$*1.0)>=($first_no$*1.0)');
  chkConstrain();
  showErrorConstrain();
 }
} catch ( err ) {
   alert( err );
}}

/*RecalMaster*/function recal(field) {if(field=='all'){try {Chequebookno_of_cheque(); }catch(Exception){}}if(field == 'updateMaster.last_no'){Chequebookno_of_cheque();}if(field == 'updateMaster.first_no'){Chequebookno_of_cheque();} 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 if(field == 'updateMaster.last_no') {
  Chequebooklast_noconstrain();
}
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
Chequebooklast_noconstrain();/*validate*/}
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
business-documents type=Chequebook
  standard
    states
    task-list
  business-document name=Chequebook type=Chequebook version=1
    validation enable=true end-date=unbound start-date=12/02/2015 suspend=false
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
    states
    hidden
      attribute-member data-type=red.inf.chequebook.chequebook.ChequebookModel
        attribute hiddentype=hide name=current_no
        attribute hiddentype=hide name=cheque_use
        attributes class-name=red.inf.chequebook.chequebook.ChequebookChequeItemModel name=ChequeItem
    init-attribute
      init-attribute-member data-type=red.inf.chequebook.chequebook.ChequebookModel
        predefine-mappings
          predefine-mapping ⇒ GEN_FI_INITIAL_CHEQUEBOOK
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_FI_INITIAL_CHEQUEBOOK`, `GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv`, `GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved`, `GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Reserved_undo`, `GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_Undo`, `GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new`, `GEN_FI_P_CHQ_Update_ChequeBook_Form_Pv_new_UNDO`, `GEN_FI_P_CHQ_Update_ChequeBook_is_complete_Form_Pv`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

