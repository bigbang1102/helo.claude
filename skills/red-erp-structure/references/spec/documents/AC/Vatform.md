# Vatform — AC-VatForm / ใบนำส่งภาษีมูลค่าเพิ่ม (VF)

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | VatformFacade |
| โมดูล | AC |
| ตารางหลัก | `vatformvatform` (UAT ~1 แถว) |
| รุ่นย่อย (businessdocumentextend) | VF,Vatform |
| ใช้ใน BP | GEN_AC_003 |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `vatformvatform` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  | MUL | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  | MUL | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  | MUL | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| submit_branch | String | varchar(64) | NO |  |  | ยื่นแบบแสดงรายการโดย | select |  | opt: submit_branch |
| isheadquarter | String | varchar(64) | NO |  |  | สำนักงานใหญ่ | radio |  | opt: isheadquarter |
| vat_year | Integer | decimal(10,0) | YES | 0 |  | ปีที่นำส่ง | labelNumberR | Y |  |
| vat_month | Integer | decimal(10,0) | YES | 0 |  | สำหรับเดือนภาษี | labelNumberR | Y |  |
| submittype | String | varchar(64) | NO |  |  | ประเภทการยื่น | labelTextL |  | opt: submittype |
| submitcount | Integer | decimal(10,0) | NO | 0 |  | ยื่นครั้งที่ | labelNumberR |  |  |
| vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีที่ต้องชำระเดือนนี้ | textNumber2p |  |  |
| open_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีที่ชำระเกินยกมา | textNumber2p |  |  |
| vat_netamount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีสุทธิ | textNumber2p |  |  |
| additional_amount | Double | decimal(21,5) | NO | 0.00000 |  | เงินเพิ่ม | textNumber2p |  |  |
| fee_amount | Double | decimal(21,5) | NO | 0.00000 |  | เบี้ยปรับ | textNumber2p |  |  |
| sale_netamount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายในเดือนนี้ | textNumber2p |  |  |
| sale_no_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายอัตราภาษีร้อยละ 0 | textNumber2p |  |  |
| sale_exempt_vat_amount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดขายที่ได้รับยกเว้นภาษี | textNumber2p |  |  |
| output_tax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีขายในเดือนนี้ | textNumber2p |  |  |
| purchase_netamount | Double | decimal(21,5) | NO | 0.00000 |  | ยอดซื้อที่มีสิทธินำซื้อ | textNumber2p |  |  |
| input_tax_amount | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีซื้อในเดือนนี้ | textNumber2p |  |  |
| internal_refdoctype | String | varchar(30) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน | text |  |  |
| internal_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน | text |  |  |
| external_refdoctype | String | varchar(30) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก | text |  |  |
| external_refdocno | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก | textDate |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร | textDateTimeHMS |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น | select |  | opt: init_type |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน | text |  |  |
| outputtax_refdoctype | String | varchar(64) | NO |  |  | ประเภทรายงานภาษีขาย | text |  |  |
| outputtax_refdocno | String | varchar(64) | NO |  |  | เลขที่รายงานภาษีขาย | labelTextL |  |  |
| inputtax_refdoctype | String | varchar(64) | NO |  |  | ประเภทรายงานภาษีซื้อ | text |  |  |
| inputtax_refdocno | String | varchar(64) | NO |  |  | เลขที่รายงานภาษีซื้อ | labelTextL |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| movementtypeCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการ / Code | labelTextL | Y |  |
| movementtypeName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการ / Name | labelTextL | Y |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ | text |  |  |
| createbyName | String | varchar(64) | NO |  | MUL |  |  |  |  |
| branchnoID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchnoCode | String | varchar(64) | NO |  |  | รหัสสาขาที่ / Code | labelTextL |  |  |
| branchnoName | String | varchar(64) | NO |  |  | ชื่อสาขาที่ / Name | labelTextL |  |  |
| vat_branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| vat_branchCode | String | varchar(64) | NO |  |  | สาขาจดทะเบียน | text |  |  |
| vat_branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | รหัสประเภทรายการย่อย / Code | labelTextL |  |  |
| document_categoryName | String | varchar(64) | NO |  |  | ชื่อประเภทรายการย่อย / Name | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp, `BRANCHNO` varchar(64)

