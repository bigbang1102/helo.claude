# mapping CRM_Initial_PropertyContract_exists_txno

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_Initial_PropertyContract_exists_txno.xml`

- จาก `-` → `Propertycontract`
- data-from-expression: `QUERYDATA("select group_concat(a.txno) as txno from propertycontractpropertycontract a,formcustomerformcustomer b where a.flow_refdocno=b.txno and a.status<>'cancel' and a.flow_refdocno ='"+$M.getString("flow_refdocno")+"'", "")`
- description: Initial_PropertyContract_exists_txno

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Propertycontract`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| exists_txno | `$MITEM.getString("TXNO")` |  |  |
| role_owner | `((Model)QUERYDATA("select ifnull(group_concat(distinct rolename separator ','),'admin') as role_owner from employeeemployee a left join users b on a.username=b.user_name left join usersdetail c on b.id=c.users_id left join position d on c.position_id=d.id left join positiondetail e on d.id=e.position_id left join userrole f on e.userrole_id=f.id where f.rolename<>'user' and f.rolename<>'CRM_crmuser' and f.rolename not like '%_member' and a.code='" + $M.getString("receive_byCode") + "'", "").get(0)).getString("role_owner")` |  |  |

- **ตารางลูก `attachItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| receive_date | (ชื่อเดียวกัน) |  | Y |  |
| customerinterID | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| customerinterCode | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| customerinterName | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| receive_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| receive_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| receive_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**attachItem** — refMasterField=PROPERTYCONTRACTID

