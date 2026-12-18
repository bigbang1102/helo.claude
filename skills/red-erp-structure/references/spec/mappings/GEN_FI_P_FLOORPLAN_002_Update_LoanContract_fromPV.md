# mapping GEN_FI_P_FLOORPLAN_002_Update_LoanContract_fromPV

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_FI_P_FLOORPLAN_002_Update_LoanContract_fromPV.xml`

- จาก `-` → `Loancontract`

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Loancontract`

- **ตารางลูก `LoanMovementItem`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| dramount | `$M.getString("movementtypeCode").equals("PV-25")?((((Model)QUERYDATA("select S"+"UM(b.netamount_after_vat) as netamount_after_vat from pvpv a left join pvpvmaterialitem b on a.id=b.pvid inner join loancontractloancontract c on c.materialid=b.materialid where a.txno='"+$M.getProperty("txNo")+"'","").get(0)).getDouble("NETAMOUNT_AFTER_VAT"))):0` |  |  |
| cramount | `$M.getString("movementtypeCode").equals("PV-25")?0:$M.getDouble("pay_amount")` |  |  |
| flow_refdocdate | `$M.getDate("txDate")` |  |  |

- **ตารางลูก `AttachItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `InterestRateItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
| name | (ชื่อเดียวกัน) |  | Y |  |
| bankID | (ชื่อเดียวกัน) |  | Y | reference=bankbank referenceName=bank |
| bankCode | (ชื่อเดียวกัน) |  | Y | reference=bankbank referenceName=bank |
| bankName | (ชื่อเดียวกัน) |  | Y | reference=bankbank referenceName=bank |
| paymentmethodID | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodCode | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| paymentmethodName | (ชื่อเดียวกัน) |  |  | reference=paymentmethodpaymentmethod referenceName=paymentmethod |
| loantypeID | (ชื่อเดียวกัน) |  |  | reference=loantypeloantype referenceName=loantype |
| loantypeCode | (ชื่อเดียวกัน) |  |  | reference=loantypeloantype referenceName=loantype |
| loantypeName | (ชื่อเดียวกัน) |  |  | reference=loantypeloantype referenceName=loantype |
| receivemethodID | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodCode | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| receivemethodName | (ชื่อเดียวกัน) |  |  | reference=receivemethodreceivemethod referenceName=receivemethod |
| materialID | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialCode | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |
| materialName | (ชื่อเดียวกัน) |  |  | reference=materialmaterial referenceName=material |

**InterestRateItem** — refMasterField=LOANCONTRACTID


**LoanMovementItem** — refMasterField=LOANCONTRACTID


**AttachItem** — refMasterField=LOANCONTRACTID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| attachfiletypeID | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeCode | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
| attachfiletypeName | (ชื่อเดียวกัน) |  |  | reference=attachfiletypeattachfiletype referenceName=attachfiletype |