index: UNIQUE PRIMARY(id
) · vatform_index_createbyname(CREATEBYNAME
) · vatform_index_status(STATUS
) · vatform_index_txdate(TXDATE
) · vatform_index_txtype(TXTYPE
) · UNIQUE vatformvatform_UIL(TXNO
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Vatform
  standard
    states
    task-list
  business-document name=Vatform type=Vatform version=1
    validation enable=true end-date=unbound start-date=19/06/2014 suspend=false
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
      init-attribute-member businessdocument-from=Inputtax data-type=red.inf.vatform.vatform.VatformModel documenttype-from=Inputtax inittype=many2one item-from=Master
        attribute data-from=vat_year data-to=vat_year data-type=java.lang.Integer isGroup=false
        attribute data-from=vat_month data-to=vat_month data-type=java.lang.Integer isGroup=false
        attribute data-from=txType data-to=inputtax_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=inputtax_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=netamount_before_vat data-to=purchase_netamount data-type=java.lang.Double isGroup=false
        attribute data-from=vat_amount data-to=input_tax_amount data-type=java.lang.Double isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Outputtax data-type=red.inf.vatform.vatform.VatformModel documenttype-from=Outputtax inittype=many2one item-from=Master
        attribute data-from=txType data-to=outputtax_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=outputtax_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=netamount_before_vat data-to=sale_netamount data-type=java.lang.Double isGroup=false
        attribute data-from=vat_amount data-to=output_tax_amount data-type=java.lang.Double isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.vatform.vatform.VatformModel
        attribute hiddentype=hide name=txDate
        attribute hiddentype=hide name=refDocNo
        attribute hiddentype=hide name=refDocDate
        attribute hiddentype=hide name=remark
        attribute hiddentype=hide name=outputtax_refdoctype
        attribute hiddentype=hide name=inputtax_refdoctype
        attribute hiddentype=hide name=securityaccesskey
  business-document name=VF type=VF version=1
    validation enable=true end-date=unbound start-date=19/06/2014 suspend=false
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
      init-attribute-member businessdocument-from=Inputtax data-type=red.inf.vatform.vatform.VatformModel documenttype-from=Inputtax inittype=many2one item-from=Master
        attribute data-from=vat_year data-to=vat_year data-type=java.lang.Integer isGroup=false
        attribute data-from=vat_month data-to=vat_month data-type=java.lang.Integer isGroup=false
        attribute data-from=txType data-to=inputtax_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=inputtax_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=netamount_before_vat data-to=purchase_netamount data-type=java.lang.Double isGroup=false
        attribute data-from=vat_amount data-to=input_tax_amount data-type=java.lang.Double isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=Outputtax data-type=red.inf.vatform.vatform.VatformModel documenttype-from=Outputtax inittype=many2one item-from=Master
        attribute data-from=txType data-to=outputtax_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=outputtax_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=netamount_before_vat data-to=sale_netamount data-type=java.lang.Double isGroup=false
        attribute data-from=vat_amount data-to=output_tax_amount data-type=java.lang.Double isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.vatform.vatform.VatformModel
        attribute hiddentype=hide name=securityaccesskey
    init-attribute
      init-attribute-member data-type=red.inf.vatform.vatform.VatformModel
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=outputtax_refdoctype data-type=java.lang.String default-value=OTX isGroup=false
        attribute data-to=inputtax_refdoctype data-type=java.lang.String default-value=ITX isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String default-value=VF-01 isGroup=false
        attribute data-to=movementtypeName data-type=java.lang.String default-value=แบบนำส่งภาษีมูลค่าเพิ่ม isGroup=false
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression="DT-VF-01"
```

