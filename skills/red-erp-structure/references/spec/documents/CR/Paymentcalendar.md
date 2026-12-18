# Paymentcalendar — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | PaymentcalendarFacade |
| โมดูล | CR |
| ตารางหลัก | `paymentcalendarpaymentcalendar` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `paymentcalendarpaymentcalendar` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | (ไม่มีคอลัมน์) |  |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | (ไม่มีคอลัมน์) |  |  |  | ปีทำการ / code | labelTextLH | Y | opt: code |
| name | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / name | labelTextL | Y |  |

### PaymentDateItem — `paymentcalendarpaymentcalendarpaymentdateitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| billingdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่รับวางบิล / billingdate | labelDate |  |  |
| paymentdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่จ่ายเงิน / paymentdate | labelDate |  |  |
| bastlinedate | String | (ไม่มีคอลัมน์) |  |  |  | วันที่นับวางบิล / bastlinedate | select |  | opt: bastlinedate |
| remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหตุ / remark | labelText |  |  |
| termofpaymentkeyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| termofpaymentkeyCode | String | (ไม่มีคอลัมน์) |  |  |  | เงื่อนไขการรับวางบิล / termofpaymentkey | labelText |  |  |
| termofpaymentkeyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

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
business-documents type=Paymentcalendar
  standard
    states
    task-list
  business-document name=Paymentcalendar type=Paymentcalendar version=1
    states
    validation enable=true end-date=unbound start-date=06/11/2013 suspend=false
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

### `WEB-INF/jsp/paymentcalendar/form/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendar_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME

```sql
SELECT A.ID ,A.CODE,A.NAME FROM  paymentcalendarpaymentcalendar A  WHERE $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/paymentcalendar/form/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendar_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/paymentcalendar/form/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendar_L.jrxml`

### `WEB-INF/jsp/paymentcalendar/form/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendarpaymentdateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.paymentcalendarID  FROM  paymentcalendarpaymentcalendarpaymentdateitem A , termofpaymentkeytermofpaymentkey B WHERE  A.TERMOFPAYMENTKEYID = B.ID AND PAYMENTCALENDARID=$P{masterid}
```

### `WEB-INF/jsp/paymentcalendar/form/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendarpaymentdateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/paymentcalendar/form/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendarpaymentdateitem_L.jrxml`

### `WEB-INF/jsp/paymentcalendar/report/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendar_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/paymentcalendar/form/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendar_L.jrxml`

### `WEB-INF/jsp/paymentcalendar/report/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendar_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, CODE, NAME
- query: เหมือน `WEB-INF/jsp/paymentcalendar/form/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendar_L.jrxml`

### `WEB-INF/jsp/paymentcalendar/report/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendarpaymentdateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.PAYMENTCALENDARID  FROM  paymentcalendarpaymentcalendarpaymentdateitem A , termofpaymentkeytermofpaymentkey B WHERE  A.TERMOFPAYMENTKEYID = B.ID AND PAYMENTCALENDARID=$P{masterid}
```

### `WEB-INF/jsp/paymentcalendar/report/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendarpaymentdateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/paymentcalendar/report/paymentcalendar/paymentcalendar/paymentcalendarpaymentcalendarpaymentdateitem_L.jrxml`

