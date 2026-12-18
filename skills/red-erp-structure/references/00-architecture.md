# สถาปัตยกรรมระบบ red ERP (ของเดิม) — ภาพรวมเชิงเทคนิค

สำรวจจากของจริง 2026-12-18: UAT 233 (`E:\redr2_uat\wildfly-30.0.0.Final`, SSH alias `red233`), DB `red2` บน 192.168.24.137, และ checkout `C:\git\new-template\...\redjaka.ear` (ไม่ครบเท่า 233 — โฟลเดอร์ `WEB-INF/jsp` ของ checkout มีครบ แต่ `red.war/jsp` ว่างทั้งสองที่ เพราะ `/jsp/*` ถูก servlet เสิร์ฟจาก `WEB-INF/jsp`)

> คำที่ลงท้ายด้วย "(อนุมาน)" คือการตีความจากชื่อ/โครงสร้าง ไม่ได้อ่านซอร์สยืนยัน

## 1. Stack

| ชั้น | ของเดิม |
|---|---|
| App server | WildFly 30 (Jakarta EE 10) — เดิมพอร์ตมาจาก JBoss 4 (ยังมี `jboss-*.jar`, `jboss.xml`, `hibernate3.jar`, `ejb3-persistence.jar` ใน `lib/`) |
| Packaging | `redjaka.ear` (exploded) + `acedrilldown.war` (drilldown report) + `redreport.war` บน 233 |
| Backend | EJB (Session facade + DAO เขียน SQL เอง) ต่อเอกสาร 1 ชนิด = jar 2 ตัว |
| Web | JSP + servlet ของ kernel (`red.kernel.web.MainServlet`, `MainServlet2`, `EBAServlet`, `SavehandlerServlet`), jQuery, nitobi grid, thinlet |
| Workflow | engine ของตัวเอง (`red-wf-ejb`: `red/wf/core`, `red/wf/engine`) อ่านนิยามจาก XML ใน `conf/red/workflow` |
| Report | JasperReports (`.jrxml/.jasper`, servlet `com.ace.report.JasperReportContainer` ที่ `/jasper/*`, `/report/*`, `/rpt/*`) + drilldown/excel แบบ metadata ในตาราง `wfdrilldownreport`, `wfdownloadexcel` |
| Scheduler | Quartz (`WEB-INF/jobs.xml`: `webserviceJob1`, `wfJob1`) + ตาราง `wfworklistautoactionschedule`, `wfjobscheduling` |
| DB | MySQL 8 (`red2`) ~3,822 ตาราง; ตารางเก่าบางตัว charset `tis620` (เช่น `wfdrilldownreport`, `wfdownloadexcel`) ตารางใหม่ `utf8mb4` |
| Datasource | JNDI `java:/REDDS` ใน `standalone.xml` (ดู skill `red-erp-environment`) |

## 2. โครง `redjaka.ear`

```
redjaka.ear/
├─ red-kernel-ejb-1.0.0.jar      red/kernel/bean, error, web  ← servlet หลัก + bean กลาง
├─ red-wf-ejb-1.0.0.jar          red/wf/core, red/wf/engine, red/rederrordoc ← workflow engine
├─ red-security-ejb-1.0.0.jar    redsystemusers / redsystemuserrole / redsystemposition, workflowsecurity, undoworkflowsecurity
├─ red-datamodule-deplay-ejb.jar, red-dataposting-deplay-ejb.jar, red-plugin-deploy-ejb.jar  ← descriptor อย่างเดียว (0 class) ผูก module/posting/plugin (อนุมาน)
├─ redjaka-lib.jar               red/jaka (3 class)
├─ lib/                          1,438 jar — 1,297 ตัวเป็น red-<doc>.jar + red-<doc>-lib.jar (649 เอกสาร) ที่เหลือ third-party
├─ conf/                         red-conf.properties, red-sysconfig.properties, red.xml, jndi.properties, version.properties
│  └─ red/
│     ├─ workflow/   7,265 ไฟล์ (นิยามเอกสาร + กระบวนการ — ดูข้อ 4)
│     ├─ security/   1,209 ไฟล์ (สิทธิ์ต่อ BP/flow: GEN_xxx.xml/.obp, undoworkflowsecurity/)
│     ├─ util/       469 ไฟล์ (เช่น util/approve/*.xml = เงื่อนไขอนุมัติ)
│     ├─ approve/approve.xml, adapter/adapterj2ee.xml, mdb/asyncdefinition, report/transform, layout/*.html
│     └─ themelist/  1,414 ไฟล์ (theme/CSS/JSP ของเมนู)
└─ red.war/   (ดูข้อ 3)
```

### เอกสาร 1 ชนิด = โค้ด generate ชุดเดียวกันเสมอ (ตัวอย่าง `Pr`)

