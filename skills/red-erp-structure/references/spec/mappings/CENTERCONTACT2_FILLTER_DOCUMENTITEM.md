# mapping CENTERCONTACT2_FILLTER_DOCUMENTITEM

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/CENTERCONTACT2_FILLTER_DOCUMENTITEM.xml`

- จาก `-` → `Centercontactinter2`
- description: CENTERCONTACT2_FILLTER_DOCUMENTITEM

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Centercontactinter2`

- **ตารางลูก `itemrequest`** ← แถวต้นทาง = `GETEMPTYITEM()` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `QUERYDATA("select listdocument from centercontactinter1centercontactinter1 a left join centercontactinter1centercontactinter1itemrequest b on a.id = b.centercontactinter1id where a.txno = '"+$M.getProperty("flowrefdocno")+"' and b.selectdocument = 'B'" ,"")` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| listdocument | `$RESULT.getProperty("listdocument")` |  |  |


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

**itemrequest** — refMasterField=CENTERCONTACTINTER2ID

