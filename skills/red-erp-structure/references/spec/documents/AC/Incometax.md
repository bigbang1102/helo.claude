# Incometax — Incometax / ข้อมูลภาษี

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | master |
| controller (EJB facade) | IncometaxFacade |
| โมดูล | AC |
| ตารางหลัก | `incometaxincometax` (UAT ~1 แถว) |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `incometaxincometax` (UAT ~1 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / Status | labelText |  |  |
| securityaccesskey | String | varchar(250) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| code | String | varchar(64) | YES |  | UNI | รหัส / code | labelTextLH | Y | opt: code |
| name | String | varchar(64) | YES |  |  | ชื่อ / name | labelTextL | Y |  |
| effectivedate | Date | date | NO |  |  | วันที่เริ่มใช้ / effectivedate | textDate |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | text |  |  |
| excess_pvd | Double | decimal(21,5) | NO | 0.00000 |  | 1. เงินสะสมเข้ากองทุนสำรองเลี้ยงชีพ ส่วนที่เกิน / excess_pvd | textNumber2p |  |  |
| excess_pvd_notover | Double | decimal(21,5) | NO | 0.00000 |  | แต่ต้องไม่เกิน / excess_pvd_notover | textNumber2p |  |  |
| rate_pvd_notover | Double | decimal(21,5) | NO | 0.00000 |  | ต้องไม่เกินร้อยละ / rate_pvd_notover | textNumber2p |  |  |
| gpf | Double | decimal(21,5) | NO | 0.00000 |  | 2. เงินสะสมกบข. เฉพาะส่วนที่ไม่เกิน / gpf | textNumber2p |  |  |
| compensation | Double | decimal(21,5) | NO | 0.00000 |  | 3. เงินค่าชดเชยที่ได้รับตามกฎหมายแรงงานแต่ต้องไม่เกิน / compensation | textNumber2p |  |  |
| subvention_teacher | Double | decimal(21,5) | NO | 0.00000 |  | 4. เงินสะสมกองทุนสงเคราะห์ครูโรงเรียนเอกชน เฉพาะส่วนที่ไม่เกิน / subvention_teacher | textNumber2p |  |  |
| age65 | Double | decimal(21,5) | NO | 0.00000 |  | 5. ลดหย่อนผู้มีเงินได้อายุตั้งแต่ 65 ปีขึ้นไป / age65 | textNumber2p |  |  |
| mate_age65 | Double | decimal(21,5) | NO | 0.00000 |  | 6. ลดหย่อนคู่สมรสผู้มีเงินได้อายุตั้งแต่ 65 ปีขึ้นไป / mate_age65 | textNumber2p |  |  |
| rate_private | Double | decimal(21,5) | NO | 0.00000 |  | 1. หักค่าใช้จ่ายส่วนตัวได้ร้อยละ / rate_private | textNumber2p |  |  |
| private_notover | Double | decimal(21,5) | NO | 0.00000 |  |  หักค่าใช้จ่ายส่วนตัวไม่เกิน / private_notover | textNumber2p |  |  |
| income | Double | decimal(21,5) | NO | 0.00000 |  | 2. ลดหย่อนผู้มีเงินได้ / income | textNumber2p |  |  |
| mate | Double | decimal(21,5) | NO | 0.00000 |  | 3. ลดหย่อนคู่สมรส (กรณีมีเงินได้รวมคำนวณภาษี หรือไม่มีเงินได้ / mate | textNumber2p |  |  |
| child_nostudy | Double | decimal(21,5) | NO | 0.00000 |  | 4. ลดหย่อนบุตรไม่ศึกษา / child_nostudy | textNumber2p |  |  |
| child_nostudy_divide | Double | decimal(21,5) | NO | 0.00000 |  | ลดหย่อนบุตรไม่ศึกษา(แยกยื่น) / child_nostudy_divide | textNumber2p |  |  |
| child_study | Double | decimal(21,5) | NO | 0.00000 |  | ลดหย่อนบุตรศึกษา / child_study | textNumber2p |  |  |
| child_study_divide | Double | decimal(21,5) | NO | 0.00000 |  | ลดหย่อนบุตรศึกษา(แยกยื่น) / child_study_divide | textNumber2p |  |  |
| father | Double | decimal(21,5) | NO | 0.00000 |  | 5. บิดาผู้มีเงินได้ / father | textNumber2p |  |  |
| mother | Double | decimal(21,5) | NO | 0.00000 |  | มารดาผู้มีเงินได้ / mother | textNumber2p |  |  |
| father_mate | Double | decimal(21,5) | NO | 0.00000 |  | บิดาของคู่สมรส / father_mate | textNumber2p |  |  |
| mother_mate | Double | decimal(21,5) | NO | 0.00000 |  | มารดาของคู่สมรส / mother_mate | textNumber2p |  |  |
| health_insurance | Double | decimal(21,5) | NO | 0.00000 |  | 6. ลดหย่อนเบี้ยประกันสุขภาพบิดามารดาผู้มีเงินได้ และคู่สมรสไม่เกิน / health_insurance | textNumber2p |  |  |
| life_insurance | Double | decimal(21,5) | NO | 0.00000 |  | 7. ลดหย่อนเบี้ยประกันชีวิต / life_insurance | textNumber2p |  |  |
| life_insurance_join | Double | decimal(21,5) | NO | 0.00000 |  | กรณีคู่สมรสยื่นรวม / life_insurance_join | textNumber2p |  |  |
| less_pvd | Double | decimal(21,5) | NO | 0.00000 |  | 8. เงินกองทุนสำรองเลี้ยงชีพ เฉพาะส่วนที่ไม่เกิน / less_pvd | textNumber2p |  |  |
| rate_rmf | Double | decimal(21,5) | NO | 0.00000 |  | 9. เงินค่าซื้อหน่วยลงทุนในกองทุนสำรองเลี้ยงชีพไม่เกินร้อยละ / rate_rmf | textNumber2p |  |  |
| rate_ltf | Double | decimal(21,5) | NO | 0.00000 |  | 10. เงินค่าซื้อหน่วยลงทุนในกองทุนรวมหุ้นระยะยาวไม่เกินร้อยละ / rate_ltf | textNumber2p |  |  |
| amount_ltf | Double | decimal(21,5) | NO | 0.00000 |  | แต่ไม่เกิน / amount_ltf | textNumber2p |  |  |
| interest_loan_home | Double | decimal(21,5) | NO | 0.00000 |  | 11. ดอกเบี้ยเงินกู้ยืม เพื่อซื้อ เช่าซื้อ หรือสร้างอาคารที่อยู่อาศัยไม่เกิน / interest_loan_home | textNumber2p |  |  |
| sso | Double | decimal(21,5) | NO | 0.00000 |  | 12. ลดหย่อนเงินสมทบกองทุนประกันสังคม ไม่เกิน / sso | textNumber2p |  |  |
| rate_edu_support | Double | decimal(21,5) | NO | 0.00000 |  | 13. ลดหย่อนเงินสนับสนุนเพื่อการศึกษา(2 เท่า)แต่ต้องไม่เกินร้อยละ / rate_edu_support | textNumber2p |  |  |
| rate_donate | Double | decimal(21,5) | NO | 0.00000 |  | 14. ลดหย่อนเงินบริจาคตามจริง แต่ไม่เกินร้อยละ / rate_donate | textNumber2p |  |  |
| businessentityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| businessentityCode | String | varchar(250) | NO |  |  | นิติบุคคล / businessentity | text |  |  |
| businessentityName | String | varchar(250) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `MODIFIEDTIMESTAMP` timestamp, `TXTYPE` varchar(50)

index: UNIQUE PRIMARY(id
) · UNIQUE incometaxincometax_UIL(CODE
)

### TaxstepItem — `incometaxincometaxtaxstepitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| netincome_from | Double | decimal(21,5) | NO | 0.00000 |  | เงินได้สุทธิตั้งแต่ / netincome_from | eba_labelNumber2pR |  |  |
| netincome_to | Double | decimal(21,5) | NO | 0.00000 |  | ถึง / netincome_to | eba_labelNumber2pR |  |  |
| netincome_range | Double | decimal(21,5) | NO | 0.00000 |  | ช่วงเงินได้สุทธิ / netincome_range | eba_labelNumber2pR |  |  |
| tax_rate | Double | decimal(21,5) | NO | 0.00000 |  | อัตราภาษีร้อยละ / tax_rate | eba_labelNumber2pR |  |  |
| tax_income | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีในช่วงเงินได้ / tax_income | eba_labelNumber2pR |  |  |
| tax_cumulative | Double | decimal(21,5) | NO | 0.00000 |  | ภาษีสะสม / tax_cumulative | eba_labelNumber2pR |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `INCOMETAXID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE INCOMETAX_UIL(INCOMETAXID
,DETAILORDERNO
) · UNIQUE PRIMARY(INCOMETAXID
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
business-documents type=Incometax
  standard
    states
    task-list
  business-document name=Incometax type=Incometax version=1
    states
    validation enable=true end-date=unbound start-date=12/12/2013 suspend=false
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
    init-attribute
      init-attribute-member data-type=red.inf.incometax.incometax.IncometaxModel
        predefine-mappings
          predefine-mapping ⇒ GEN_HR_INITIAL_INCOMETAX
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`GEN_HR_INITIAL_INCOMETAX`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