| ส่วน | ไฟล์ | เนื้อหา |
|---|---|---|
| EJB | `lib/red-pr.jar` | `red/pr/pr/pr/PrFacadeEJB`, `PrDAO`, `PrPK`, `DatabaseNames` + `ejb-jar.xml`, `jboss.xml` |
| Model | `lib/red-pr-lib.jar` | `red/inf/pr/pr/*Model` (interface) + `red/impl/pr/pr/*ModelImpl` ต่อ item (MaterialItem, DeliveryItem, PaymentItem, …) |
| Web | `red.war/WEB-INF/jsp/pr/pr/pr/` | `pr-controller.jsp`, `pr-webhandler.xml`, `pr-webinterface.xml`, `quick/` |
| Print form | `red.war/WEB-INF/jsp/pr/form/pr/pr/` | `pr.jsp`, `pr.rxml`, `prpr_P/_L.jrxml/.jasper` + ตาราง item `_P` (portrait) `_L` (landscape) |
| Workflow def | `conf/red/workflow/documenttype/pr/Pr.xml`, `businessdocument/pr/Pr.xml`, `businessdocumentextend/pr/Pr.xml`, `lookupdocument/Pr_*.xml` | ฟิลด์+ตาราง, สถานะ+task, รหัสย่อย, lookup |
| DB | `prpr` (หัว) + `prpr<item>` (FK `PRID`) | เช่น `prprmaterialitem`, `prprdeliveryitem`, `prprpaymentitem`, `prprpistatusitem`, `prprattachitem`, `prprapproveitem`, `prprhistoryitem`, `prprdoclogitem`… |

ข้อสรุปสำหรับ ERP ใหม่: ระบบเดิมเป็น **metadata-driven code generation** — ทุกเอกสารมีรูปแบบเดียวกัน (หัว + item tables, สถานะมาตรฐาน, task มาตรฐาน) ทำให้ 642 ชนิดเอกสารใช้ engine เดียวกันได้ (เครื่องมือ generate คือ redTools/Excel gen — ดู skill `awaken-excelgen`)

## 3. โครง `red.war`

| โฟลเดอร์ | หน้าที่ |
|---|---|
| `WEB-INF/jsp/<doc>/<doc>/<doc>/` (810 รายการ) | หน้าจอเอกสาร: `<doc>-controller.jsp` (URL `/jsp/<doc>/<doc>/<doc>/<doc>-controller.jsp?requestName=<doc>&callPage=main&action=main`) |
| `WEB-INF/jsp/wf`, `wfgui`, `wfgui2`, `wfgui3` | GUI ของ workflow: worklist, อนุมัติ, set สิทธิ์ (`ace_set_role_position.jsp`), admin config, customizeinterface (upload/download, center hierarchy, bank reconcile, migrate) |
| `WEB-INF/jsp/planworkschedule`, `redsystemusers`, `redsystemuserrole`, `redsystemposition`, `util` | ตารางงาน/เวลา, ผู้ใช้/role/position, utility |
| `form/` | แบบฟอร์มพิมพ์เฉพาะ (POS, assets ฯลฯ) |
| `reportdefault/<MOD>/<X>/<NN>/<N>/` | รายงานมาตรฐาน (filter JSP + jrxml) code `<MOD>-<X><NN>-<N>`; MOD = AC AP AR AS MM PC SD POS POSG POSR POSS AD MAE TTN GOX … |
| `reporttemplate/`, `report_include`, `report_erp_include` | ชิ้นส่วน filter กลาง (date-from-to, documentstatus, documenttype…) |
| `mainreport/`, `myreport/`, `inquiryandreport/` | รายงานรุ่นเก่า, รายงานโปรดของผู้ใช้, inquiry |
| `acewebservice/`, `aceservice/`, `api/callout` | Web service/API ให้ระบบภายนอก (เช่น `_ace_t_saleorder.jsp`, `_ace_t_inbound.jsp`, `_ace_t_outbound.jsp`, monitoring) |
| `plus/` | UI ธีม "CloudPlus" (header/mainmenu/index) |
| `eba/`, `savehandler/`, `thinlet/`, `nitobi/` | servlet EBA, save handler, UI lib เก่า |
| `login*.jsp` | login หลายแบบ: ปกติ, `login-posgui4/5` (POS), `login-terminal-check`, `login-mac`, `login-quick`, `login_set_namespace` |

## 4. Workflow engine — แนวคิดหลัก (นิยามใน `conf/red/workflow/`)

