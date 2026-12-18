# Dunningprofile — -

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | DunningprofileFacade |
| โมดูล | FI |
| ตารางหลัก | `dunningprofiledunningprofile` (UAT ~- แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `dunningprofiledunningprofile` (UAT ~ไม่มีตาราง แถว)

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
| intervaltime | String | (ไม่มีคอลัมน์) |  |  |  | ช่วงข้อมูล / intervaltime | radio |  | opt: intervaltime |
| d_no | Integer | (ไม่มีคอลัมน์) |  |  |  | ทุกกี่วัน / d_no | textNumber |  |  |
| w_no | Integer | (ไม่มีคอลัมน์) |  |  |  | ทุกกี่อาทิตย์ / w_no | labelNumberR |  |  |
| w_day | String | (ไม่มีคอลัมน์) |  |  |  | w_day | radio |  | opt: w_day |
| m_pattern | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบ / m_pattern | radio |  | opt: m_pattern |
| m_date | String | (ไม่มีคอลัมน์) |  |  |  | วันที่ / m_date | select |  | opt: m_date |
| m_week | String | (ไม่มีคอลัมน์) |  |  |  | m_week | select |  | opt: m_week |
| m_day | String | (ไม่มีคอลัมน์) |  |  |  | วัน / m_day | select |  | opt: m_day |
| m_month2 | Integer | (ไม่มีคอลัมน์) |  |  |  | ทุกกี่เดือน / m_month2 | textNumber |  |  |
| y_month | String | (ไม่มีคอลัมน์) |  |  |  | เดือน / y_month | select |  | opt: y_month |
| y_date | String | (ไม่มีคอลัมน์) |  |  |  | วันที่ / y_date | select |  | opt: y_date |
| startdate | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่เริ่มต้น / startdate | textDate |  |  |
| p_enddate | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบวันสิ้นสุด / p_enddate | radio |  | opt: p_enddate |
| p_time | Integer | (ไม่มีคอลัมน์) |  |  |  | time / p_time | textNumber |  |  |
| p_stop | Date | (ไม่มีคอลัมน์) |  |  |  | หยุดวันที่ / p_stop | textDate |  |  |
| dunningconfiginvoice1ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfiginvoice1Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Invoice1 / dunningconfiginvoice1 | text |  |  |
| dunningconfiginvoice1Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfiginvoice2ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfiginvoice2Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Invoice2 / dunningconfiginvoice2 | text |  |  |
| dunningconfiginvoice2Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfiginvoice3ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfiginvoice3Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Invoice3 | text |  |  |
| dunningconfiginvoice3Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigrv1ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigrv1Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Rv1 / dunningconfigrv1 | text |  |  |
| dunningconfigrv1Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigrv2ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigrv2Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Rv2 / dunningconfigrv2 | text |  |  |
| dunningconfigrv2Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigrv3ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigrv3Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Rv3 / dunningconfigrv3 | text |  |  |
| dunningconfigrv3Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigsinv1ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigsinv1Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Sinv1 / dunningconfigsinv1 | text |  |  |
| dunningconfigsinv1Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigsinv2ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigsinv2Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Sinv2 / dunningconfigsinv2 | text |  |  |
| dunningconfigsinv2Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigsinv3ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigsinv3Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Sinv3 | text |  |  |
| dunningconfigsinv3Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigpv1ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigpv1Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Pv1 / dunningconfigpv1 | text |  |  |
| dunningconfigpv1Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigpv2ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigpv2Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Pv2 / dunningconfigpv2 | text |  |  |
| dunningconfigpv2Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigpv3ID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| dunningconfigpv3Code | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบสร้าง Pv3 / dunningconfigpv3 | text |  |  |
| dunningconfigpv3Name | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| installmenttypeID | Integer | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |
| installmenttypeCode | String | (ไม่มีคอลัมน์) |  |  |  | รูปแบบคำนวณค่างวด / installmenttype | text |  |  |
| installmenttypeName | String | (ไม่มีคอลัมน์) |  |  |  |  |  |  |  |

### DetailItem — `dunningprofiledunningprofiledetailitem` (UAT ~ไม่มีตาราง แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | (ไม่มีคอลัมน์) |  |  |  | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| date_run | Date | (ไม่มีคอลัมน์) |  |  |  | วันที่ run / date_run | labelDate |  |  |
| year_run | Integer | (ไม่มีคอลัมน์) |  |  |  | ปีที่ run / year_run | eba_labelNumberR |  |  |
| month_run | Integer | (ไม่มีคอลัมน์) |  |  |  | เดือนที่ run / month_run | select |  | opt: month_run |
| dayw_run | Integer | (ไม่มีคอลัมน์) |  |  |  | day of week run / dayw_run | select |  | opt: dayw_run |
| daym_run | Integer | (ไม่มีคอลัมน์) |  |  |  | day of month run / daym_run | select |  | opt: daym_run |
| status | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / status | labelTextL |  |  |
| currentstatus | String | (ไม่มีคอลัมน์) |  |  |  | สถานะ / currentstatus | labelText |  |  |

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
business-documents type=Dunningprofile
  standard
    states
    task-list
  business-document name=Dunningprofile type=Dunningprofile version=1
    states
    validation enable=true end-date=unbound start-date=14/11/2013 suspend=false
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

### `WEB-INF/jsp/dunningprofile/form/dunningprofile/dunningprofile/dunningprofiledunningprofile_L.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME, W_NO

```sql
SELECT A.ID ,A.TXNO,A.TXTYPE,A.REFDOCNO,A.REMARK,B.CODE AS BCODE,B.NAME AS BNAME,A.W_NO FROM  dunningprofiledunningprofile A , installmenttypeinstallmenttype B, dunningconfigdunningconfig C, dunningconfigdunningconfig D, dunningconfigdunningconfig K, dunningconfigdunningconfig H, dunningconfigdunningconfig L, dunningconfigdunningconfig G, dunningconfigdunningconfig I, dunningconfigdunningconfig M, dunningconfigdunningconfig F, dunningconfigdunningconfig J, dunningconfigdunningconfig N, dunningconfigdunningconfig E WHERE  A.DUNNINGCONFIGINVOICE2ID = D.ID AND  A.DUNNINGCONFIGSINV3ID = K.ID AND  A.DUNNINGCONFIGRV3ID = H.ID AND  A.DUNNINGCONFIGINVOICE1ID = C.ID AND  A.INSTALLMENTTYPEID = B.ID AND  A.DUNNINGCONFIGPV1ID = L.ID AND  A.DUNNINGCONFIGRV2ID = G.ID AND  A.DUNNINGCONFIGSINV1ID = I.ID AND  A.DUNNINGCONFIGPV2ID = M.ID AND  A.DUNNINGCONFIGRV1ID = F.ID AND  A.DUNNINGCONFIGSINV2ID = J.ID AND  A.DUNNINGCONFIGPV3ID = N.ID AND  A.DUNNINGCONFIGINVOICE3ID = E.ID AND  $P!{ExternalWhereClause} ORDER BY $P!{ExternalOrderByClause}
```

### `WEB-INF/jsp/dunningprofile/form/dunningprofile/dunningprofile/dunningprofiledunningprofile_P.jrxml`

- parameters: companyName, reportName, reportCode, ExternalWhereClause, ExternalOrderByClause
- fields: ID, TXNO, TXTYPE, REFDOCNO, REMARK, BCODE, BNAME, W_NO
- query: เหมือน `WEB-INF/jsp/dunningprofile/form/dunningprofile/dunningprofile/dunningprofiledunningprofile_L.jrxml`

### `WEB-INF/jsp/dunningprofile/form/dunningprofile/dunningprofile/dunningprofiledunningprofiledetailitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.dunningprofileID  FROM  dunningprofiledunningprofiledetailitem A  WHERE DUNNINGPROFILEID=$P{masterid}
```

### `WEB-INF/jsp/dunningprofile/form/dunningprofile/dunningprofile/dunningprofiledunningprofiledetailitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dunningprofile/form/dunningprofile/dunningprofile/dunningprofiledunningprofiledetailitem_L.jrxml`

### `WEB-INF/jsp/dunningprofile/report/dunningprofile/dunningprofile/dunningprofiledunningprofiledetailitem_L.jrxml`

- parameters: masterid
- fields: 

```sql
SELECT A.DUNNINGPROFILEID  FROM  dunningprofiledunningprofiledetailitem A  WHERE DUNNINGPROFILEID=$P{masterid}
```

### `WEB-INF/jsp/dunningprofile/report/dunningprofile/dunningprofile/dunningprofiledunningprofiledetailitem_P.jrxml`

- parameters: masterid
- fields: 
- query: เหมือน `WEB-INF/jsp/dunningprofile/report/dunningprofile/dunningprofile/dunningprofiledunningprofiledetailitem_L.jrxml`

