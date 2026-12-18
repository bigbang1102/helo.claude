# Satisfaction — แบบสำรวจความพึงพอใจ / แบบสำรวจความพึงพอใจ

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | SatisfactionFacade |
| โมดูล | CRM |
| ตารางหลัก | `satisfactionsatisfaction` (UAT ~6 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `satisfactionsatisfaction` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัสแบบสำรวจ / name | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อแบบสำรวจ / usagestatus | labelTextL | Y |  |
| usagestatus | String | varchar(64) | NO |  |  | สถานะการใช้งาน / usagestatus | labelTextL |  | opt: usagestatus |
| customer_gender | String | varchar(64) | NO |  |  | 1. เพศ / customer_gender | select |  | opt: customer_gender |
| customer_age | String | varchar(64) | NO |  |  | 2. อายุ / customer_age | select |  | opt: customer_age |
| customer_status | String | varchar(64) | NO |  |  | 3. สถานภาพ / customer_status | select |  | opt: customer_status |
| customer_status_other | String | varchar(64) | NO |  |  | โปรดระบุ / customer_status_other | text |  |  |
| customer_country | String | varchar(64) | NO |  |  | 4. ปัจจุบันท่านพักอาศัยอยู่ในประเทศ / customer_country | text |  |  |
| customer_job | String | varchar(64) | NO |  |  | 5. อาชีพ / customer_job | text |  |  |
| customer_marketing_channel_1 | Boolean | char(1) | NO | N |  | <b>ท่านรู้จักสินเชื่อโครงการบ้าน ธอส. <br>เพื่อคนไทยในต่างประเทศจากสื่อใด</b><br>จากสื่อประชาสัมพันธ์/Facebook / customer_marketing_channel_1 | boolean |  |  |
| customer_marketing_channel_2 | Boolean | char(1) | NO | N |  | จากเว็บไซด์ของธนาคาร / customer_marketing_channel_2 | boolean |  |  |
| customer_marketing_channel_3 | Boolean | char(1) | NO | N |  | โฆษณาจากวิทยุ/โทรทัศน์ / customer_marketing_channel_3 | boolean |  |  |
| customer_marketing_channel_4 | Boolean | char(1) | NO | N |  | เพื่อนหรือบุคคลที่รู้จักแนะนำ / customer_marketing_channel_4 | boolean |  |  |
| customer_marketing_channel_5 | Boolean | char(1) | NO | N |  | พนักงานธนาคารแนะนำ / customer_marketing_channel_5 | boolean |  |  |
| customer_marketing_channel_6 | Boolean | char(1) | NO | N |  | จากสื่อประชาสัมพันธ์ของตัวแทนธนาคาร / customer_marketing_channel_6 | boolean |  |  |
| customer_marketing_channel_7 | Boolean | char(1) | NO | N |  | อื่นๆ / customer_marketing_channel_7 | boolean |  |  |
| customer_marketing_other | String | text | NO |  |  | โปรดระบุ / customer_marketing_other | textarea |  |  |
| customer_reason_1 | Boolean | char(1) | NO | N |  | <b>เหตุผลที่ท่านเลือกใช้บริการสินเชื่อโครงการบ้าน<br>ธอส.เพื่อคนไทยในต่างประเทศ ผ่านตัวแทนธนาคาร</b><br>สะดวกในการติดต่อขอสินเชื่อ / customer_reason_1 | boolean |  |  |
| customer_reason_2 | Boolean | char(1) | NO | N |  | ให้คำปรึกษาดี และสะดวกรวดเร็ว / customer_reason_2 | boolean |  |  |
| customer_reason_3 | Boolean | char(1) | NO | N |  | ให้คำแนะนำได้ถูกต้องชัดเจน / customer_reason_3 | boolean |  |  |
| customer_reason_4 | Boolean | char(1) | NO | N |  | มีความน่าเชื่อถือ / customer_reason_4 | boolean |  |  |
| customer_reason_5 | Boolean | char(1) | NO | N |  | มีบริการอย่างครบวงจร / customer_reason_5 | boolean |  |  |
| customer_reason_6 | Boolean | char(1) | NO | N |  | อื่นๆ / customer_reason_6 | boolean |  |  |
| customer_reason_other | String | text | NO |  |  | โปรดระบุ / customer_reason_other | textarea |  |  |
| satisfaction_suggestion | Integer | decimal(10,0) | NO | 0 |  | ให้คำแนะนำด้านสินเชื่อเบื้องต้นได้ถูกต้อง และชัดเจน / satisfaction_suggestion | select |  | opt: satisfaction_suggestion |
| satisfaction_marketing | Integer | decimal(10,0) | NO | 0 |  | มีสื่อประชาสัมพันธ์โครงการที่ชัดเจน และเข้าใจง่าย / satisfaction_marketing | select |  | opt: satisfaction_marketing |
| satisfaction_document | Integer | decimal(10,0) | NO | 0 |  | มีเอกสารประกอบการแนะนำขั้นตอนการให้บริการที่ถูกต้อง และชัดเจน / satisfaction_document | select |  | opt: satisfaction_document |
| satisfaction_contact | Integer | decimal(10,0) | NO | 0 |  | มีช่องทางการติดต่อเพื่อรับบริการ ได้อย่างสะดวดและรวดเร็ว / satisfaction_contact | select |  | opt: satisfaction_contact |
| satisfaction_fee | Integer | decimal(10,0) | NO | 0 |  | มีรายละเอียดค่าใช้จ่ายในการดำเนินการทุกขั้นตอนที่ชัดเจน / satisfaction_fee | select |  | opt: satisfaction_fee |
| satisfaction_payment_service | Integer | decimal(10,0) | NO | 0 |  | การบริการรับชำระค่างวดมีความสะดวก รวดเร็ว และมีขั้นตอนที่ชัดเจน / satisfaction_payment_service | select |  | opt: satisfaction_payment_service |
| satisfaction_manners | Integer | decimal(10,0) | NO | 0 |  | ความสุภาพ กิริยามารยาท ความเป็นมิตร ยิ้มแย้มแจ่มใส / satisfaction_manners | select |  | opt: satisfaction_manners |
| satisfaction_service_mind | Integer | decimal(10,0) | NO | 0 |  | ความเอาใจใส่ กระตือรือร้น และความเต็มใจในการให้บริการ / satisfaction_service_mind | select |  | opt: satisfaction_service_mind |
| satisfaction_knowledge | Integer | decimal(10,0) | NO | 0 |  | มีความรู้ ความสามารถในการให้บริการ / satisfaction_knowledge | select |  | opt: satisfaction_knowledge |
| satisfaction_service_standard | Integer | decimal(10,0) | NO | 0 |  | ให้บริการต่อผู้รับบริการทุกระดับอย่างเท่าเทียมกัน / satisfaction_service_standard | select |  | opt: satisfaction_service_standard |
| satisfaction_honest | Integer | decimal(10,0) | NO | 0 |  | ความซื่อสัตย์สุจริตในการปฏิบัติหน้าที่ / satisfaction_honest | select |  | opt: satisfaction_honest |
| satisfaction_customer_tracking | Integer | decimal(10,0) | NO | 0 |  | การติดตามและแก้ไขปัญหาที่เกิดขึ้นของลูกค้า / satisfaction_customer_tracking | select |  | opt: satisfaction_customer_tracking |
| satisfaction_public_relations | Integer | decimal(10,0) | NO | 0 |  | มีการประชาสัมพันธ์ข่าวสารที่เป็นประโยชน์แก่ลูกค้าอย่างต่อเนื่อง / satisfaction_public_relations | select |  | opt: satisfaction_public_relations |
| satisfaction_comment | String | text | NO |  |  | ข้อเสนอแนะ / satisfaction_comment | textarea |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / code | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE satisfactionsatisfaction_UIL(CODE
)

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Satisfaction
  standard
    states
    task-list
  business-document name=Satisfaction type=Satisfaction version=1
    states
    validation enable=true end-date=unbound start-date=10/04/2024 suspend=false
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
      init-attribute-member data-type=red.inf.satisfaction.satisfaction.SatisfactionModel
        predefine-mappings
          predefine-mapping ⇒ GEN_SUN_INITIAL_SATISFACTION
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_SUN_INITIAL_SATISFACTION`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

