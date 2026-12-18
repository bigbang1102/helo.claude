# Jobticket — jobticket / jobticket

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | JobticketFacade |
| โมดูล | AS |
| ตารางหลัก | `jobticketjobticket` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | JT,JTA,Jobticket |
| ใช้ใน BP | PM_Repair_ASSET, PM_Repair_ASSET_TMP |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `jobticketjobticket` (UAT ~0 แถว)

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
| caller | String | varchar(64) | NO |  |  | ชื่อ-นามสกุลผู้แจ้ง / caller | labelTextL |  |  |
| callback | String | varchar(64) | NO |  |  | เบอร์ติดต่อกลับ / callback | labelTextL |  |  |
| calldate | Date | date | NO |  |  | วันที่ติดต่อ / calldate | labelDate |  |  |
| calltime | Time | time | NO |  |  | เวลาที่ติดต่อ / calltime | textTimeHMS |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารต้นทาง / flow_refdocdate | textDate |  |  |
| comment_bad | String | varchar(64) | NO |  |  | อาการเสียเบื้องต้น / comment_bad | text |  |  |
| priority_work | Integer | decimal(10,0) | NO | 0 |  | ระดับความรุนแรง / priority_work | radio |  | opt: priority_work |
| appoint_date | Date | date | NO |  |  | วันที่นัดหมาย / appoint_date | textDate |  |  |
| appoint_time | Time | time | NO |  |  | เวลานัดหมาย / appoint_time | textTimeHMS |  |  |
| employee_pattern | String | varchar(64) | NO |  |  | รูปแบบผู้รับผิดชอบ / employee_pattern | select |  | opt: employee_pattern |
| employee_tel | String | varchar(64) | NO |  |  | เบอร์ติดต่อ / employee_tel | text |  |  |
| ex_employee_name | String | varchar(64) | NO |  |  | ชื่อ - นามสกุล / ex_employee_name | text |  |  |
| ex_employee_tel | String | varchar(64) | NO |  |  | เบอร์ติดต่อ / ex_employee_tel | text |  |  |
| cause | String | varchar(64) | NO |  |  | สาเหตุ / cause | text |  |  |
| solution | String | varchar(64) | NO |  |  | แนวทางแก้ไขเบื้องต้น / solution | text |  |  |
| recommended | String | varchar(64) | NO |  |  | คำแนะนำเบื้องต้น / recommended | text |  |  |
| expect_time | Integer | decimal(10,0) | NO | 0 |  | เวลามาตรฐาน(นาที) / expect_time | textNumber |  |  |
| problemlist_remark | String | varchar(64) | NO |  |  | หมายเหตุอาการเสียเพิ่มเติม / problemlist_remark | text |  |  |
| status_repair | String | varchar(64) | NO |  |  | สถานะการซ่อม / status_repair | radio |  | opt: status_repair |
| repair_type | String | varchar(64) | NO |  |  | ประเภทการซ่อม / repair_type | radio |  | opt: repair_type |
| other_repair_type | String | varchar(64) | NO |  |  | ระบุ / other_repair_type | text |  |  |
| repair_pattern | String | varchar(64) | NO |  |  | ลักษณะการซ่อม / repair_pattern | radio |  | opt: repair_pattern |
| detail_process | String | varchar(64) | NO |  |  | รายละเอียดการดำเนินงาน / detail_process | text |  |  |
| work_date | Date | date | NO |  |  | วันที่เริ่มปฏิบัติ / work_date | textDate |  |  |
| work_time | Time | time | NO |  |  | เวลาเริ่มปฏิบัติ / work_time | textTimeHMS |  |  |
| finish_date | Date | date | NO |  |  | วันที่ปิดงาน / finish_date | textDate |  |  |
| finish_time | Time | time | NO |  |  | เวลาปิดงาน / finish_time | textTimeHMS |  |  |
| problem_find | String | varchar(64) | NO |  |  | ปัญหาที่พบในการดำเนินงาน / problem_find | text |  |  |
| cost_service | Boolean | char(1) | NO | N |  | ค่าบริการ / cost_service | boolean |  |  |
| cost_parts | Boolean | char(1) | NO | N |  | ค่าอะไหล่ / cost_parts | boolean |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | รวมค่าใช้จ่าย / amount | textNumber2p |  |  |
| vat | Double | decimal(21,5) | NO | 0.00000 |  | ภาษี / vat | textNumber2p |  |  |
| total_amount | Double | decimal(21,5) | NO | 0.00000 |  | รวมค่าใช้จ่ายรวมภาษี / total_amount | textNumber2p |  |  |
| repair_result | String | varchar(64) | NO |  |  | ผลการซ่อม / repair_result | radio |  | opt: repair_result |
| repair_score | Integer | decimal(10,0) | NO | 0 |  | คะแนนความพึงพอใจ / repair_score | radio |  | opt: repair_score |
| endorsee_repair | String | varchar(64) | NO |  |  | ผู้รับรองการซ่อม / endorsee_repair | text |  |  |
| tel_endorsee_repair | String | varchar(64) | NO |  |  | หมายเลขติดต่อ / tel_endorsee_repair | text |  |  |
| problemlistID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| problemlistCode | String | varchar(64) | NO |  |  | อาการเบื้องต้น / problemlist | text |  |  |
| problemlistName | String | varchar(64) | NO |  |  |  |  |  |  |
| unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| unitCode | String | varchar(64) | NO |  |  | ยูนิต / unit | text |  |  |
| unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| employee_repairorderID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_repairorderCode | String | varchar(64) | NO |  |  | ผู้รับเรื่อง / employee_repairorder | text |  |  |
| employee_repairorderName | String | varchar(64) | NO |  |  |  |  |  |  |
| employee_repairID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| employee_repairCode | String | varchar(64) | NO |  |  | ผู้รับผิดชอบ / employee_repair | text |  |  |
| employee_repairName | String | varchar(64) | NO |  |  |  |  |  |  |
| businesspartnerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businesspartnerCode | String | varchar(64) | NO |  |  | ผู้ที่ติดต่อ / businesspartner | text |  |  |
| businesspartnerName | String | varchar(64) | NO |  |  |  |  |  |  |
| ex_employee_repairID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| ex_employee_repairCode | String | varchar(64) | NO |  |  | ผู้รับผิดชอบภายนอก / ex_employee_repair | text |  |  |
| ex_employee_repairName | String | varchar(64) | NO |  |  |  |  |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(64) | NO |  |  | ชื่ออุปกรณ์ / assets | text |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `SECURITYACCESSKEY` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE jobticketjobticket_UIL(TXNO
)

