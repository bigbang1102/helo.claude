# Periodend — fi-PeriodEnd / ใบปิดสิ้นงวดข้อมูลสินค้า(PERIODEND)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | PeriodendFacade |
| โมดูล | AC |
| ตารางหลัก | `periodendperiodend` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | PED,Periodend,Periodend_Month,Periodend_Month_Cancel,Periodend_Year |
| ใช้ใน BP | GEN_AC_006, GEN_MM_009_PeriodEnd |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `periodendperiodend` (UAT ~0 แถว)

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
| period | Integer | decimal(10,0) | NO | 0 |  | Period / period | labelNumberR |  |  |
| processyear | Integer | decimal(10,0) | NO | 0 |  | ปีปฏิทน / processyear | textNumber |  |  |
| processmonth | Integer | decimal(10,0) | YES | 0 |  | เดือนปฏิทิน / processmonth | textNumber |  |  |
| last_processyear | Integer | decimal(10,0) | NO | 0 |  | ปีปฏิทินที่ปิดล่าสุด / last_processyear | textNumber |  |  |
| last_processmonth | Integer | decimal(10,0) | NO | 0 |  | เดือนที่ปิดล่าสุด / last_processmonth | textNumber |  |  |
| periodend_type | String | varchar(64) | NO |  |  | ชนิดการปิดสิ้นงวด / periodend_type | labelTextL |  | opt: periodend_type |
| period_lock | String | varchar(64) | NO |  |  | Lock Period / period_lock | labelTextL |  | opt: period_lock |
| periodend_result | String | varchar(64) | NO |  |  | สถานะการปิดสิ้นงวด / periodend_result | text |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(250) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | labelTextL |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| fiscalyearsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| fiscalyearsCode | String | varchar(64) | NO |  |  | รหัสปีภาษี / fiscalyearsCode | labelTextL |  |  |
| fiscalyearsName | String | varchar(64) | NO |  |  | ชื่อปีภาษี / fiscalyearsName | labelTextL |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทรายการย่อย / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `FISCALYEARS` decimal(10,0), `LAST_FISCALYEARS` decimal(10,0), `LAST_PERIOD` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · UNIQUE periodendperiodend_UIL(TXNO
)

