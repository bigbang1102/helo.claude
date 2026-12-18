# Cashflowconfig — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | CashflowconfigFacade |
| โมดูล | AC |
| ตารางหลัก | `cashflowconfigcashflowconfig` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `cashflowconfigcashflowconfig` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | รหัสรูปแบบ / code | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | ชื่อรูปแบบ / name | labelTextL | Y |  |
| processyear | Integer | (ไม่มีคอลัมน์) |  |  |  | ปี / description | labelNumberR |  |  |
| processmonth | Integer | (ไม่มีคอลัมน์) |  |  |  | เดือน / processyear | labelNumberR |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / processmonth | text |  |  |
| creditterm | Integer | (ไม่มีคอลัมน์) |  |  |  | เครดิตเทอม / creditterm | textNumber |  |  |
| isactive | String | (ไม่มีคอลัมน์) |  |  |  | ใช้งาน / isactive | select |  | opt: isactive |
| paymentconditionID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| paymentconditionCode | String | (ไม่มีคอลัมน์) |  |  |  | เงื่อนไขการชำระเงิน / paymentcondition | text |  |  |
| paymentconditionName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CashinformatItem — `cashflowconfigcashflowconfigcashinformatitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| businessdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสาร / businessdoctype | labelText |  |  |
| plan | String | (ไม่มีคอลัมน์) |  |  |  | ค่าประมาณการ / plan | labelText |  |  |
| actual | String | (ไม่มีคอลัมน์) |  |  |  | ค่าข้อมูลจริง / actual | labelText |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / processmonth | text |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CashoutformatItem — `cashflowconfigcashflowconfigcashoutformatitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| businessdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสาร / businessdoctype | labelText |  |  |
| plan | String | (ไม่มีคอลัมน์) |  |  |  | ค่าประมาณการ / plan | labelText |  |  |
| actual | String | (ไม่มีคอลัมน์) |  |  |  | ค่าข้อมูลจริง / actual | labelText |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / processmonth | text |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CashindataItem — `cashflowconfigcashflowconfigcashindataitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditterm | Integer | (ไม่มีคอลัมน์) |  |  |  | เครดิตเทอม / creditterm | textNumber |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / processmonth | text |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartnerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartnerCode | String | (ไม่มีคอลัมน์) |  |  |  | ลูกค้า / customer | labelText |  |  |
| businesspartnerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| paymentconditionID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| paymentconditionCode | String | (ไม่มีคอลัมน์) |  |  |  | เงื่อนไขการชำระเงิน / paymentcondition | text |  |  |
| paymentconditionName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CashoutdataItem — `cashflowconfigcashflowconfigcashoutdataitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| creditterm | Integer | (ไม่มีคอลัมน์) |  |  |  | เครดิตเทอม / creditterm | textNumber |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / processmonth | text |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartnerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartnerCode | String | (ไม่มีคอลัมน์) |  |  |  | ลูกค้า / customer | labelText |  |  |
| businesspartnerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| paymentconditionID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| paymentconditionCode | String | (ไม่มีคอลัมน์) |  |  |  | เงื่อนไขการชำระเงิน / paymentcondition | text |  |  |
| paymentconditionName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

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
business-documents type=Cashflowconfig
  standard
    states
    task-list
  business-document name=Cashflowconfig type=Cashflowconfig version=1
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

## แบบฟอร์มพิมพ์ (jrxml)

### `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfig_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PROCESSYEAR, PROCESSMONTH, BCODE, BNAME, CREDITTERM, ISACTIVE

```sql
SELECT A.ID ,A.CODE,A.NAME,A.PROCESSYEAR,A.PROCESSMONTH,B.CODE AS BCODE,B.NAME AS BNAME,A.CREDITTERM,A.ISACTIVE FROM  cashflowconfigcashflowconfig A , sopmilestonesopmilestone B WHERE  A.PAYMENTCONDITIONID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfig_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PROCESSYEAR, PROCESSMONTH, BCODE, BNAME, CREDITTERM, ISACTIVE
- query: เหมือน `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfig_L.jrxml`

### `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashindataitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cashflowconfigID  FROM  cashflowconfigcashflowconfigcashindataitem A , businesspartnerbusinesspartner C, materialmaterial B, sopmilestonesopmilestone D WHERE  A.PAYMENTCONDITIONID = D.ID AND  A.BUSINESSPARTNERID = C.ID AND  A.MATERIALID = B.ID AND CASHFLOWCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashindataitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashindataitem_L.jrxml`

### `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashinformatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cashflowconfigID  FROM  cashflowconfigcashflowconfigcashinformatitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND CASHFLOWCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashinformatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashinformatitem_L.jrxml`

### `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutdataitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cashflowconfigID  FROM  cashflowconfigcashflowconfigcashoutdataitem A , businesspartnerbusinesspartner C, materialmaterial B, sopmilestonesopmilestone D WHERE  A.PAYMENTCONDITIONID = D.ID AND  A.BUSINESSPARTNERID = C.ID AND  A.MATERIALID = B.ID AND CASHFLOWCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutdataitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutdataitem_L.jrxml`

### `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutformatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cashflowconfigID  FROM  cashflowconfigcashflowconfigcashoutformatitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND CASHFLOWCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutformatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutformatitem_L.jrxml`

### `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfig_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PROCESSYEAR, PROCESSMONTH, BCODE, BNAME, CREDITTERM, ISACTIVE
- query: เหมือน `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfig_L.jrxml`

### `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfig_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME, PROCESSYEAR, PROCESSMONTH, BCODE, BNAME, CREDITTERM, ISACTIVE
- query: เหมือน `WEB-INF/jsp/cashflowconfig/form/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfig_L.jrxml`

### `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashindataitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CASHFLOWCONFIGID  FROM  cashflowconfigcashflowconfigcashindataitem A , businesspartnerbusinesspartner C, materialmaterial B, sopmilestonesopmilestone D WHERE  A.PAYMENTCONDITIONID = D.ID AND  A.BUSINESSPARTNERID = C.ID AND  A.MATERIALID = B.ID AND CASHFLOWCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashindataitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashindataitem_L.jrxml`

### `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashinformatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CASHFLOWCONFIGID  FROM  cashflowconfigcashflowconfigcashinformatitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND CASHFLOWCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashinformatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashinformatitem_L.jrxml`

### `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutdataitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CASHFLOWCONFIGID  FROM  cashflowconfigcashflowconfigcashoutdataitem A , businesspartnerbusinesspartner C, materialmaterial B, sopmilestonesopmilestone D WHERE  A.PAYMENTCONDITIONID = D.ID AND  A.BUSINESSPARTNERID = C.ID AND  A.MATERIALID = B.ID AND CASHFLOWCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutdataitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutdataitem_L.jrxml`

### `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutformatitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CASHFLOWCONFIGID  FROM  cashflowconfigcashflowconfigcashoutformatitem A , materialmaterial B WHERE  A.MATERIALID = B.ID AND CASHFLOWCONFIGID=$P{masterid}
```

### `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutformatitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cashflowconfig/report/cashflowconfig/cashflowconfig/cashflowconfigcashflowconfigcashoutformatitem_L.jrxml`

