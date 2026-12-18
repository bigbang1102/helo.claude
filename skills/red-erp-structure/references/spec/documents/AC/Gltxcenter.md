# Gltxcenter — AC-GltxCenter / gltxcenter

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | GltxcenterFacade |
| โมดูล | AC |
| ตารางหลัก | `gltxcentergltxcenter` (UAT ~0 แถว) |
| รุ่นย่อย (businessdocumentextend) | Gltxcenter,Gltxcenter_Manual,Gltxcenter_N |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `gltxcentergltxcenter` (UAT ~0 แถว)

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
| remark | String | varchar(50) | NO |  |  | คำอธิบาย / remark | labelText |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | YES |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text | Y |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | YES |  |  | รหัสผู้ใช้งาน / user_owner | text | Y |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| fiscalyears | Integer | decimal(10,0) | NO | 0 |  | ปีภาษี / fiscalyear | textNumber |  |  |
| period | Integer | decimal(10,0) | NO | 0 |  | Period / period | textNumber |  |  |
| postingtype | String | varchar(64) | NO |  |  | ประเภทการลงบัญชี / postingtype | text |  |  |
| totaldr | Double | decimal(21,5) | NO | 0.00000 |  | Total Dr. / totaldr | textNumber2p |  |  |
| totalcr | Double | decimal(21,5) | NO | 0.00000 |  | Total Cr. / totalcr | textNumber2p |  |  |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| departmentID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| departmentCode | String | varchar(64) | NO |  |  | หน่วยงาน / department | text |  |  |
| departmentName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE gltxcentergltxcenter_UIL(TXNO
)

### CenterItem — `gltxcentergltxcentercenteritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| percentage | Double | decimal(21,5) | NO | 0.00000 |  | เปอร์เซ็นต์ / percentage | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | คำอธิบาย / remark | labelText |  |  |
| centerID | Integer | decimal(10,0) | NO | 0 |  |  |  | Y |  |
| centerCode | String | varchar(64) | NO |  |  | ข้อมูล Center / center | labelText | Y |  |
| centerName | String | varchar(64) | NO |  |  |  |  | Y |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXCENTERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTXCENTER_UIL(GLTXCENTERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXCENTERID
,DETAILORDERNO
)

### CentermanualItem — `gltxcentergltxcentercentermanualitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dramount | Double | decimal(21,5) | NO | 0.00000 |  | Debit / dramount | eba_labelNumber2pR |  |  |
| cramount | Double | decimal(21,5) | NO | 0.00000 |  | Credit / cramount | eba_labelNumber2pR |  |  |
| remark | String | varchar(64) | NO |  |  | คำอธิบาย / remark | labelText |  |  |
| centerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| centerCode | String | varchar(64) | NO |  |  | ข้อมูล Center / center | labelText | Y |  |
| centerName | String | varchar(64) | NO |  |  |  |  |  |  |
| glaccountID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| glaccountCode | String | varchar(64) | NO |  |  | รายการบัญชี / glaccount | labelText |  |  |
| glaccountName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXCENTERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTXCENTER_UIL(GLTXCENTERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXCENTERID
,DETAILORDERNO
)

### SubledgerItem — `gltxcentergltxcentersubledgeritem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| keyname | String | varchar(64) | NO |  |  | ชื่อข้อมูล / keyname | labelText |  |  |
| keyvalue | String | varchar(64) | NO |  |  | ค่าข้อมูล / keyvalue | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `GLTXCENTERID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE GLTXCENTER_UIL(GLTXCENTERID
,DETAILORDERNO
) · UNIQUE PRIMARY(GLTXCENTERID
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
business-documents type=Gltxcenter
  standard
    states
    task-list
  business-document name=Gltxcenter type=Gltxcenter version=1
    states
    validation enable=true end-date=unbound start-date=30/04/2009 suspend=false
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
  business-document name=Gltxcenter_Manual type=Gltxcenter_Manual version=1
    states
    validation enable=true end-date=unbound start-date=30/04/2009 suspend=false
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
  business-document name=Gltxcenter_N type=Gltxcenter_N version=1
    states
    validation enable=true end-date=unbound start-date=30/04/2009 suspend=false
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
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`F_58_05_01_LoadGltxcenter`, `F_58_05_02_Create_Gltxcenter_Reverse`, `F_58_06_CreateGltxcenter`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcenter_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, POSTINGDATE, BCODE, BNAME, FISCALYEAR, PERIOD, DEPSTATUS, POSTINGTYPE

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.FLOWREFDOCTYPE,A.FLOWREFDOCNO,A.FLOWREFDOCDATE,A.POSTINGDATE,B.CODE AS BCODE,B.NAME AS BNAME,A.FISCALYEAR,A.PERIOD,A.DEPSTATUS,A.POSTINGTYPE FROM  gltxcentergltxcenter A , centercenter B WHERE  A.CENTERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcenter_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, POSTINGDATE, BCODE, BNAME, FISCALYEAR, PERIOD, DEPSTATUS, POSTINGTYPE
- query: เหมือน `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcenter_L.jrxml`

### `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcenterglaccountitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.gltxcenterID  FROM  gltxcentergltxcenterglaccountitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND GLTXCENTERID=$P{masterid}
```

### `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcenterglaccountitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcenterglaccountitem_L.jrxml`

### `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcentersubledgeritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.gltxcenterID  FROM  gltxcentergltxcentersubledgeritem A  WHERE GLTXCENTERID=$P{masterid}
```

### `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcentersubledgeritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcentersubledgeritem_L.jrxml`

### `WEB-INF/jsp/gltxcenter/report/gltxcenter/gltxcenter/gltxcentergltxcenter_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, POSTINGDATE, BCODE, BNAME, FISCALYEAR, PERIOD, DEPSTATUS, POSTINGTYPE
- query: เหมือน `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcenter_L.jrxml`

### `WEB-INF/jsp/gltxcenter/report/gltxcenter/gltxcenter/gltxcentergltxcenter_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FLOWREFDOCTYPE, FLOWREFDOCNO, FLOWREFDOCDATE, POSTINGDATE, BCODE, BNAME, FISCALYEAR, PERIOD, DEPSTATUS, POSTINGTYPE
- query: เหมือน `WEB-INF/jsp/gltxcenter/form/gltxcenter/gltxcenter/gltxcentergltxcenter_L.jrxml`

### `WEB-INF/jsp/gltxcenter/report/gltxcenter/gltxcenter/gltxcentergltxcenterglaccountitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GLTXCENTERID  FROM  gltxcentergltxcenterglaccountitem A , glaccountglaccount B WHERE  A.GLACCOUNTID = B.ID AND GLTXCENTERID=$P{masterid}
```

### `WEB-INF/jsp/gltxcenter/report/gltxcenter/gltxcenter/gltxcentergltxcenterglaccountitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gltxcenter/report/gltxcenter/gltxcenter/gltxcentergltxcenterglaccountitem_L.jrxml`

### `WEB-INF/jsp/gltxcenter/report/gltxcenter/gltxcenter/gltxcentergltxcentersubledgeritem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.GLTXCENTERID  FROM  gltxcentergltxcentersubledgeritem A  WHERE GLTXCENTERID=$P{masterid}
```

### `WEB-INF/jsp/gltxcenter/report/gltxcenter/gltxcenter/gltxcentergltxcentersubledgeritem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/gltxcenter/report/gltxcenter/gltxcenter/gltxcentergltxcentersubledgeritem_L.jrxml`

