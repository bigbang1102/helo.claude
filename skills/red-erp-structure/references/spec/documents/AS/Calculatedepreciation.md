# Calculatedepreciation — calculatedepreciation / ประมวลผลคำนวณค่าเสื่อม

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | CalculatedepreciationFacade |
| โมดูล | AS |
| ตารางหลัก | `calculatedepreciationcalculatedepreciation` (UAT ~0 แถว) |
| ใช้ใน BP | AA_005_CalculateDepreciation |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `calculatedepreciationcalculatedepreciation` (UAT ~0 แถว)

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
| year | Integer | decimal(10,0) | NO | 0 |  | ปี / year | textNumber |  |  |
| month | Integer | decimal(10,0) | NO | 0 |  | เดือน / month | select |  | opt: month |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| flow_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายใน / internal_refdocdate | textDate |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| depreciationareaID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| depreciationareaCode | String | varchar(64) | NO |  |  | พื้นที่ค่าเสื่อมราคา / depreciationarea | text |  |  |
| depreciationareaName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE calculatedepreciationcalculatedepreciation_UIL(TXNO
)

### AssetItem — `calculatedepreciationcalculatedepreciationassetitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remark | String | varchar(64) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| assetsID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| assetsCode | String | varchar(64) | NO |  |  | สินทรัพย์ / assets | labelText |  |  |
| assetsName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CALCULATEDEPRECIATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CALCULATEDEPRECIATION_UIL(CALCULATEDEPRECIATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(CALCULATEDEPRECIATIONID
,DETAILORDERNO
)

### reminderItem — `calculatedepreciationcalculatedepreciationreminderitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| remind_date | Date | date | NO |  |  | วันที่แจ้งเตือน | labelDate |  |  |
| remind_time | Time | time | NO |  |  | เวลาแจ้งเตือน | eba_textTimeHMS |  |  |
| subject | String | varchar(64) | NO |  |  | ห้วข้อแจ้งเตือน | labelText |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด | labelText |  |  |
| status | String | varchar(64) | NO |  |  | สถานะ / status | labelTextL |  |  |
| recipientID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| recipientCode | String | varchar(64) | NO |  |  | แจ้งเตือน | labelText |  |  |
| recipientName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `CALCULATEDEPRECIATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE CALCULATEDEPRECIATION_UIL(CALCULATEDEPRECIATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(CALCULATEDEPRECIATIONID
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
business-documents type=Calculatedepreciation
  standard
    states
    task-list
  business-document name=Calculatedepreciation type=Calculatedepreciation version=1
    states
    validation enable=true end-date=unbound start-date=19/11/2013 suspend=false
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

`AA_P_001_Update_Calculatedepreciation`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/calculatedepreciation/form/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciation_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK FROM  calculatedepreciationcalculatedepreciation A , depreciationareadepreciationarea B WHERE  A.DEPRECIATIONAREAID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/calculatedepreciation/form/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciation_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/calculatedepreciation/form/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciation_L.jrxml`

### `WEB-INF/jsp/calculatedepreciation/form/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciationassetitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.calculatedepreciationID  FROM  calculatedepreciationcalculatedepreciationassetitem A , assetsassets B WHERE  A.ASSETSID = B.ID AND CALCULATEDEPRECIATIONID=$P{masterid}
```

### `WEB-INF/jsp/calculatedepreciation/form/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciationassetitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/calculatedepreciation/form/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciationassetitem_L.jrxml`

### `WEB-INF/jsp/calculatedepreciation/report/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciation_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/calculatedepreciation/form/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciation_L.jrxml`

### `WEB-INF/jsp/calculatedepreciation/report/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciation_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK
- query: เหมือน `WEB-INF/jsp/calculatedepreciation/form/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciation_L.jrxml`

### `WEB-INF/jsp/calculatedepreciation/report/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciationassetitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CALCULATEDEPRECIATIONID  FROM  calculatedepreciationcalculatedepreciationassetitem A , assetsassets B WHERE  A.ASSETSID = B.ID AND CALCULATEDEPRECIATIONID=$P{masterid}
```

### `WEB-INF/jsp/calculatedepreciation/report/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciationassetitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/calculatedepreciation/report/calculatedepreciation/calculatedepreciation/calculatedepreciationcalculatedepreciationassetitem_L.jrxml`

