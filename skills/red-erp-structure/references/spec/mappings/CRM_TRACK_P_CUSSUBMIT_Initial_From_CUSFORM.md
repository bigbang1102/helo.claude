# mapping CRM_TRACK_P_CUSSUBMIT_Initial_From_CUSFORM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_TRACK_P_CUSSUBMIT_Initial_From_CUSFORM.xml`

- จาก `-` → `Formsubmit`
- description: CUSSUBMIT_Initial_From_CUSFORM

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Formsubmit`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| role_owner | `((Model)QUERYDATA("select ifnull(group_concat(distinct rolename separator ','),'admin') as role_owner from employeeemployee a left join users b on a.username=b.user_name left join usersdetail c on b.id=c.users_id left join position d on c.position_id=d.id left join positiondetail e on d.id=e.position_id left join userrole f on e.userrole_id=f.id where f.rolename<>'user' and f.rolename<>'CRM_crmuser' and f.rolename not like '%_member' and a.code='" + $M.getString("issue_byCode") + "'", "").get(0)).getString("role_owner")` |  |  |

- **ตารางลูก `reminderItem`** (คัดลอกทั้งตาราง)
- **ตารางลูก `attachItem`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| subject | (ชื่อเดียวกัน) |  | Y |  |
| customerinterID | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| customerinterCode | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| customerinterName | (ชื่อเดียวกัน) |  | Y | reference=customerintercustomerinter referenceName=customerinter |
| issue_byID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| issue_byName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_csID | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| cus_csCode | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| cus_csName | (ชื่อเดียวกัน) |  | Y | reference=employeeemployee referenceName=employee |
| nextstepID | (ชื่อเดียวกัน) |  | Y | reference=stepcontactstepcontact referenceName=stepcontact |
| nextstepCode | (ชื่อเดียวกัน) |  | Y | reference=stepcontactstepcontact referenceName=stepcontact |
| nextstepName | (ชื่อเดียวกัน) |  | Y | reference=stepcontactstepcontact referenceName=stepcontact |

**attachItem** — refMasterField=FORMSUBMITID


**reminderItem** — refMasterField=FORMSUBMITID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| recipientID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| recipientName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
