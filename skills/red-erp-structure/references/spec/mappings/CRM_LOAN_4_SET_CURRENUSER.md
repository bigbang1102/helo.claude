# mapping CRM_LOAN_4_SET_CURRENUSER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_LOAN_4_SET_CURRENUSER.xml`

- จาก `-` → `Suninterloan4`
- data-from-expression: `QUERYDATA("select code , name , username from employeeemployee where code = '"+$M.getProperty("cus_name_sale_conCode")+"'" ,"")`
- description: CRM_LOAN_4_SET_CURRENUSER

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Suninterloan4`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| remark |  |  |  |
| work_1 |  |  |  |
| work_2 |  |  |  |
| work_3 |  |  |  |
| internal_name_require | `$MITEM.getProperty("NAME")` |  |  |
| internal_remark |  |  |  |
| cus_name_sale_conName | `$MITEM.getProperty("NAME")` |  |  |

- **ตารางลูก `documentprivate`** ← จาก `documentprivate` (คัดลอกทั้งตาราง)
- **ตารางลูก `documentproperty`** ← จาก `documentproperty` (คัดลอกทั้งตาราง)
- **ตารางลูก `documentbank`** ← จาก `documentbank` (คัดลอกทั้งตาราง)
- **ตารางลูก `documentoffice`** ← จาก `documentoffice` (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cus_name | (ชื่อเดียวกัน) |  | Y |  |
| work_1 | (ชื่อเดียวกัน) |  | Y |  |
| cus_name_sale_surID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_surCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_surName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |

**documentbank** — refMasterField=SUNINTERLOAN4ID


**documentoffice** — refMasterField=SUNINTERLOAN4ID


**documentprivate** — refMasterField=SUNINTERLOAN4ID


**documentproperty** — refMasterField=SUNINTERLOAN4ID

