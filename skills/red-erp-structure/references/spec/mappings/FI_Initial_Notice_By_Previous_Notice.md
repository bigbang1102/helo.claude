# mapping FI_Initial_Notice_By_Previous_Notice

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/FI_Initial_Notice_By_Previous_Notice.xml`

- จาก `-` → `Notice`
- data-from-expression: `QUERYDATA("select if(b.txno is not null, b.txno, '') as NOTICE1_TXNO, if(b.txdate is not null, b.txdate, now()) as NOTICE1_TXDATE, if(b.outstanding_fromdate is not null, b.outstanding_fromdate, now()) as NOTICE1_FROMDATE , if(b.outstanding_todate is not null, b.outstanding_todate, now()) as NOTICE1_TODATE from salecontractsalecontract a left join noticenotice b on a.txno=b.flow_refdocno and b.txtype='Notice1' where a.txno='" + $M.getProperty("flow_refdocno") + "' order by a.txno desc limit 1 ","")`
- description: FI_Initial_Notice_By_Salecontract

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Notice`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| refDocNo | `$MITEM.getProperty("NOTICE1_TXNO")` |  |  |
| refDocDate | `$MITEM.getDate("NOTICE1_TXDATE")` |  |  |
| outstanding_fromdate | `$MITEM.getDate("NOTICE1_FROMDATE")` |  |  |
| outstanding_todate |  | `2011-10-31` |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| tenantID | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantCode | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
| tenantName | (ชื่อเดียวกัน) |  |  | reference=businesspartnerbusinesspartner referenceName=businesspartner |
