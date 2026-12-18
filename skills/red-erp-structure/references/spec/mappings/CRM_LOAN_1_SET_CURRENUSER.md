# mapping CRM_LOAN_1_SET_CURRENUSER

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CRM_LOAN_1_SET_CURRENUSER.xml`

- จาก `-` → `Suninterloan1`
- data-from-expression: `QUERYDATA("select code , name , username from employeeemployee where code = '"+$M.getProperty("cus_name_sale_conCode")+"'" ,"")`
- description: CRM_LOAN_1_SET_CURRENUSER

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Suninterloan1`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| internal_name_require | `$MITEM.getProperty("NAME")` |  |  |
| cus_name_sale_conCode | `$MITEM.getProperty("CODE")` |  |  |
| cus_name_sale_conName | `$MITEM.getProperty("NAME")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| cus_name | (ชื่อเดียวกัน) |  | Y |  |
| work_1 | (ชื่อเดียวกัน) |  | Y |  |
| work_4 | (ชื่อเดียวกัน) |  | Y |  |
| downloadwork_4 | (ชื่อเดียวกัน) |  | Y |  |
| work_5 | (ชื่อเดียวกัน) |  | Y |  |
| downloadwork_5 | (ชื่อเดียวกัน) |  | Y |  |
| work_7 | (ชื่อเดียวกัน) |  | Y |  |
| work_8 | (ชื่อเดียวกัน) |  | Y |  |
| work_11 | (ชื่อเดียวกัน) |  | Y |  |
| work_12 | (ชื่อเดียวกัน) |  | Y |  |
| work_13 | (ชื่อเดียวกัน) |  | Y |  |
| cus_name_sale_surID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_surCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_surName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| cus_name_sale_conName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
