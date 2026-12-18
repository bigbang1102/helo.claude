# mapping GEN_GGW_P_Edit_CustomerInfo_updateCusAuthen

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_P_Edit_CustomerInfo_updateCusAuthen.xml`

- จาก `-` → `Manageuserauthen`
- description: CreateManageCustomer

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Manageuserauthen`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| name | `$M.{"name"}==null?$P.{"name"}:$M.{"name"}` |  |  |
| usagestatus | `$M.{"usagestatus"}==null?$P.{"usagestatus"}:$M.{"usagestatus"}` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
