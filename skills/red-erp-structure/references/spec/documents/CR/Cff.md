# Cff — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | CffFacade |
| โมดูล | CR |
| ตารางหลัก | `cffcff` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `cffcff` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| activityID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / status | labelTextL |  |  |
| txType | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหต / Remark | text |  |  |
| isConfirm | Boolean | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| confirmBy | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| confirmTime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| isApprove | Boolean | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| approveBy | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| approveTime | Timestamp | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| fromdate | Date | (ไม่มีคอลัมน์) |  |  |  | ตั้งแต่วันที่ / fromdate | labelDate |  |  |
| todate | Date | (ไม่มีคอลัมน์) |  |  |  | ถึงวันที่ / todate | textDate |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| processtime | Timestamp | (ไม่มีคอลัมน์) |  |  |  | วันที่ประมวลผลล่าสุด / processtime | textDateTimeHMS |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| centerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| centerCode | String | (ไม่มีคอลัมน์) |  |  |  | center / center | text |  |  |
| centerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| transportID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| transportCode | String | (ไม่มีคอลัมน์) |  |  |  | transport / transport | text |  |  |
| transportName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CashindocItem — `cffcffcashindocitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| flow_refdocstatus | String | (ไม่มีคอลัมน์) |  |  |  | สถานะเอกสารอ้างอิง / flow_refdocstatus | labelText |  |  |
| refdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| processdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่รายการ / processdate | labelDate |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| amount | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| exchangerate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราแลกเปลี่ยน / exchangerate | eba_labelNumber5pR |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartnerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartnerCode | String | (ไม่มีคอลัมน์) |  |  |  | ลูกค้า / businesspartner | labelText |  |  |
| businesspartnerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyCode | String | (ไม่มีคอลัมน์) |  |  |  | สกุลเงิน / currency | labelText |  |  |
| currencyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CashoutdocItem — `cffcffcashoutdocitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| flow_refdocstatus | String | (ไม่มีคอลัมน์) |  |  |  | สถานะเอกสารอ้างอิง / flow_refdocstatus | labelText |  |  |
| refdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| processdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่รายการ / processdate | labelDate |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| amount | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| exchangerate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราแลกเปลี่ยน / exchangerate | eba_labelNumber5pR |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartnerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| businesspartnerCode | String | (ไม่มีคอลัมน์) |  |  |  | ลูกค้า / businesspartner | labelText |  |  |
| businesspartnerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyCode | String | (ไม่มีคอลัมน์) |  |  |  | สกุลเงิน / currency | labelText |  |  |
| currencyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CashindataItem — `cffcffcashindataitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| processdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่รายการ / processdate | labelDate |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| amount | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| exchangerate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราแลกเปลี่ยน / exchangerate | eba_labelNumber5pR |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| customerID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| customerCode | String | (ไม่มีคอลัมน์) |  |  |  | ลูกค้า / customer | labelText |  |  |
| customerName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyCode | String | (ไม่มีคอลัมน์) |  |  |  | สกุลเงิน / currency | labelText |  |  |
| currencyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### CashoutdataItem — `cffcffcashoutdataitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| processdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่รายการ / processdate | labelDate |  |  |
| description | String | (ไม่มีคอลัมน์) |  |  |  | รายละเอียด / description | text |  |  |
| amount | Double | (ไม่มีคอลัมน์) |  |  |  | จำนวนเงิน / amount | eba_labelNumber2pR |  |  |
| exchangerate | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราแลกเปลี่ยน / exchangerate | eba_labelNumber5pR |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vendorID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| vendorCode | String | (ไม่มีคอลัมน์) |  |  |  | ผู้ขาย / vendor | labelText |  |  |
| vendorName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyCode | String | (ไม่มีคอลัมน์) |  |  |  | สกุลเงิน / currency | labelText |  |  |
| currencyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### PlanDateItem — `cffcffplandateitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| dayofmonth | Integer | (ไม่มีคอลัมน์) |  |  |  | วันที่ / dayofmonth | eba_labelNumberR |  |  |
| dayofweek | Integer | (ไม่มีคอลัมน์) |  |  |  | วัน / dayofweek | select |  | opt: dayofweek |
| cashin_percent | Double | (ไม่มีคอลัมน์) |  |  |  | รายรับเปอร์เซ็นต์ / cashin_percent | eba_labelNumber5pR |  |  |
| cashin_amount | Double | (ไม่มีคอลัมน์) |  |  |  | รายรับจำนวน / cashin_amount | eba_labelNumber2pR |  |  |
| cashin_value | Double | (ไม่มีคอลัมน์) |  |  |  | รายรับ / cashin_value | eba_labelNumber2pR |  |  |
| cashout_percent | Double | (ไม่มีคอลัมน์) |  |  |  | รายจ่ายเปอร์เซ็นต์ / cashout_percent | eba_labelNumber5pR |  |  |
| cashout_amount | Double | (ไม่มีคอลัมน์) |  |  |  | รายจ่ายจำนวน / cashout_amount | eba_labelNumber2pR |  |  |
| cashout_value | Double | (ไม่มีคอลัมน์) |  |  |  | รายจ่าย / cashout_value | eba_labelNumber2pR |  |  |

