# mapping CENTER_INTER_1_SET_CURRENUSER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CENTER_INTER_1_SET_CURRENUSER.xml`

- จาก `-` → `Centercontactinter1`
- data-from-expression: `QUERYDATA("select code , name , username from employeeemployee where code = '"+$M.getProperty("cus_name_sale_conCode")+"'" ,"")`
- description: CENTER_INTER_1_SET_CURRENUSER

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Centercontactinter1`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| internal_name_require | `$MITEM.getProperty("NAME")` |  |  |
| cus_name_sale_conCode | `$MITEM.getProperty("CODE")` |  |  |
| cus_name_sale_conName | `$MITEM.getProperty("NAME")` |  |  |

- **ตารางลูก `itemrequest`** (คัดลอกทั้งตาราง)

## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cus_name_sale_surID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_surCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_surName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| work_2ID | (ชื่อเดียวกัน) |  |  | reference=documentsuninterdocumentsuninter referenceName=documentsuninter |
| work_2Code | (ชื่อเดียวกัน) |  |  | reference=documentsuninterdocumentsuninter referenceName=documentsuninter |
| work_2Name | (ชื่อเดียวกัน) |  |  | reference=documentsuninterdocumentsuninter referenceName=documentsuninter |

**itemrequest** — refMasterField=CENTERCONTACTINTER1ID