### MaterialItem — `jobticketjobticketmaterialitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| quantity | Double | decimal(21,5) | NO | 0.00000 |  | ปริมาณ / quantity | eba_labelNumber2pR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคาต่อหน่วย / price_per_unit | eba_labelNumber2pR |  |  |
| amount | Double | decimal(21,5) | NO | 0.00000 |  | รวมค่าใช้จ่าย / amount | textNumber2p |  |  |
| vatrate | Integer | decimal(10,0) | NO | 0 |  | อัตราภาษีมูลค่าเพิ่ม(%) / vatrate | eba_labelNumberR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีมูลค่าเพิ่ม / vat_amount | eba_labelNumber2pR |  |  |
| net_amount_after_vat | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่ารวมภาษี / net_amount_after_vat | eba_labelNumber2pR |  |  |
| serialno | String | varchar(64) | NO |  |  | Serial No. / serialno | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | text |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รายการ / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |
| order_unitID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| order_unitCode | String | varchar(64) | NO |  |  | หน่วยนับ / order_unit | labelText |  |  |
| order_unitName | String | varchar(64) | NO |  |  |  |  |  |  |
| warehouseID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| warehouseCode | String | varchar(64) | NO |  |  | คลังสินค้า / warehouse | labelText |  |  |
| warehouseName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `JOBTICKETID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE JOBTICKET_UIL(JOBTICKETID
,DETAILORDERNO
) · UNIQUE PRIMARY(JOBTICKETID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Jobticketamount(){_setValue_From_Field('amount', _get_Summation_Field('amount','DeleteItemFormMaterialItem'));}

function Jobtickettotal_amount(){_setValue_From_Field('total_amount', _get_Summation_Field('net_amount_after_vat','DeleteItemFormMaterialItem'));}

function Jobticketvat(){_setValue_From_Field('vat', _get_Summation_Field('vat_amount','DeleteItemFormMaterialItem'));}

function JobticketMaterialItemJobticketMaterialItemamount(){_setValue_From_Field('amount', (_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0));}

function JobticketMaterialItemJobticketMaterialItemvat_amount(){_setValue_From_Field('vat_amount', (((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))*1.0)*(_getValue_From_Field('vatrate')*1.0)/100);}

function JobticketMaterialItemJobticketMaterialItemnet_amount_after_vat(){_setValue_From_Field('net_amount_after_vat', (((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))*1.0) + (((((_getValue_From_Field('quantity')*1.0)*(_getValue_From_Field('price_per_unit')*1.0))*1.0)*(_getValue_From_Field('vatrate')*1.0)/100)*1.0));}

function recal(field) {if(field=='all'){try {JobticketMaterialItemJobticketMaterialItemamount(); }catch(Exception){}try {JobticketMaterialItemJobticketMaterialItemnet_amount_after_vat(); }catch(Exception){}try {JobticketMaterialItemJobticketMaterialItemvat_amount(); }catch(Exception){}try {Jobticketvat(); }catch(Exception){}try {Jobtickettotal_amount(); }catch(Exception){}try {Jobticketamount(); }catch(Exception){}}if(field == 'DeleteItemFormMaterialItem.quantity'){JobticketMaterialItemJobticketMaterialItemamount();JobticketMaterialItemJobticketMaterialItemvat_amount();JobticketMaterialItemJobticketMaterialItemnet_amount_after_vat();Jobticketamount();Jobtickettotal_amount();Jobticketvat();}if(field == 'DeleteItemFormMaterialItem.price_per_unit'){JobticketMaterialItemJobticketMaterialItemamount();JobticketMaterialItemJobticketMaterialItemvat_amount();JobticketMaterialItemJobticketMaterialItemnet_amount_after_vat();Jobticketamount();Jobtickettotal_amount();Jobticketvat();}if(field == 'DeleteItemFormMaterialItem.vatrate'){JobticketMaterialItemJobticketMaterialItemvat_amount();JobticketMaterialItemJobticketMaterialItemnet_amount_after_vat();Jobtickettotal_amount();Jobticketvat();} 
 
 try { flushAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormMaterialItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

function recal(field) {if(field=='all'){try {JobticketMaterialItemJobticketMaterialItemamount(); }catch(Exception){}try {JobticketMaterialItemJobticketMaterialItemnet_amount_after_vat(); }catch(Exception){}try {JobticketMaterialItemJobticketMaterialItemvat_amount(); }catch(Exception){}}if(field == 'updateMaster.quantity'){JobticketMaterialItemJobticketMaterialItemamount();JobticketMaterialItemJobticketMaterialItemvat_amount();JobticketMaterialItemJobticketMaterialItemnet_amount_after_vat();}if(field == 'updateMaster.price_per_unit'){JobticketMaterialItemJobticketMaterialItemamount();JobticketMaterialItemJobticketMaterialItemvat_amount();JobticketMaterialItemJobticketMaterialItemnet_amount_after_vat();}if(field == 'updateMaster.vatrate'){JobticketMaterialItemJobticketMaterialItemvat_amount();JobticketMaterialItemJobticketMaterialItemnet_amount_after_vat();} 
 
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
business-documents type=Jobticket
  standard
    states
    task-list
  business-document name=Jobticket type=Jobticket version=1
    states
    validation enable=true end-date=unbound start-date=18/09/2013 suspend=false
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
  business-document name=JT type=JT version=1
    validation enable=true end-date=unbound start-date=18/09/2013 suspend=false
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
      attribute-member data-type=red.inf.jobticket.jobticket.JobticketModel
        attribute hiddentype=hide name=assetsID
        attribute hiddentype=hide name=assetsCode
        attribute hiddentype=hide name=assetsName
        attributes class-name=red.inf.jobticket.jobticket.JobticketMaterialItemModel name=MaterialItem
    init-attribute
      init-attribute-member businessdocument-from=WO data-type=red.inf.jobticket.jobticket.JobticketModel documenttype-from=Workorder inittype=one2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=new isGroup=false
        attribute data-from=caller data-to=caller data-type=java.lang.String isGroup=false
        attribute data-from=callback data-to=callback data-type=java.lang.String isGroup=false
        attribute data-from=calldate data-to=calldate data-type=java.sql.Date isGroup=false
        attribute data-to=calltime data-type=java.sql.Time isGroup=false process-expression=$M.{"calltime"}
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=priority_work data-to=priority_work data-type=java.lang.Integer isGroup=false
        attribute data-to=cause data-type=java.lang.String isGroup=false process-expression=($F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("cause")==null?"":$F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("cause"))
        attribute data-to=solution data-type=java.lang.String isGroup=false process-expression=($F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("solution")==null?"":$F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("solution"))
        attribute data-to=recommended data-type=java.lang.String isGroup=false process-expression=($F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("recommended")==null?"":$F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("recommended"))
        attribute data-to=expect_time data-type=java.lang.Integer isGroup=false process-expression=($F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("expect_time")==null?"":$F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("expect_time"))
        attribute data-from=other_remark data-to=problemlist_remark data-type=java.lang.String isGroup=false
        attribute data-to=status_repair data-type=java.lang.String default-value=Process isGroup=false
        attribute data-from=problemlistCode data-to=problemlistCode data-type=java.lang.String isGroup=false
        attribute data-from=problemlistName data-to=problemlistName data-type=java.lang.String isGroup=false
        attribute data-from=unitCode data-to=unitCode data-type=java.lang.String isGroup=false
        attribute data-from=unitName data-to=unitName data-type=java.lang.String isGroup=false
        attribute data-from=employee_repairorderCode data-to=employee_repairorderCode data-type=java.lang.String isGroup=false
        attribute data-from=employee_repairorderName data-to=employee_repairorderName data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=assetsCode data-to=assetsCode data-type=java.lang.String isGroup=false
        attribute data-from=assetsName data-to=assetsName data-type=java.lang.String isGroup=false
        init-attribute-display
          attribute caption=ผู้แจ้ง fieldname=caller
          attribute caption=เบอร์ติดต่อ fieldname=callback
          attribute caption=วันที่แจ้ง fieldname=calldate
          attribute caption=ปัญหา fieldname=problemlistName
          attribute caption=ผู้รับเรื่อง fieldname=employee_repairorderName
  business-document name=JTA type=JTA version=1
    validation enable=true end-date=unbound start-date=18/09/2013 suspend=false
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
      attribute-member data-type=red.inf.jobticket.jobticket.JobticketModel
        attribute hiddentype=hide name=unitID
        attribute hiddentype=hide name=unitCode
        attribute hiddentype=hide name=unitName
        attributes class-name=red.inf.jobticket.jobticket.JobticketMaterialItemModel name=MaterialItem
    init-attribute
      init-attribute-member businessdocument-from=WOA data-type=red.inf.jobticket.jobticket.JobticketModel documenttype-from=Workorder inittype=one2one item-from=Master
        attribute data-to=status data-type=java.lang.String default-value=new isGroup=false
        attribute data-from=caller data-to=caller data-type=java.lang.String isGroup=false
        attribute data-from=callback data-to=callback data-type=java.lang.String isGroup=false
        attribute data-from=calldate data-to=calldate data-type=java.sql.Date isGroup=false
        attribute data-to=calltime data-type=java.sql.Time isGroup=false process-expression=$M.{"calltime"}
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocdate data-type=java.sql.Date isGroup=false
        attribute data-from=priority_work data-to=priority_work data-type=java.lang.Integer isGroup=false
        attribute data-to=cause data-type=java.lang.String isGroup=false process-expression=($F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("cause")==null?"":$F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("cause"))
        attribute data-to=solution data-type=java.lang.String isGroup=false process-expression=($F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("solution")==null?"":$F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("solution"))
        attribute data-to=recommended data-type=java.lang.String isGroup=false process-expression=($F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("recommended")==null?"":$F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("recommended"))
        attribute data-to=expect_time data-type=java.lang.Integer isGroup=false process-expression=($F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("expect_time")==null?"":$F.{"ProblemlistFacade",$M.{"problemlistCode"}}.getProperty("expect_time"))
        attribute data-from=other_remark data-to=problemlist_remark data-type=java.lang.String isGroup=false
        attribute data-to=status_repair data-type=java.lang.String default-value=Process isGroup=false
        attribute data-from=problemlistCode data-to=problemlistCode data-type=java.lang.String isGroup=false
        attribute data-from=problemlistName data-to=problemlistName data-type=java.lang.String isGroup=false
        attribute data-from=unitCode data-to=unitCode data-type=java.lang.String isGroup=false
        attribute data-from=unitName data-to=unitName data-type=java.lang.String isGroup=false
        attribute data-from=employee_repairorderCode data-to=employee_repairorderCode data-type=java.lang.String isGroup=false
        attribute data-from=employee_repairorderName data-to=employee_repairorderName data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerCode data-to=businesspartnerCode data-type=java.lang.String isGroup=false
        attribute data-from=businesspartnerName data-to=businesspartnerName data-type=java.lang.String isGroup=false
        attribute data-from=assetsCode data-to=assetsCode data-type=java.lang.String isGroup=false
        attribute data-from=assetsName data-to=assetsName data-type=java.lang.String isGroup=false
        init-attribute-display
          attribute caption=ผู้แจ้ง fieldname=caller
          attribute caption=เบอร์ติดต่อ fieldname=callback
          attribute caption=วันที่แจ้ง fieldname=calldate
          attribute caption=ปัญหา fieldname=problemlistName
          attribute caption=ผู้รับเรื่อง fieldname=employee_repairorderName
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`PM_Create_Jobticket_From_WO`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

