# mapping GEN_GGW_KYC_004_CreateManageCustomer

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/GEN_GGW_KYC_004_CreateManageCustomer.xml`

- จาก `-` → `Manageuserauthen`
- description: CreateManageCustomer

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Manageuserauthen`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| code | `$M.getString("businesspartner_code")` |  |  |
| name | `$M.getString("kyc_type").equals("juristic")?$M.getString("juristic_name"):($M.getString("first_name_thai")+" "+$M.getString("last_name_thai"))` |  |  |
| usagestatus | `"release"` |  |  |
| username | `$M.getString("username")` |  |  |
| password | `$M.getString("password")` |  |  |
| pin | `$M.getString("pin")` |  |  |
| businesspartner_code | `$M.getString("businesspartner_code")` |  |  |
| ggwcustomerid | `$M.getInt("ggwcustomerid")` |  |  |
| kyc_txno | `$M.getString("txno")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| code | (ชื่อเดียวกัน) |  | Y |  |