### SourceDocItem — `cffcffsourcedocitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| flow_refdoctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | text |  |  |
| flow_refdocdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เอกสารอ้างอิง / flow_refdocdate | textDate |  |  |
| flow_refdocstatus | String | (ไม่มีคอลัมน์) |  |  |  | สถานะเอกสารอ้างอิง / flow_refdocstatus | labelText |  |  |
| remark | String | (ไม่มีคอลัมน์) |  |  |  | หมายเหต / Remark | text |  |  |
| cashflowconfigID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| cashflowconfigCode | String | (ไม่มีคอลัมน์) |  |  |  | Cash Flow Config / cashflowconfig | labelText |  |  |
| cashflowconfigName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### PlanItem — `cffcffplanitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| cashin_amount | Double | (ไม่มีคอลัมน์) |  |  |  | รายรับจำนวน / cashin_amount | eba_labelNumber2pR |  |  |
| cashout_amount | Double | (ไม่มีคอลัมน์) |  |  |  | รายจ่ายจำนวน / cashout_amount | eba_labelNumber2pR |  |  |
| exchangerae | Double | (ไม่มีคอลัมน์) |  |  |  | อัตราแลกเปลี่น / exchangerae | eba_labelNumber5pR |  |  |
| plan_doctype | String | (ไม่มีคอลัมน์) |  |  |  | ประเภทเอกสารอ้างอิง / plan_doctype | labelText |  |  |
| plan_docno | String | (ไม่มีคอลัมน์) |  |  |  | เลขที่เอกสารอ้างอิง / plan_docno | labelText |  |  |
| refdetailorderno | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่อ้างอิง / refdetailorderno | eba_labelNumberR |  |  |
| materialID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| materialCode | String | (ไม่มีคอลัมน์) |  |  |  | สินค้า / material | labelText |  |  |
| materialName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| currencyCode | String | (ไม่มีคอลัมน์) |  |  |  | สกุลเงิน / currency | labelText |  |  |
| currencyName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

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
- task: create, wait, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Cff
  standard
    states
    task-list
  business-document name=Cff type=Cff version=1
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

### `WEB-INF/jsp/cff/form/cff/cff/cffcff_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FROMDATE, TODATE, DESCRIPTION, PROCESSTIME, BCODE, BNAME, CCODE, CNAME, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,A.FROMDATE,A.TODATE,A.DESCRIPTION,A.PROCESSTIME,B.CODE AS BCODE,B.NAME AS BNAME,C.CODE AS CCODE,C.NAME AS CNAME,A.FLOW_REFDOCTYPE,A.FLOW_REFDOCNO,A.FLOW_REFDOCDATE FROM  cffcff A , transporttransport C, centercenter B WHERE  A.TRANSPORTID = C.ID AND  A.CENTERID = B.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/cff/form/cff/cff/cffcff_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FROMDATE, TODATE, DESCRIPTION, PROCESSTIME, BCODE, BNAME, CCODE, CNAME, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE
- query: เหมือน `WEB-INF/jsp/cff/form/cff/cff/cffcff_L.jrxml`

### `WEB-INF/jsp/cff/form/cff/cff/cffcffcashindataitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cffID  FROM  cffcffcashindataitem A , businesspartnerbusinesspartner C, materialmaterial B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.CUSTOMERID = C.ID AND  A.MATERIALID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/form/cff/cff/cffcffcashindataitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/form/cff/cff/cffcffcashindataitem_L.jrxml`

### `WEB-INF/jsp/cff/form/cff/cff/cffcffcashindocitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cffID  FROM  cffcffcashindocitem A , businesspartnerbusinesspartner C, materialmaterial B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.BUSINESSPARTNERID = C.ID AND  A.MATERIALID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/form/cff/cff/cffcffcashindocitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/form/cff/cff/cffcffcashindocitem_L.jrxml`

### `WEB-INF/jsp/cff/form/cff/cff/cffcffcashoutdataitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cffID  FROM  cffcffcashoutdataitem A , businesspartnerbusinesspartner C, materialmaterial B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.VENDORID = C.ID AND  A.MATERIALID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/form/cff/cff/cffcffcashoutdataitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/form/cff/cff/cffcffcashoutdataitem_L.jrxml`

