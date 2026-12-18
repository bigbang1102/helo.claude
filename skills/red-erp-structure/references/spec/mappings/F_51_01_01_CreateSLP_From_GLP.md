# mapping F_51_01_01_CreateSLP_From_GLP

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_51_01_01_CreateSLP_From_GLP.xml`

- จาก `-` → `Specialledgerprofitcenterupdate`
- description: Create SPL from GLP

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Specialledgerprofitcenterupdate`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| txType |  | `SLC` |  |
| txDate | `$M.getDate("txDate")` |  |  |
| refDocDate | `$M.getDate("txDate")` |  |  |
| remark | `$M.getString("remark")` |  |  |
| createtime | `CURRENTTIMES()` |  |  |
| flow_refdoctype | `$M.getString("txType")` |  |  |
| flow_refdocno | `$M.getString("txNo")` |  |  |
| parent_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| parent_refdocno | `$M.getString("flow_refdocno")` |  |  |
| user_owner | `$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME)==null?"":$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("username")` |  |  |
| fiscalyears | `$M.getInt("fiscalyears")` |  |  |
| period | `$M.getInt("period")` |  |  |
| description | `$M.getString("post_remark")` |  |  |
| internal_refdoctype | `$M.getString("flow_refdoctype")` |  |  |
| internal_refdocno | `$M.getString("flow_refdocno")` |  |  |
| external_refdocdate | `$M.getDate("txDate")` |  |  |
| movementtypeCode |  | `BE-01` |  |
| createbyCode | `$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME)==null?"":$F.getModel("EmployeeFacade","username="+$CURRENTUSERNAME).getProperty("code")` |  |  |

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `QUERYDATA("select glp.txno as glp_txno, slu.txno as slu_txno, gltx_sum.glaccountcode , slu_sum.specialledgerview, slu_sum.specialledgercode, glp_item.* , if(glp_item.dramount>0 and gltx_sum.totaldr>0,round(glp_item.dramount*slu_sum.dr/gltx_sum.totaldr,2),0) as dr , if(glp_item.cramount>0 and gltx_sum.totalcr>0,round(glp_item.cramount*slu_sum.cr/gltx_sum.totalcr,2),0) as cr from gltxprofitcentergltxprofitcenter as glp left join (select gltx.txno, gltx_item.glaccountcode, ifnull(sum(gltx_item.dramount),0) as totaldr, ifnull(sum(gltx_item.cramount),0) as totalcr from gltxgltx as gltx left join gltxgltxglaccountitem gltx_item on gltx.id=gltx_item.gltxid group by gltx.txno, gltx_item.glaccountcode) as gltx_sum on glp.flow_refdocno=gltx_sum.txno left join specialledgerupdatespecialledgerupdate as slu on gltx_sum.txno=slu.flow_refdocno and slu.status<>'cancel' left join (select slu_item.specialledgerupdateid, slu_item.glaccountcode, slu_item.specialledgerview, slu_item.specialledgercode, sum(slu_item.dr) as dr, sum(slu_item.cr) as cr from specialledgerupdatespecialledgerupdateglaccountitem as slu_item group by slu_item.specialledgerupdateid, slu_item.glaccountcode, slu_item.specialledgerview, slu_item.specialledgercode) as slu_sum on slu.id=slu_sum.specialledgerupdateid and gltx_sum.glaccountcode=slu_sum.glaccountcode left join gltxprofitcentergltxprofitcenterglaccountitem as glp_item on glp.id=glp_item.gltxprofitcenterid where glp.flow_refdocno='" + $M.getString("txNo") + "' and (slu_sum.dr is not null or slu_sum.cr is not null) ", "")` 
  - กลุ่ม `1` — order-no `1` ; condition-type `update` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dr | `$ITEM.getDouble("dr")` |  |  |
| cr | `$ITEM.getDouble("cr")` |  |  |
| specialledgerview | `$ITEM.getString("specialledgerview")` |  |  |
| profitcenterhierarchy1Code | `$ITEM.getString("profitcenterhierarchy1Code")` |  |  |
| profitcenterhierarchy2Code | `$ITEM.getString("profitcenterhierarchy2Code")` |  |  |
| profitcenterhierarchy3Code | `$ITEM.getString("profitcenterhierarchy3Code")` |  |  |
| profitcenterhierarchy4Code | `$ITEM.getString("profitcenterhierarchy4Code")` |  |  |
| profitcenterhierarchy5Code | `$ITEM.getString("profitcenterhierarchy5Code")` |  |  |
| profitcenterhierarchy6Code | `$ITEM.getString("profitcenterhierarchy6Code")` |  |  |
| profitcenterhierarchy7Code | `$ITEM.getString("profitcenterhierarchy7Code")` |  |  |
| profitcenterhierarchy8Code | `$ITEM.getString("profitcenterhierarchy8Code")` |  |  |
| profitcenterhierarchy9Code | `$ITEM.getString("profitcenterhierarchy9Code")` |  |  |
| profitcenterhierarchy10Code | `$ITEM.getString("profitcenterhierarchy10Code")` |  |  |
| profitcenterhierarchy11Code | `$ITEM.getString("profitcenterhierarchy11Code")` |  |  |
| profitcenterhierarchy12Code | `$ITEM.getString("profitcenterhierarchy12Code")` |  |  |
| profitcenterhierarchy13Code | `$ITEM.getString("profitcenterhierarchy13Code")` |  |  |
| profitcenterhierarchy14Code | `$ITEM.getString("profitcenterhierarchy14Code")` |  |  |
| profitcenterhierarchy15Code | `$ITEM.getString("profitcenterhierarchy15Code")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountCode")` |  |  |
| glaccountName | `$ITEM.getString("glaccountName")` |  |  |
| specialledgerCode | `$ITEM.getString("specialledgerCode")` |  |  |
| specialledgerName | `$ITEM.getString("glaccountName")` |  |  |


## schema ปลายทาง (เฉพาะฟิลด์ที่ไม่ได้คัดลอกชื่อตรงตัว)

**หัวเอกสาร**

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| movementtypeID | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeCode | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| movementtypeName | (ชื่อเดียวกัน) |  |  | reference=movementtypemovementtype referenceName=movementtype |
| createbyID | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyCode | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| createbyName | (ชื่อเดียวกัน) |  |  | reference=employeeemployee referenceName=employee |
| document_categoryID | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryCode | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |
| document_categoryName | (ชื่อเดียวกัน) |  |  | reference=documentcategorydocumentcategory referenceName=documentcategory |

**GLAccountItem** — refMasterField=SPECIALLEDGERPROFITCENTERUPDATEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| specialledgerID | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerCode | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerName | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
