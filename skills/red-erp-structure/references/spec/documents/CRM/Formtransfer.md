# Formtransfer — formtransfer / โอนข้อมูลลูกค้า

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | FormtransferFacade |
| โมดูล | CRM |
| ตารางหลัก | `formtransferformtransfer` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | CT,CUS_TRANS,Formtransfer |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `formtransferformtransfer` (UAT ~0 แถว)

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
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง | text |  |  |
| customerinterID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerinterCode | String | varchar(64) | NO |  |  | รหัสลูกค้า / Code | labelTextL |  |  |
| customerinterName | String | varchar(64) | NO |  |  | ชื่อลูกค้า / Name | labelTextL |  |  |
| old_cus_csID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| old_cus_csCode | String | varchar(64) | NO |  |  | รหัสCS ปัจจุบัน / Code | labelTextL |  |  |
| old_cus_csName | String | varchar(64) | NO |  |  | ชื่อCS ปัจจุบัน / Name | labelTextL |  |  |
| cus_csID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| cus_csCode | String | varchar(64) | NO |  |  | รหัสCS ที่ต้องดูแลแทน / Code | labelTextL | Y |  |
| cus_csName | String | varchar(64) | NO |  |  | ชื่อCS ที่ต้องดูแลแทน / Name | labelTextL |  |  |
| transfer_byID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| transfer_byCode | String | varchar(64) | NO |  |  | ผู้โอนข้อมูล | text |  |  |
| transfer_byName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE formtransferformtransfer_UIL(TXNO
)

### AttachItem — `formtransferformtransferattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `FORMTRANSFERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE FORMTRANSFER_UIL(FORMTRANSFERID
,DETAILORDERNO
) · UNIQUE PRIMARY(FORMTRANSFERID
,DETAILORDERNO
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
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Formtransfer
  standard
    states
    task-list
  business-document name=Formtransfer type=Formtransfer version=1
    states
    validation enable=true end-date=unbound start-date=05/11/2014 suspend=false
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
  business-document name=CUS_TRANS type=CUS_TRANS version=1
    validation enable=true end-date=unbound start-date=05/11/2014 suspend=false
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
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.formtransfer.formtransfer.FormtransferModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
        attribute data-to=customerinterCode data-type=java.lang.String isGroup=false process-expression=$M.getString("cus_code")
        attribute data-to=customerinterName data-type=java.lang.String isGroup=false process-expression=$M.getString("cus_name")
        attribute data-to=old_cus_csCode data-type=java.lang.String isGroup=false process-expression=$M.getString("cus_csCode")
        attribute data-to=old_cus_csName data-type=java.lang.String isGroup=false process-expression=$M.getString("cus_csName")
        attribute data-to=transfer_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=transfer_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSTRANS_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    states
    hidden
      attribute-member data-type=red.inf.formtransfer.formtransfer.FormtransferModel
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=transfer_byID
        attribute hiddentype=hide name=transfer_byCode
        attribute hiddentype=hide name=transfer_byName
        attributes class-name=red.inf.formtransfer.formtransfer.FormtransferAttachItemModel name=AttachItem
  business-document name=CT type=CT version=1
    validation enable=true end-date=unbound start-date=05/11/2014 suspend=false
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
      init-attribute-member businessdocument-from=CUS_FORM data-type=red.inf.formtransfer.formtransfer.FormtransferModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.getString("txType")
        attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.getString("txNo")
        attribute data-to=customerinterCode data-type=java.lang.String isGroup=false process-expression=$M.getString("cus_code")
        attribute data-to=customerinterName data-type=java.lang.String isGroup=false process-expression=$M.getString("cus_name")
        attribute data-to=old_cus_csCode data-type=java.lang.String isGroup=false process-expression=$M.getString("cus_csCode")
        attribute data-to=old_cus_csName data-type=java.lang.String isGroup=false process-expression=$M.getString("cus_csName")
        attribute data-to=transfer_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=transfer_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSTRANS_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
    states
    hidden
      attribute-member data-type=red.inf.formtransfer.formtransfer.FormtransferModel
        attribute hiddentype=hide name=flow_refdoctype
        attribute hiddentype=hide name=flow_refdocno
        attribute hiddentype=hide name=transfer_byID
        attribute hiddentype=hide name=transfer_byCode
        attribute hiddentype=hide name=transfer_byName
        attributes class-name=red.inf.formtransfer.formtransfer.FormtransferAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=CS data-type=red.inf.formtransfer.formtransfer.FormtransferModel documenttype-from=Formcustomer inittype=one2many item-from=Master
        attribute data-from=txNo data-to=refDocNo data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=cus_code data-to=customerinterCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_name data-to=customerinterName data-type=java.lang.String isGroup=false
        attribute data-from=cus_sale_conCode data-to=old_cus_csCode data-type=java.lang.String isGroup=false
        attribute data-from=cus_sale_conName data-to=old_cus_csName data-type=java.lang.String isGroup=false
        attribute data-to=transfer_byCode data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")
        attribute data-to=transfer_byName data-type=java.lang.String isGroup=false process-expression=$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("name")
        predefine-mappings
          predefine-mapping ⇒ CRM_TRACK_P_CUSTRANS_Initial_From_CUSFORM
        init-attribute-display
          attribute caption=ชื่อลูกค้า fieldname=cus_name
          attribute caption=ประเทศ fieldname=cus_county
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`CRM_TRACK_P_CUSTRANS_Initial_From_CUSFORM`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