| โฟลเดอร์ (จำนวนไฟล์บน 233) | ความหมาย |
|---|---|
| `documenttype/` (647) | นิยามเอกสาร: `model-type` (master/transaction/backend), controller (Facade), ฟิลด์ทุกตัว + `tableName` หัว/item, หน้าจอ create/update/view |
| `businessdocument/` (638) | สถานะมาตรฐานของเอกสาร (`new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1` + ที่กำหนดเพิ่ม) และ task-list (create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, …) |
| `businessdocumentextend/` (627) | **รหัสเอกสารย่อย (variant)** ต่อเอกสาร เช่น `Ap` → AP1…AP7, APD, APS, QAP; `Inbounddelivery` → IB, IB5; `Outbounddelivery` → OB, OB5 — variant คือหน่วยที่ใช้ใน flow และเลขที่เอกสาร |
| `businessprocess/` (340) | **กระบวนการ (BP)** = ลำดับ flow; แต่ละ flow มี action-type (newFrom/update/confirm/approve/waitstate/cancel…), sources (เอกสาร+สถานะที่ต้องมีก่อน, หรือ `[INITIAL]`), หน้าจอ, และ action-handler ที่เรียก EJB (`WFControllerFacade`, `<Doc>Facade`, `ApproveFacade`) |
| `bpbdview/` (449) | มุมมอง BP↔BD สำหรับ GUI (อนุมาน) |
| `predefinemapping/` (1,957) | **การ map ฟิลด์จากเอกสารต้นทาง → ปลายทาง** ตอน newFrom (เช่น `AA_P_001_Create_Assets_By_GrAssets`) ใช้ expression `$M.{"MaterialItem"}.getModelsByCondition(...)` |
| `predefineaction/` (2,012) | action สำเร็จรูป (pre-process + เรียก facade) ที่ flow เรียกใช้ซ้ำ เช่น สร้าง/อัปเดตเอกสารอัตโนมัติ |
| `documentmapping/` (51) | map model → model สำหรับ posting/summary เช่น `ApopenitemModel2ArapsummaryMovementModels` |
| `lookupdocument/` (393) | lookup/auto-fill ระหว่างเอกสาร (SQL `QUERYDATA(...)`) |
| `filterworklist/` (112) | ตัวกรอง worklist ต่อ BP/flow (`search-field v1..vN`) |
| `businessprocessdataaccess/` (15), `bpdescription/` (6), `inquiryreportconf/` (6), `reportconf/` (5) | สิทธิ์เข้าถึงข้อมูลต่อ BP, คำอธิบาย BP, config inquiry/report |
| `bdaction`, `bperrorhandler`, `datadictionary`, `initattributedisplay`, `optionitemconfig`, `printformconf` | config กลางอย่างละไฟล์ |

### วงจรชีวิตเอกสาร (ตัวอย่างจริง GEN_PC_001 ใบขอซื้อ)

```
[INITIAL] --newFrom--> PR(new) --confirm--> (approvestate) --approve หัวหน้า--> PR(wait1)
   --update ระบุราคา/vendor--> --confirm แยกกลุ่ม--> PR(wait2) --[รอ PIA..PIE อนุมัติครบ]--> PR(wait)
   --confirm--> PR(active) --waitstate รอสร้าง PO--> (GEN_PC_003 newFrom PO จาก PR active)
```

- เอกสารขยับสถานะผ่าน flow เท่านั้น; การ "สร้างจาก" เอกสารอื่น = flow ใน BP ปลายทางที่มี `src=<Doc>(<state>)@<BP ต้นทาง>` → นี่คือเส้น flow ข้ามโมดูลทั้งหมด (ดู `data/process-graph.md`)
- การอนุมัติ = flow `act=approve` + `ApproveFacade` + config ใน `conf/red/util/approve/` และตาราง `approve`, `approveroledetail`, `wfformapproveconf(item)`
- จุดรอ (waitstate) = เอกสารไปค้างใน worklist ของ role ที่มีสิทธิ์

### ตาราง runtime ของ workflow ใน red2 (ชื่อ→ความหมาย อนุมานจากชื่อ+จำนวนแถว)

