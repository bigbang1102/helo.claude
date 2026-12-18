# Notification — notification / notification

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | NotificationFacade |
| โมดูล | PROJECT |
| ตารางหลัก | `notificationnotification` (UAT ~0 แถว) |
| ใช้ใน BP | GEN_MW_InternalJobRequest, GEN_MW_JobTrack |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `notificationnotification` (UAT ~0 แถว)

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
| sentfrom_name | String | varchar(64) | NO |  |  | ชื่อผู้ส่ง / sentfrom_name | labelTextL |  |  |
| sentfrom_email | String | varchar(64) | NO |  |  | อีเมล์ผู้ส่ง / sentfrom_email | text |  |  |
| sentfrom_mobile | String | varchar(64) | NO |  |  | เบอร์โทรผู้ส่ง / sentfrom_mobile | text |  |  |
| sentfrom_fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ผู้ส่ง / sentfrom_fax | text |  |  |
| sentfrom_url | String | varchar(64) | NO |  |  | URL ผู้ส่ง / sentfrom_url | text |  |  |
| sentfrom_other | String | varchar(64) | NO |  |  | ช่องทางอื่น ๆ ผู้ส่ง / sentfrom_other | text |  |  |
| sentto_name | String | varchar(64) | NO |  |  | ชื่อผู้รับ / sentto_name | labelTextL |  |  |
| sentto_email | String | varchar(64) | NO |  |  | อีเมล์ผู้รับ / sentto_email | text |  |  |
| sentto_mobile | String | varchar(64) | NO |  |  | เบอร์โทรผู้รับ / sentto_mobile | text |  |  |
| sentto_fax | String | varchar(64) | NO |  |  | เบอร์แฟกซ์ผู้รับ / sentto_fax | text |  |  |
| sentto_url | Date | date | NO |  |  | URL ผู้รับ / sentto_url | textDate |  |  |
| sentto_other | String | varchar(64) | NO |  |  | ช่องทางอื่น ๆ ผู้รับ / sentto_other | text |  |  |
| sentto_date | String | varchar(64) | NO |  |  | วันที่ต้องการส่ง / sentto_date | text |  |  |
| subject | String | varchar(64) | NO |  |  | หัวข้อ / subject | text |  |  |
| content | String | text | YES |  |  | เนื้อหา / content | text |  |  |
| sent_status | String | varchar(64) | NO |  |  | สถานะการส่ง / sent_status | labelTextL |  |  |
| sent_time | String | varchar(64) | NO |  |  | เวลาที่ส่งล่าสุด / sent_time | text |  |  |
| sent_count | Integer | decimal(10,0) | NO | 0 |  | จำนวนครั้งที่ส่ง / sent_count | textNumber |  |  |
| require_reply | String | varchar(64) | NO |  |  | ต้องการให้ตอบกลับ / require_reply | select |  | opt: require_reply |
| reply_todate | Date | date | NO |  |  | ตอบกลับภายในวันที่ / reply_todate | textDate |  |  |
| report_error | String | varchar(64) | NO |  |  | รายงานสถานะการส่ง / report_error | select |  | opt: report_error |
| retry_sent | String | varchar(64) | NO |  |  | ส่งซ้ำถ้าไม่สำเร็จ / retry_sent | select |  | opt: retry_sent |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิง / flow_refdocno | labelTextL |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(ID
) · UNIQUE notificationnotification_UIL(TXNO
)

### AttachfileItem — `notificationnotificationattachfileitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| content_attach | String | varchar(64) | NO |  |  | ชื่อไฟล์แนบ / content_attach | upload |  |  |
| description | String | varchar(64) | NO |  |  | คำอธิบาย / description | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `NOTIFICATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE NOTIFICATION_UIL(NOTIFICATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(NOTIFICATIONID
,DETAILORDERNO
)

### LogItem — `notificationnotificationlogitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| log_type | String | varchar(64) | NO |  |  | ประเภท / log_type | labelText |  |  |
| log_description | String | varchar(64) | NO |  |  | คำอธิบาย / log_description | labelText |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `NOTIFICATIONID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE NOTIFICATION_UIL(NOTIFICATIONID
,DETAILORDERNO
) · UNIQUE PRIMARY(NOTIFICATIONID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
function Notificationsentfrom_url(){_setValue_From_Field('sentfrom_url', _get_Summation_Field('amount','DeleteItemFormArmediumItem'));}

function recal(field) {if(field=='all'){try {Notificationsentfrom_url(); }catch(Exception){}}if(field == 'DeleteItemFormArmediumItem.amount'){Notificationsentfrom_url();} 
 
 try { flushAllField('DeleteItemFormArmediumItem'); } catch (Exception){ } 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('DeleteItemFormArmediumItem'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 validateConstain();
 viewConstain();;return true;}
 function validateConstain() {
}
 function viewConstain() {
}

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

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_MW_P_Notification_Create_From_InternalJobDelivery`, `GEN_MW_P_Notification_Create_From_InternalJobRequest`, `GEN_MW_P_Notification_Create_From_JobDelivery`, `GEN_MW_P_Notification_Create_From_JobRequest`, `GEN_MW_P_Notification_Create_From_JobSubmit`, `GEN_MW_P_Notify_InternalJobrequest`, `GEN_MW_P_Notify_JobRequest`, `GEN_MW_P_Notify_Jobform`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

