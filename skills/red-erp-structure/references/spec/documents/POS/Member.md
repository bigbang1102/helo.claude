# Member — member / สมาชิก

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | MemberFacade |
| โมดูล | POS |
| ตารางหลัก | `membermember` (UAT ~2 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `membermember` (UAT ~2 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  | opt: status |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | เลขที่สมาชิก / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อสมาชิก / name | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| apply_date | Date | date | NO |  |  | วันที่-สมัคร / ต่ออายุ / apply_date | labelDate |  |  |
| expire_date | Date | date | NO |  |  | วันหมดอายุ / expire_date | textDate |  |  |
| image | String | varchar(64) | NO |  |  | รูปภาพ / image | upload |  | opt: calendar_apply_date |
| downloadimage | String | varchar(64) | NO |  |  | downloadรูปภาพ / image | downloadfromupload |  | opt: downloadimage |
| taxid_expire_date | Date | date | NO |  |  | วันที่หมดอายุบัตร / taxid_expire_date | labelDate |  |  |
| taxid | String | varchar(64) | NO |  |  | เลขประจำตัวผู้เสียภาษีอากร / taxid | text |  |  |
| phone | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์ / phone | text |  |  |
| mobile | String | varchar(64) | NO |  |  | เบอร์โทรศัพท์มือถือ / mobile | text |  |  |
| fax | String | varchar(64) | NO |  |  | แฟกซ์ / fax | text |  |  |
| email | String | varchar(64) | NO |  |  | email / email | text |  |  |
| address | String | text | NO |  |  | ที่อยู่ / address | textarea |  |  |
| zipcode | String | varchar(64) | NO |  |  | รหัสไปรษณีย์ / zipcode | text |  |  |
| city | String | varchar(64) | NO |  |  | จังหวัด / city | text |  |  |
| country | String | varchar(64) | NO |  |  | ประเทศ / country | text |  |  |
| updatetime | String | varchar(64) | NO |  |  | วันที่-อัพเดทข้อมุล / updatetime | text |  |  |
| percentage_member | Double | decimal(21,5) | NO | 0.00000 |  | % ส่วนลดสมาชิก / percentage_member | labelNumber2pR |  |  |
| facebook | String | varchar(64) | NO |  |  | facebook / facebook | text |  |  |
| lineid | String | varchar(64) | NO |  |  | lineid / lineid | text |  |  |
| twitter | String | varchar(64) | NO |  |  | twitter / twitter | text |  |  |
| instagram | String | varchar(64) | NO |  |  | instagram / instagram | text |  |  |
| sex | String | varchar(64) | NO |  |  | เพศ / sex | select |  | opt: sex |
| birthDate | Date | date | NO |  |  | วันเกิด / birthDate | textDate |  |  |
| income | String | varchar(64) | NO |  |  | รายได้ / income | select |  | opt: income |
| sendsms | String | varchar(64) | NO |  |  | ส่ง sms / sendsms | radio |  | opt: sendsms |
| sendemail | String | varchar(64) | NO |  |  | ส่ง email / sendemail | radio |  | opt: sendemail |
| regis_member | Date | date | NO |  |  | วันที่สมัคร / regis_member | textDate |  |  |
| collect_purchase | Double | decimal(21,5) | NO | 0.00000 |  | ยอดซื้อสะสม / collect_purchase | textNumber2p |  |  |
| collect_points | Double | decimal(21,5) | NO | 0.00000 |  | คะแนนสะสม / collect_points | textNumber2p |  |  |
| membertypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| membertypeCode | String | varchar(64) | NO |  | MUL | ประเภทสมาชิก / membertype | text |  |  |
| membertypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |
| countryID | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| countryCode | String | varchar(64) | YES |  |  | ประเทศ(อ้างอิง) / country | text |  |  |
| countryName | String | varchar(64) | YES |  |  |  |  |  |  |
| occupationID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| occupationCode | String | varchar(64) | NO |  |  | อาชีพ / occupation | text |  |  |
| occupationName | String | varchar(64) | NO |  |  |  |  |  |  |
| branchID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| branchCode | String | varchar(64) | NO |  |  | สาขาที่สมัคร / branch | text |  |  |
| branchName | String | varchar(64) | NO |  |  |  |  |  |  |
| cityID | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| cityCode | String | varchar(64) | YES |  |  | จังหวัด(อ้างอิง) / city | text |  |  |
| cityName | String | varchar(64) | YES |  |  |  |  |  |  |
| customergroupID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customergroupCode | String | varchar(64) | NO |  |  | กลุ่มลูกค้า / customergroup | text |  |  |
| customergroupName | String | varchar(64) | NO |  |  |  |  |  |  |
| maincustomerkeyID | Integer | decimal(10,0) | YES |  |  |  |  |  |  |
| maincustomerkeyCode | String | varchar(64) | YES |  |  | maincustomerkey / maincustomerkey | text |  |  |
| maincustomerkeyName | String | varchar(64) | YES |  |  |  |  |  |  |
| customerID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| customerCode | String | varchar(64) | NO |  |  | ลูกค้า (taxinvoiceinfo) / customer | text |  |  |
| customerName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50), `TIME_CHECKPOINTANDTYPE` timestamp, `MODIFIEDTIMESTAMP` timestamp, `TITLE` varchar(64), `FIRST_NAME_TH` varchar(64), `LAST_NAME_TH` varchar(64), `FIRST_NAME_EN` varchar(64), `LAST_NAME_EN` varchar(64), `IDCARDNO` varchar(64), `PASSPORTNO` varchar(64), `HOME_TEL` varchar(64), `WORK_TEL` varchar(64), `MEMBERDATE` date, `MAINCUSTOMERKEY` varchar(64)

index: UNIQUE PRIMARY(id
) · member_membertypecode(MEMBERTYPECODE
) · member_membertypeid(MEMBERTYPEID
) · member_timecheck(TIME_CHECKPOINTANDTYPE
) · UNIQUE membermember_UIL(CODE
)

### AvailableCouponItem — `membermemberavailablecouponitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงต้นทาง / flow_refdocno | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงต้นทาง / flow_refdoctype | labelText |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price_per_unit | eba_labelNumber2pR |  |  |
| redemption_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่แลก / redemption_date | eba_textDateTimeHMS |  |  |
| couponID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| couponCode | String | varchar(64) | NO |  |  | คูปอง / coupon | labelText |  |  |
| couponName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MEMBERID` decimal(10,0)

index: UNIQUE MEMBER_UIL(MEMBERID
,DETAILORDERNO
) · UNIQUE PRIMARY(MEMBERID
,DETAILORDERNO
) · idx_membermemberavailablecouponitem_couponid(COUPONID
)

### UsedCouponItem — `membermemberusedcouponitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงต้นทาง / flow_refdocno | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงต้นทาง / flow_refdoctype | labelText |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price_per_unit | eba_labelNumber2pR |  |  |
| redemption_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่แลก / redemption_date | eba_textDateTimeHMS |  |  |
| couponID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| couponCode | String | varchar(64) | NO |  |  | คูปอง / coupon | labelText |  |  |
| couponName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MEMBERID` decimal(10,0), `FLOW_REFDOCNO_USE` varchar(64), `FLOW_REFDOCTYPE_USE` varchar(64), `USETIME` timestamp

index: UNIQUE MEMBER_UIL(MEMBERID
,DETAILORDERNO
) · UNIQUE PRIMARY(MEMBERID
,DETAILORDERNO
) · idx_membermemberusedcouponitem_couponid(COUPONID
)

### ExpiredCouponItem — `membermemberexpiredcouponitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | ประเภทเอกสารอ้างอิงต้นทาง / flow_refdocno | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงต้นทาง / flow_refdoctype | labelText |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่อ้างอิงเอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| price_per_unit | Double | decimal(21,5) | NO | 0.00000 |  | ราคา / price_per_unit | eba_labelNumber2pR |  |  |
| redemption_date | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่แลก / redemption_date | eba_textDateTimeHMS |  |  |
| couponID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| couponCode | String | varchar(64) | NO |  |  | คูปอง / coupon | labelText |  |  |
| couponName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MEMBERID` decimal(10,0)

index: UNIQUE MEMBER_UIL(MEMBERID
,DETAILORDERNO
) · UNIQUE PRIMARY(MEMBERID
,DETAILORDERNO
) · idx_membermemberexpiredcouponitem_couponid(COUPONID
)

### PointEarnItem — `membermemberpointearnitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| processyear | Integer | decimal(10,0) | NO | 0 | MUL | ได้รับ(ปี) / processyear | eba_labelNumberR |  |  |
| processmonth | Integer | decimal(10,0) | NO | 0 | MUL | ได้รับ(เดือน) / processmonth | eba_labelNumberR |  |  |
| point | Double | decimal(21,5) | NO | 0.00000 |  | แต้ม / point | eba_labelNumber2pR |  |  |
| validyear | Integer | decimal(10,0) | NO | 0 | MUL | มีผลถึง(ปี) / validyear | eba_labelNumberR |  |  |
| validmonth | Integer | decimal(10,0) | NO | 0 | MUL | มีผลถึง(เดือน) / validmonth | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| refdocno | String | varchar(64) | NO |  |  | เลขที่อ้างอิง(ลดแต้ม) / refdocno | labelText |  |  |
| status | String | varchar(20) | NO |  | MUL | สถานะ / Status | labelText |  | opt: status |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MEMBERID` decimal(10,0)

index: UNIQUE MEMBER_UIL(MEMBERID
,DETAILORDERNO
) · UNIQUE PRIMARY(MEMBERID
,DETAILORDERNO
) · pointearn_processmonth(PROCESSMONTH
) · pointearn_processyear(PROCESSYEAR
) · pointearn_status(STATUS
) · pointearn_validmonth(VALIDMONTH
) · pointearn_validyear(VALIDYEAR
)

### MembertypeHistoryItem — `membermembermembertypehistoryitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| processyear | Integer | decimal(10,0) | NO | 0 |  | ได้รับ(ปี) / processyear | eba_labelNumberR |  |  |
| processmonth | Integer | decimal(10,0) | NO | 0 |  | ได้รับ(เดือน) / processmonth | eba_labelNumberR |  |  |
| validyear | Integer | decimal(10,0) | NO | 0 | MUL | มีผลถึง(ปี) / validyear | eba_labelNumberR |  |  |
| validmonth | Integer | decimal(10,0) | NO | 0 | MUL | มีผลถึง(เดือน) / validmonth | eba_labelNumberR |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | textarea |  |  |
| updatetime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | วันที่-อัพเดทข้อมุล / updatetime | text |  |  |
| membertypeID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| membertypeCode | String | varchar(64) | NO |  | MUL | ประเภทสมาชิก / membertype | text |  |  |
| membertypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `MEMBERID` decimal(10,0)

index: UNIQUE MEMBER_UIL(MEMBERID
,DETAILORDERNO
) · UNIQUE PRIMARY(MEMBERID
,DETAILORDERNO
) · historytype_membertypecode(MEMBERTYPECODE
) · historytype_membertypeid(MEMBERTYPEID
) · historytype_validmonth(VALIDMONTH
) · historytype_validyear(VALIDYEAR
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
business-documents type=Member
  standard
    states
    task-list
  business-document name=Member type=Member version=1
    states
    validation enable=true end-date=unbound start-date=17/10/2022 suspend=false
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
      init-attribute-member data-type=red.inf.member.member.MemberModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SD_INITIAL_MEMBER
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SD_INITIAL_MEMBER`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

