# mapping F_50_01_01_CreateSLC_From_GLC

ไฟล์ต้นทาง `conf/red/workflow/predefinemapping/F_50_01_01_CreateSLC_From_GLC.xml`

- จาก `-` → `Specialledgercostcenterupdate`
- description: Create_SPL_for_CostCenter

ตัวแปร: `$M` = หัวเอกสารต้นทาง, `$ITEM` = แถวต้นทาง, `$DESTITEM` = แถวปลายทาง, `$P` = พารามิเตอร์ workflow, `$F.{"Facade","key"}` = โหลดเอกสาร/master, `$VG` = system parameter — ดู `../calculations/04-expression-language.md`

## สูตรเติมค่า #1 — ต้นทาง `Specialledgercostcenterupdate`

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

- **ตารางลูก `GLAccountItem`** ← แถวต้นทาง = `QUERYDATA("select gltx_sum.glaccountcode, gltx_sum.glaccountname, slu_sum.specialledgerview, slu_sum.specialledgercode, slu_sum.specialledgername, glc_item.* , if(glc_item.dramount>0 and gltx_sum.totaldr>0,round(glc_item.dramount*slu_sum.dr/gltx_sum.totaldr,2),0) as dr , if(glc_item.cramount>0 and gltx_sum.totalcr>0,round(glc_item.cramount*slu_sum.cr/gltx_sum.totalcr,2),0) as cr from gltxcostcentergltxcostcenter as glc left join (select gltx.txno, gltx_item.glaccountcode, gltx_item.glaccountname, ifnull(sum(gltx_item.dramount),0) as totaldr, ifnull(sum(gltx_item.cramount),0) as totalcr from gltxgltx as gltx left join gltxgltxglaccountitem gltx_item on gltx.id=gltx_item.gltxid group by gltx.txno, gltx_item.glaccountcode) as gltx_sum on glc.flow_refdocno=gltx_sum.txno left join specialledgerupdatespecialledgerupdate as slu on gltx_sum.txno=slu.flow_refdocno and slu.status<>'cancel' left join (select slu_item.specialledgerupdateid, slu_item.glaccountcode, slu_item.specialledgerview, slu_item.specialledgercode, slu_item.specialledgername, sum(slu_item.dr) as dr, sum(slu_item.cr) as cr from specialledgerupdatespecialledgerupdateglaccountitem as slu_item group by slu_item.specialledgerupdateid, slu_item.glaccountcode, slu_item.specialledgerview, slu_item.specialledgercode) as slu_sum on slu.id=slu_sum.specialledgerupdateid and gltx_sum.glaccountcode=slu_sum.glaccountcode left join gltxcostcentergltxcostcenterglaccountitem as glc_item on glc.id=glc_item.gltxcostcenterid and gltx_sum.glaccountcode=glc_item.glaccountcode where glc.flow_refdocno='" + $M.getString("txNo") + "' and glc_item.glaccountcode is not null and (slu_sum.dr is not null or slu_sum.cr is not null)) ", "")` 
  - กลุ่ม `1` — order-no `1` ; condition `[CREATE]` ; condition-type `create` ; lookup `nolookup` ; cache-lookup `no`

| ฟิลด์ | สูตร (process-expression) | default | data-from |
|---|---|---|---|
| dr | `$ITEM.getDouble("dr")` |  |  |
| cr | `$ITEM.getDouble("cr")` |  |  |
| specialledgerview | `$ITEM.getString("specialledgerview")` |  |  |
| glaccountCode | `$ITEM.getString("glaccountCode")` |  |  |
| glaccountName | `$ITEM.getString("glaccountName")` |  |  |
| specialledgerCode | `$ITEM.getString("specialledgerCode")` |  |  |
| specialledgerName | `$ITEM.getString("specialledgerName")` |  |  |
| costcenterCode | `$ITEM.getString("costcenterCode")` |  |  |
| costcenterviewCode | `$ITEM.getString("costcenterviewCode")` |  |  |
| costcenterhierarchy1Code | `$ITEM.getString("costcenterhierarchy1Code")` |  |  |
| costcenterhierarchy2Code | `$ITEM.getString("costcenterhierarchy2Code")` |  |  |
| costcenterhierarchy3Code | `$ITEM.getString("costcenterhierarchy3Code")` |  |  |
| costcenterhierarchy4Code | `$ITEM.getString("costcenterhierarchy4Code")` |  |  |
| costcenterhierarchy5Code | `$ITEM.getString("costcenterhierarchy5Code")` |  |  |
| costcenterhierarchy6Code | `$ITEM.getString("costcenterhierarchy6Code")` |  |  |
| costcenterhierarchy7Code | `$ITEM.getString("costcenterhierarchy7Code")` |  |  |
| costcenterhierarchy8Code | `$ITEM.getString("costcenterhierarchy8Code")` |  |  |
| costcenterhierarchy9Code | `$ITEM.getString("costcenterhierarchy9Code")` |  |  |
| costcenterhierarchy10Code | `$ITEM.getString("costcenterhierarchy10Code")` |  |  |
| costcenterhierarchy11Code | `$ITEM.getString("costcenterhierarchy11Code")` |  |  |
| costcenterhierarchy12Code | `$ITEM.getString("costcenterhierarchy12Code")` |  |  |
| costcenterhierarchy13Code | `$ITEM.getString("costcenterhierarchy13Code")` |  |  |
| costcenterhierarchy14Code | `$ITEM.getString("costcenterhierarchy14Code")` |  |  |
| costcenterhierarchy15Code | `$ITEM.getString("costcenterhierarchy15Code")` |  |  |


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

**GLAccountItem** — refMasterField=SPECIALLEDGERCOSTCENTERUPDATEID

| ฟิลด์ปลายทาง | ค่าตาม schema | default | บังคับ | อื่นๆ |
|---|---|---|---|---|
| glaccountID | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountCode | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| glaccountName | (ชื่อเดียวกัน) |  |  | reference=glaccountglaccount referenceName=glaccount |
| specialledgerID | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerCode | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| specialledgerName | (ชื่อเดียวกัน) |  |  | reference=specialledgerspecialledger referenceName=specialledger |
| costcenterID | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterCode | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterName | (ชื่อเดียวกัน) |  |  | reference=costcentercostcenter referenceName=costcenter |
| costcenterviewID | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewCode | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterviewName | (ชื่อเดียวกัน) |  |  | reference=costcenterviewcostcenterview referenceName=costcenterview |
| costcenterhierarchy1ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy1Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy2ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy2Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy2Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy3ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy3Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy3Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy4ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy4Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy4Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy5ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy5Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy5Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy6ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy6Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy6Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy7ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy7Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy7Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy8ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy8Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy8Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy9ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy9Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy9Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy10ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy10Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy10Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy11ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy11Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy11Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy12ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy12Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy12Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy13ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy13Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy13Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy14ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy14Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy14Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy15ID | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy15Code | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
| costcenterhierarchy15Name | (ชื่อเดียวกัน) |  |  | reference=costcenterhierarchycostcenterhierarchy referenceName=costcenterhierarchy |