| ตาราง | ความหมาย |
|---|---|
| `wfpi`, `wfpibpkey`, `wfpiflowkey`, `wfpiwfdilink` | process instance (BP ที่กำลังรัน) และ key/flow ปัจจุบัน |
| `wfti`, `wftisubtask`, `wftaskreturnvalue` | task instance / subtask |
| `wfdi`, `wfdidata*`, `wfdilog*` | document instance (เอกสารที่อยู่ใน workflow) + log |
| `wfworklist`, `wfworklistroles`, `wfworklisthistory`, `wfcountworklist`, `wfworklistautoactionschedule` | งานค้าง (myWorks), role ที่เห็น, ประวัติ, auto action ตามเวลา |
| `wfbprolelist`, `wfbprolelistposition`, `wfxmlsecurity`, `wfxmlsecurityundo`, `wfundoworklistroles` | สิทธิ์ทำ flow ต่อ BP/role/position (+ undo) |
| `wfactionlisterrorlog`, `wfprocesserrorlog`, `wfupdatedatalog`, `wfupdatecostlog`, `wflogintracking` | log |
| `redsystemtxnopattern(mapvalue)` | รูปแบบเลขที่เอกสาร (หน้า admin `config_txno_pattern.jsp`) |
| `wfinputvalidation*`, `wfclientvalidation`, `wfdocumenttyperule`, `wfdocconstrain` | กฎตรวจสอบการคีย์ |
| `wfdisplay_*`, `wfdisplaymultilang`, `wftabledescription` | การแสดงผลฟิลด์/แท็บ/ภาษา ต่อเอกสาร |
| `wfmanageprintform` | ผูกแบบฟอร์มพิมพ์กับเอกสาร (หน้า `printmanager.jsp`) |
| `wfuploadtransactionconf*`, `wfmigratetable` | upload เอกสารจาก Excel, migration |
| `wfdrilldownreport*`, `wfdownloadexcel*`, `wfreportbyposition`, `wfreportfilterexpression` | metadata รายงาน drilldown/excel และสิทธิ์รายงาน |
| `wfredopostingconf`, `wfredocleardatapostingconf*` | ตั้งค่า redo การลงบัญชี/posting |
| `wfmonitoring*` | monitoring ตรวจสถานะเอกสาร/การใช้งาน |

## 5. Posting (ผลทางบัญชี/สต็อก)

- มี documenttype `model-type=backend` 42 ตัว = "เอกสาร posting" ที่ไม่มีหน้าจอ: `Postgltx` (GL), `Postapsubledger`/`Postarsubledger`/`Postapspecialsubledger`/`Postarspecialsubledger` (เจ้าหนี้/ลูกหนี้รายตัว), `Postspecialledger*`, `Postglcenter`/`Postgltxcostcenter`/`Postgltxprofitcenter`/`Postglinternalorder` (CO), `Postbudget`, `Postcredit`, `Postrebate`, `Postmemberpoint`, `Postoutstanding`, `Poststock`/`Poststockcompany`/`Poststockreserve`/`Poststocktransit`, `Postissuecosting`/`Postreceivecosting`, `Macost*`/`Stcost*` (ต้นทุนเฉลี่ย/มาตรฐาน), `Postdepreciation`/`Assetdepreciation`, `Postgold*` (สต็อกทอง/ออมทอง), `Arapsummary`, `Inforecord`, `WFController`
- กติกาว่าเอกสารไหนลงบัญชีอะไร ตั้งที่ master: `Glprocessformat` (รูปแบบการลงบัญชี), `Accountingformular`, `Movementtype`/`Movementtyperule`, `Glaccount`, `Journal`, `Gltype`, `Apsubledger`/`Arsubledger`, `Glspecialledger`, `Glcostcenter`/`Glprofitcenter` — รายละเอียดใน `modules/AC-gl-tax-closing.md`

## 6. UI / เมนู / สิทธิ์

- เมนูบนสุดของ UI (CloudPlus): **Dashboard / Master / Transaction / Report / Release / myWorks**
- ตาราง `usermenu` (15,565 แถว): ต้นไม้ตาม `groupid`, ผูก `roleid`, แยก `worktype` (`master` 919, `transaction` 713, `report` 3,022, `implementer_config` 136, `flow`, `kpi`, `dashboard`, `workchart`) และ `namespace` (standard + ลูกค้า: ngt, ep(NGG), sun, cien, hpt, ttn, goldgateway, malinda, maedam)
- role สำคัญ: `285 Super_SUPER_MENU` (master+transaction ครบ → `data/menu-master-transaction.md`), `5 Super_all_report_for_admin` (รายงานมาตรฐาน → `data/menu-reports-standard.md`), `306/308` (เมนูรายงานแบบ R/R2), `107 admin`
- ผู้ใช้/role/position: `users`, `usersdetail`, `userrole` (2,246), `user_roles`, `redsystemusers/userrole/position` (EJB security) + สิทธิ์ workflow ข้อ 4
- รายละเอียด: `modules/CR-master-admin.md`

## 7. ตัวเลขสรุป (ณ 2026-12-18)

| รายการ | จำนวน |
|---|---|
| ชนิดเอกสาร (documenttype) | 642 (master 339, transaction 261, backend 42) — มีข้อมูลใน UAT 325 ชนิด |
| Business process | 339 (+1 ไฟล์ .bak) |
| หน้าจอที่อยู่ในเมนู | 559 requestName + หน้าพิเศษ 78 |
| รายงาน/แบบฟอร์มในเมนู | 1,644 path; รายงานมาตรฐาน `reportdefault/<MOD>`: AC 106, MM 64, AP 46, AR 44, SD 13, PC 12, AS 2 |
| ตาราง DB | ~3,822 |