### ReconcilationItem — `periodendperiodendreconcilationitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| reconcile_view | String | varchar(64) | NO |  |  | Reconcile Type / reconcile_view | labelText |  |  |
| reconcile_key | String | varchar(64) | NO |  |  | Reconcile Key / reconcile_key | labelText |  |  |
| reconcile_code | String | varchar(64) | NO |  |  | Reconcile Code / reconcile_code | labelText |  |  |
| reconcile_value | String | varchar(64) | NO |  |  | Reconcile Value / reconcile_value | labelText |  |  |
| reconcile_dr | Double | decimal(21,5) | NO | 0.00000 |  | Reconcile Dr (สร้าง) / reconcile_dr | eba_labelNumber5pR |  |  |
| reconcile_cr | Double | decimal(21,5) | NO | 0.00000 |  | Reconcile Cr (สร้าง) / reconcile_cr | eba_labelNumber5pR |  |  |
| reconcile_dr_confirm | Double | decimal(21,5) | NO | 0.00000 |  | Reconcile Dr (ยืนยัน) / reconcile_dr_confirm | eba_labelNumber5pR |  |  |
| reconcile_cr_confirm | Double | decimal(21,5) | NO | 0.00000 |  | Reconcile Cr (ยืนยัน) / reconcile_cr_confirm | eba_labelNumber5pR |  |  |
| postgl_dr | Double | decimal(21,5) | NO | 0.00000 |  | ยอดบันทึก Dr (สร้าง) / postgl_dr | eba_labelNumber5pR |  |  |
| postgl_cr | Double | decimal(21,5) | NO | 0.00000 |  | ยอดบันทึก Cr (สร้าง) / postgl_cr | eba_labelNumber5pR |  |  |
| postgl_dr_confirm | Double | decimal(21,5) | NO | 0.00000 |  | ยอดบันทึก Dr (ยืนยัน) / postgl_dr_confirm | eba_labelNumber5pR |  |  |
| postgl_cr_confirm | Double | decimal(21,5) | NO | 0.00000 |  | ยอดบันทึก Cr (ยืนยัน) / postgl_cr_confirm | eba_labelNumber5pR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERIODENDID` decimal(10,0), `RECONCIE_KEY` varchar(64), `POSGL_CR` decimal(21,5), `POSGL_DR_CONFIRM` decimal(21,5), `POSGL_CR_CONFIRM` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PERIODEND_UIL(PERIODENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERIODENDID
,DETAILORDERNO
)

### ValidateCreateItem — `periodendperiodendvalidatecreateitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| reconcile_view | String | varchar(64) | NO |  |  | Reconcile Type / reconcile_view | labelText |  |  |
| reconclie_key | String | varchar(64) | NO |  |  | Reconcile Key / reconclie_key | labelText |  |  |
| reconcile_code | String | varchar(64) | NO |  |  | Reconcile Code / reconcile_code | labelText |  |  |
| reconcile_value | String | varchar(64) | NO |  |  | Reconcile Value / reconcile_value | labelText |  |  |
| reconcile_dr | Double | decimal(21,5) | NO | 0.00000 |  | Reconcile Dr (สร้าง) / reconcile_dr | eba_labelNumber5pR |  |  |
| reconcile_cr | Double | decimal(21,5) | NO | 0.00000 |  | Reconcile Cr (สร้าง) / reconcile_cr | eba_labelNumber5pR |  |  |
| postgl_dr | Double | decimal(21,5) | NO | 0.00000 |  | ยอดบันทึก Dr (สร้าง) / postgl_dr | eba_labelNumber5pR |  |  |
| postgl_cr | Double | decimal(21,5) | NO | 0.00000 |  | ยอดบันทึก Cr (สร้าง) / postgl_cr | eba_labelNumber5pR |  |  |
| diff_dr | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง Dr / diff_dr | eba_labelNumber5pR |  |  |
| diff_cr | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง Cr / diff_cr | eba_labelNumber5pR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERIODENDID` decimal(10,0), `RECONCIE_KEY` varchar(64), `POSGL_CR` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PERIODEND_UIL(PERIODENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERIODENDID
,DETAILORDERNO
)

### ValidateConfirmItem — `periodendperiodendvalidateconfirmitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| reconcile_view | String | varchar(64) | NO |  |  | Reconcile Type / reconcile_view | labelText |  |  |
| reconcile_key | String | varchar(64) | NO |  |  | Reconcile Key / reconcile_key | labelText |  |  |
| reconcile_code | String | varchar(64) | NO |  |  | Reconcile Code / reconcile_code | labelText |  |  |
| reconcile_value | String | varchar(64) | NO |  |  | Reconcile Value / reconcile_value | labelText |  |  |
| reconcile_dr | Double | decimal(21,5) | NO | 0.00000 |  | Reconcile Dr (สร้าง) / reconcile_dr | eba_labelNumber5pR |  |  |
| reconcile_cr | Double | decimal(21,5) | NO | 0.00000 |  | Reconcile Cr (สร้าง) / reconcile_cr | eba_labelNumber5pR |  |  |
| postgl_dr | Double | decimal(21,5) | NO | 0.00000 |  | ยอดบันทึก Dr (สร้าง) / postgl_dr | eba_labelNumber5pR |  |  |
| postgl_cr | Double | decimal(21,5) | NO | 0.00000 |  | ยอดบันทึก Cr (สร้าง) / postgl_cr | eba_labelNumber5pR |  |  |
| diff_dr | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง Dr / diff_dr | eba_labelNumber5pR |  |  |
| diff_cr | Double | decimal(21,5) | NO | 0.00000 |  | ผลต่าง Cr / diff_cr | eba_labelNumber5pR |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | หมายเลขบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `PERIODENDID` decimal(10,0), `RECONCIE_KEY` varchar(64), `POSGL_CR` decimal(21,5), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PERIODEND_UIL(PERIODENDID
,DETAILORDERNO
) · UNIQUE PRIMARY(PERIODENDID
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
business-documents type=Periodend
  standard
    states
    task-list
  business-document name=Periodend type=Periodend version=1
    states
    validation enable=true end-date=unbound start-date=18/01/2010 suspend=false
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
  business-document name=Periodend_Month type=Periodend_Month version=1
    states
    validation enable=true end-date=unbound start-date=18/01/2010 suspend=false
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
  business-document name=Periodend_Year type=Periodend_Year version=1
    states
    validation enable=true end-date=unbound start-date=18/01/2010 suspend=false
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
  business-document name=Periodend_Month_Cancel type=Periodend_Month_Cancel version=1
    states
    validation enable=true end-date=unbound start-date=18/01/2010 suspend=false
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
  business-document name=PED type=PED version=1
    validation enable=true end-date=unbound start-date=18/01/2010 suspend=false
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
      init-attribute-member data-type=red.inf.periodend.periodend.PeriodendModel
        predefine-mappings
          predefine-mapping ⇒ F_53_04_Initial_PeriodEnd
    states
    hidden
      attribute-member data-type=red.inf.periodend.periodend.PeriodendModel
        attributes class-name=red.inf.periodend.periodend.PeriodendReconcilationItemModel name=ReconcilationItem
        attributes class-name=red.inf.periodend.periodend.PeriodendValidateCreateItemModel name=ValidateCreateItem
        attributes class-name=red.inf.periodend.periodend.PeriodendValidateConfirmItemModel name=ValidateConfirmItem
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_53_02_PeriodEnd_RunMonthEnd`, `F_53_04_Initial_PeriodEnd`, `GEN_MM_INITIAL_PERIODEND`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/periodend/form/periodend/periodend/periodendperiodend_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FISCALYEAR, PROCESSMONTH

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.FISCALYEAR,A.PROCESSMONTH FROM  periodendperiodend A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/periodend/form/periodend/periodend/periodendperiodend_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FISCALYEAR, PROCESSMONTH
- query: เหมือน `WEB-INF/jsp/periodend/form/periodend/periodend/periodendperiodend_L.jrxml`

### `WEB-INF/jsp/periodend/report/periodend/periodend/periodendperiodend_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FISCALYEAR, PROCESSMONTH
- query: เหมือน `WEB-INF/jsp/periodend/form/periodend/periodend/periodendperiodend_L.jrxml`

### `WEB-INF/jsp/periodend/report/periodend/periodend/periodendperiodend_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FISCALYEAR, PROCESSMONTH
- query: เหมือน `WEB-INF/jsp/periodend/form/periodend/periodend/periodendperiodend_L.jrxml`