### `WEB-INF/jsp/cff/form/cff/cff/cffcffcashoutdocitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cffID  FROM  cffcffcashoutdocitem A , businesspartnerbusinesspartner C, materialmaterial B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.BUSINESSPARTNERID = C.ID AND  A.MATERIALID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/form/cff/cff/cffcffcashoutdocitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/form/cff/cff/cffcffcashoutdocitem_L.jrxml`

### `WEB-INF/jsp/cff/form/cff/cff/cffcffplandateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cffID  FROM  cffcffplandateitem A  WHERE CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/form/cff/cff/cffcffplandateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/form/cff/cff/cffcffplandateitem_L.jrxml`

### `WEB-INF/jsp/cff/form/cff/cff/cffcffplanitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cffID  FROM  cffcffplanitem A , materialmaterial B, currencycurrency C WHERE  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/form/cff/cff/cffcffplanitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/form/cff/cff/cffcffplanitem_L.jrxml`

### `WEB-INF/jsp/cff/form/cff/cff/cffcffsourcedocitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.cffID  FROM  cffcffsourcedocitem A , cashflowconfigcashflowconfig B WHERE  A.CASHFLOWCONFIGID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/form/cff/cff/cffcffsourcedocitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/form/cff/cff/cffcffsourcedocitem_L.jrxml`

### `WEB-INF/jsp/cff/report/cff/cff/cffcff_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FROMDATE, TODATE, DESCRIPTION, PROCESSTIME, BCODE, BNAME, CCODE, CNAME, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE
- query: เหมือน `WEB-INF/jsp/cff/form/cff/cff/cffcff_L.jrxml`

### `WEB-INF/jsp/cff/report/cff/cff/cffcff_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, FROMDATE, TODATE, DESCRIPTION, PROCESSTIME, BCODE, BNAME, CCODE, CNAME, FLOW_REFDOCTYPE, FLOW_REFDOCNO, FLOW_REFDOCDATE
- query: เหมือน `WEB-INF/jsp/cff/form/cff/cff/cffcff_L.jrxml`

### `WEB-INF/jsp/cff/report/cff/cff/cffcffcashindataitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CFFID  FROM  cffcffcashindataitem A , businesspartnerbusinesspartner C, materialmaterial B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.CUSTOMERID = C.ID AND  A.MATERIALID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/report/cff/cff/cffcffcashindataitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/report/cff/cff/cffcffcashindataitem_L.jrxml`

### `WEB-INF/jsp/cff/report/cff/cff/cffcffcashindocitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CFFID  FROM  cffcffcashindocitem A , businesspartnerbusinesspartner C, materialmaterial B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.BUSINESSPARTNERID = C.ID AND  A.MATERIALID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/report/cff/cff/cffcffcashindocitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/report/cff/cff/cffcffcashindocitem_L.jrxml`

### `WEB-INF/jsp/cff/report/cff/cff/cffcffcashoutdataitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CFFID  FROM  cffcffcashoutdataitem A , businesspartnerbusinesspartner C, materialmaterial B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.VENDORID = C.ID AND  A.MATERIALID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/report/cff/cff/cffcffcashoutdataitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/report/cff/cff/cffcffcashoutdataitem_L.jrxml`

### `WEB-INF/jsp/cff/report/cff/cff/cffcffcashoutdocitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CFFID  FROM  cffcffcashoutdocitem A , businesspartnerbusinesspartner C, materialmaterial B, currencycurrency D WHERE  A.CURRENCYID = D.ID AND  A.BUSINESSPARTNERID = C.ID AND  A.MATERIALID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/report/cff/cff/cffcffcashoutdocitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/report/cff/cff/cffcffcashoutdocitem_L.jrxml`

### `WEB-INF/jsp/cff/report/cff/cff/cffcffplandateitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CFFID  FROM  cffcffplandateitem A  WHERE CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/report/cff/cff/cffcffplandateitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/report/cff/cff/cffcffplandateitem_L.jrxml`

### `WEB-INF/jsp/cff/report/cff/cff/cffcffplanitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CFFID  FROM  cffcffplanitem A , materialmaterial B, currencycurrency C WHERE  A.CURRENCYID = C.ID AND  A.MATERIALID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/report/cff/cff/cffcffplanitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/report/cff/cff/cffcffplanitem_L.jrxml`

### `WEB-INF/jsp/cff/report/cff/cff/cffcffsourcedocitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.CFFID  FROM  cffcffsourcedocitem A , cashflowconfigcashflowconfig B WHERE  A.CASHFLOWCONFIGID = B.ID AND CFFID=$P{masterid}
```

### `WEB-INF/jsp/cff/report/cff/cff/cffcffsourcedocitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/cff/report/cff/cff/cffcffsourcedocitem_L.jrxml`

