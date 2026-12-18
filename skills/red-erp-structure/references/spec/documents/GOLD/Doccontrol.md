# Doccontrol — ใบงานเอกสารเป็นชุด / ใบงานเอกสารเป็นชุด

| รายการ | ค่า |
|---|---|
| ชนิด (model-type) | transaction |
| controller (EJB facade) | DoccontrolFacade |
| โมดูล | GOLD |
| ตารางหลัก | `doccontroldoccontrol` (UAT ~5 แถว) |
| รุ่นย่อย (businessdocumentextend) | DC,DC1,DC2,Doccontrol |
| ใช้ใน BP | API_CAPP_VENDOR_PO_AP1_PV, API_CAPP_VENDOR_PO_AP1_PV_NEW, API_CAPP_VENDOR_SO_AR1_RV, API_CAPP_VENDOR_SO_AR1_RV_NEW, API_FI_001_RV, API_FI_002_PV, API_GOLDX_CUSTOMER_PO_AP1_NEW, API_GOLDX_CUSTOMER_PO_AP1_PV_NEW, API_GOLDX_CUSTOMER_SO_AR1, API_GOLDX_CUSTOMER_SO_AR1_RV_NEW, API_GoldTrade_PO_AP1, API_GoldTrade_PO_AP1_Deposit, API_GoldTrade_PO_AP1_Deposit_NEW, API_GoldTrade_PO_AP1_NEW, API_GoldTrade_PO_AP7, API_GoldTrade_PO_AP7_NEW, API_GoldTrade_SO_AR1, API_GoldTrade_SO_AR1_NEW, API_GoldTrade_SO_AR7, API_GoldTrade_SO_AR7_NEW, API_MatchOrder_PO_AP1, API_MatchOrder_PO_AP1_NEW, API_MatchOrder_PO_AP1_UNDO, API_MatchOrder_SO_AR1, API_MatchOrder_SO_AR1_NEW, API_MatchOrder_SO_AR1_UNDO, API_PC_002_INB2, API_PC_002_INB2_2, API_PC_002_INB2_2_NEW, API_PC_002_INB2_NEW, API_PC_002_INB5, API_PC_002_INB5_NEW, API_SD_002_SaleOrder_Deposit, API_SD_002_SaleOrder_Deposit_NEW, API_SD_002_SaleOrder_Deposit_dealer, API_SD_002_SaleOrder_Deposit_dealer_NEW, API_SD_003_OUB2, API_SD_003_OUB2_NEW, API_SD_003_OUB_Deposit, API_SD_003_OUB_Deposit_NEW, API_SD_003_OUB_Deposit_dealer, API_SD_003_OUB_Deposit_dealer_NEW, API_SD_006_OB5, API_SD_006_OB5_NEW, API_SD_007_Forfeit, API_SD_007_Forfeit_NEW, CLT_001_GLTX, CLT_001_TSR, CLT_002_TSR, CLT_003_TSO, CLT_004_IB, CLT_005_OB, CLT_006_AR_TO_STX, CLT_007_IB_TO_PRC, CLT_008_AR4, CLT_009_AR5, CLT_010_OB5, CLT_011_OB5_TO_AR5_CREATE, CLT_012_OB_TO_AR4_CREATE, CLT_013_STX_PRINT, CLT_014_IB5, CLT_015_STX_PRINT_2, CLT_016_AR1_PRINT, CLT_017_AR2_PRINT, CLT_018_AR3_PRINT, CLT_019_AP1_PRINT, CLT_020_AP2_PRINT, CLT_021_AP3_PRINT, CLT_022_RV_PRINT, CLT_023_PV_PRINT, CLT_024_WHT_PRINT, CLT_025_AR1, CLT_026_AR2, CLT_027_AR3, CLT_028_AP1, CLT_029_AP2, CLT_030_AP3, CLT_031_AP4, CLT_032_AP5, CLT_033_AP6, CLT_034_AP7, CLT_035_RV, CLT_036_PV, CLT_037_WHT, GEN_AC_011_UNDO_GLTX_STX, GEN_MM_016_Work_In_Process_standard_FG |

## ฟิลด์และคอลัมน์ DB

คอลัมน์: ฟิลด์ (ชื่อใน model) · ชนิด Java · คอลัมน์ DB จริง (type/null/default/key) · ชื่อบนหน้าจอ (ไทย / อังกฤษ) · รูปแบบ UI · บังคับ · ตัวเลือก/สูตร onblur — ช่องว่าง = ไม่มีค่า

### (หัวเอกสาร) — `doccontroldoccontrol` (UAT ~5 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| ID | Integer | int | NO |  | PRI |  |  |  |  |
| activityID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| status | String | varchar(50) | NO |  |  | สถานะ / status | labelTextL |  |  |
| securityaccesskey | String | varchar(50) | NO |  |  | คีย์ล็อค / SecurityaccessKey | text |  |  |
| txType | String | varchar(50) | NO |  |  | ประเภทเอกสาร | labelTextLH |  |  |
| txNo | String | varchar(50) | NO |  | UNI | เลขที่ | labelTextLH |  | opt: txNo |
| txDate | Date | date | YES |  |  | วันที่เอกสาร | labelDate |  |  |
| refDocNo | String | varchar(50) | NO |  |  | เลขที่เอกสารอ้างอิง | labelTextLH |  |  |
| refDocDate | Date | date | YES |  |  | วันที่เอกสารอ้างอิง | labelDate |  |  |
| remark | String | varchar(50) | NO |  |  | หมายเหต / Remark | textarea |  |  |
| isConfirm | Boolean | char(1) | YES | N |  |  |  |  |  |
| confirmBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| confirmTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| isApprove | Boolean | char(1) | YES | N |  |  |  |  |  |
| approveBy | Integer | decimal(10,0) | YES | 0 |  |  |  |  |  |
| approveTime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  |  |  |  |  |
| createtime | Timestamp | timestamp | NO | CURRENT_TIMESTAMP |  | เวลาที่สร้างเอกสาร / createtime | labelTextL |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  | MUL | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| user_owner | String | varchar(64) | NO |  |  | รหัสผู้ใช้งาน / user_owner | text |  |  |
| role_owner | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งาน / role_owner | text |  |  |
| user_destination | String | varchar(64) | NO |  |  | รหัสผู้ใช้งานปลายทาง / user_destination | text |  |  |
| role_destination | String | varchar(64) | NO |  |  | สิทธิผู้ใช้งานปลายทาง / role_destination | text |  |  |
| init_type | String | varchar(64) | NO |  |  | reference จากเอกสารอื่น / init_type | select |  | opt: init_type |
| internal_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายใน / internal_refdoctype | text |  |  |
| internal_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายใน / internal_refdocno | text |  |  |
| external_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงภายนอก / external_refdoctype | text |  |  |
| external_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงภายนอก / external_refdocno | text |  |  |
| external_refdocdate | Date | date | NO |  |  | วันที่เอกสารอ้างอิงภายนอก / external_refdocdate | textDate |  |  |
| extra_check1 | Boolean | char(1) | NO | N |  | คลังสินค้า / extra_check1 | boolean |  |  |
| extra_check2 | Boolean | char(1) | NO | N |  | แบรนด์ / extra_check2 | boolean |  |  |
| extra_check3 | Boolean | char(1) | NO | N |  | ค่าส่วนลด / extra_check3 | boolean |  |  |
| extra_check4 | Boolean | char(1) | NO | N |  | ราคาอ้างอิง / extra_check4 | boolean |  |  |
| extra_check5 | Boolean | char(1) | NO | N |  | ส่วนลดอ้างอิง / extra_check5 | boolean |  |  |
| extra_check6 | Boolean | char(1) | NO | N |  | ประเภทเอกสาร / extra_check6 | boolean |  |  |
| extra_check_value | String | text | NO |  |  | อื่นๆ / extra_check_value | text |  |  |
| extra_cost_amount1 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 1 / extra_cost_amount1 | textNumber2p |  |  |
| extra_cost_amount2 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 2 / extra_cost_amount2 | textNumber2p |  |  |
| extra_cost_amount3 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 3 / extra_cost_amount3 | textNumber2p |  |  |
| extra_cost_amount4 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 4 / extra_cost_amount4 | textNumber2p |  |  |
| extra_cost_amount5 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 5 / extra_cost_amount5 | textNumber2p |  |  |
| extra_cost_amount6 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 6 / extra_cost_amount6 | textNumber2p |  |  |
| extra_cost_amount7 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 7 / extra_cost_amount7 | textNumber2p |  |  |
| extra_cost_amount8 | Double | decimal(21,5) | NO | 0.00000 |  | มูลค่าต้นทุนปรับปรุง 8 / extra_cost_amount8 | textNumber2p |  |  |
| confirm_bpname | String | varchar(64) | NO |  |  | ชื่อ BP / confirm_bpname | text |  |  |
| confirm_flowid | Integer | decimal(10,0) | NO | 0 |  | เลขที่ flowid / confirm_flowid | textNumber |  |  |
| checkdocstatus | String | varchar(64) | NO |  |  | สถานะตรวจสอบเอกสาร / checkdocstatus | text |  |  |
| movementtypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| movementtypeCode | String | varchar(64) | NO |  |  | ประเภทรายการ / movementtype | text |  |  |
| movementtypeName | String | varchar(64) | NO |  |  |  |  |  |  |
| createbyID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| createbyCode | String | varchar(64) | NO |  |  | ผู้จัดทำ / createby | text |  |  |
| createbyName | String | varchar(64) | NO |  |  |  |  |  |  |
| document_categoryID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| document_categoryCode | String | varchar(64) | NO |  |  | ประเภทงานเอกสาร / document_category | text |  |  |
| document_categoryName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `LOCKSTATUS` varchar(50), `CREATEBY` decimal(10,0), `REMOVESTATUS` varchar(50), `REFTYPE` varchar(50), `REFID` decimal(10,0), `SYSTEM_REF_DOCS` text, `SYSTEM_REF_DOCS_histry` text, `EXT_STR1` varchar(64), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE PRIMARY(id
) · doccontrol_parent_refdocno(PARENT_REFDOCNO
) · UNIQUE doccontroldoccontrol_UIL(TXNO
)

### DocumentItem — `doccontroldoccontroldocumentitem` (UAT ~6 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| refdoc_txtype | String | varchar(64) | NO |  |  | ประเภทเอกสาร / refdoc_txtype | labelText |  |  |
| refdoc_txno | String | varchar(64) | NO |  |  | เลขที่เอกสาร / refdoc_txno | labelText |  |  |
| refdoc_status | String | varchar(64) | NO |  |  | สถานะเอกสาร / refdoc_status | labelText |  |  |
| flow_refdoctype | String | varchar(64) | NO |  |  | ประเภทเอกสารต้นทาง / flow_refdoctype | text |  |  |
| flow_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารต้นทาง / flow_refdocno | text |  |  |
| flow_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่เอกสารต้นทาง / flow_refdetailorderno | eba_labelNumberR |  |  |
| flow_refdocstatus | String | varchar(64) | NO |  |  | สถานะเอกสารต้นทาง / flow_refdocstatus | labelText |  |  |
| parent_refdoctype | String | varchar(64) | NO |  |  | ประเภทใบเอกสารอ้างอิงฐาน / parent_refdoctype | text |  |  |
| parent_refdocno | String | varchar(64) | NO |  |  | เลขที่เอกสารอ้างอิงฐาน / parent_refdocno | text |  |  |
| parent_refdetailorderno | Integer | decimal(10,0) | NO | 0 |  | ลำดับที่เอกสารอ้างอิงฐาน / parent_refdetailorderno | eba_labelNumberR |  |  |
| parent_refdocstatus | String | varchar(64) | NO |  |  | สถานะเอกสารอ้างอิงฐาน / parent_refdocstatus | labelText |  |  |
| confirm_bpname | String | varchar(64) | NO |  |  | ชื่อ BP / confirm_bpname | text |  |  |
| confirm_flowid | Integer | decimal(10,0) | NO | 0 |  | เลขที่ flowid / confirm_flowid | textNumber |  |  |
| dessciption | String | varchar(64) | NO |  |  | คำอธิยาบ / dessciption | labelText |  |  |
| lineitem_status | String | varchar(64) | YES |  |  | สถานะ LineItem / lineitem_status | labelText |  |  |
| extra_status | String | varchar(64) | YES |  |  | สถานะ Extra / extra_status | labelText |  |  |
| previous_status | String | varchar(64) | NO |  |  | สถานะก่อนหน้า / previous_status | labelText |  |  |
| extra_string1 | String | varchar(64) | NO |  |  | exstr1 / extra_string1 | labelText |  |  |
| extra_string2 | String | varchar(64) | NO |  |  | exstr2 / extra_string2 | labelText |  |  |
| materialID | Integer | decimal(10,0) | NO | 0 | MUL |  |  |  |  |
| materialCode | String | varchar(64) | NO |  |  | รหัสสินค้า / material | labelText |  |  |
| materialName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DOCCONTROLID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DOCCONTROL_UIL(DOCCONTROLID
,DETAILORDERNO
) · UNIQUE PRIMARY(DOCCONTROLID
,DETAILORDERNO
) · doccontroldocumentitem_materialid_idx(MATERIALID
)

### AttachItem — `doccontroldoccontrolattachitem` (UAT ~0 แถว)

| ฟิลด์ | Java | DB type | null | default | key | ชื่อบนจอ | UI | บังคับ | ตัวเลือก / onblur |
|---|---|---|---|---|---|---|---|---|---|
| detailOrderNo | Integer | decimal(10,0) | NO | 0 | PRI | ลำดับที่ / detailOrderNo | eba_labelNumberR |  |  |
| attachfile | String | varchar(64) | NO |  |  | ไฟล์แนบ / attachfile | upload |  |  |
| description | String | varchar(64) | NO |  |  | รายละเอียด / description | labelText |  |  |
| attachfiletypeID | Integer | decimal(10,0) | NO | 0 |  |  |  |  |  |
| attachfiletypeCode | String | varchar(64) | NO |  |  | ประเภทไฟล์แนบ / attachfiletype | labelText |  |  |
| attachfiletypeName | String | varchar(64) | NO |  |  |  |  |  |  |

คอลัมน์ที่มีใน DB แต่ไม่อยู่ใน model: `DOCCONTROLID` decimal(10,0), `MODIFIEDTIMESTAMP` timestamp

index: UNIQUE DOCCONTROL_UIL(DOCCONTROLID
,DETAILORDERNO
) · UNIQUE PRIMARY(DOCCONTROLID
,DETAILORDERNO
)

## สูตรคำนวณ / เงื่อนไขบนหน้าจอ (JavaScript ที่ generate ใน webinterface)

`recal(field)` ถูกเรียกเมื่อออกจากช่อง → เรียกฟังก์ชันสูตรของช่องที่เกี่ยวข้อง · ฟังก์ชันกลาง เช่น `CALCULATE_STANDARD_FIELD_ITEM` อธิบายใน `spec/calculations/`

```js
/*RecalMaster*/function recal(field) { 
 
 try { flushAllField('updateMaster'); } catch (Exception){ } 
 try { checkAllField('updateMaster'); } catch (Exception){ }  
 
 viewConstrain();

 try { backupAllField('updateMaster'); } catch (Exception){ } ;
 return true;}
function validateConstrain() {
}
 function viewConstrain() {
}
```

## สถานะและ action (businessdocument)

- สถานะ: new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1, new, wait, wait1, wait2, active, active1, active2, cancel, cancel1, success, success1
- task: create, wait, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList, create, waitstate, print, view, newfrom, update, confirm, changestate, approve, approvetime, lock, unlock, createByModelList

## config รุ่นย่อย / ค่าเริ่มต้น / constraint (businessdocumentextend)

ตัด state/task ที่ซ้ำกับด้านบนออก · `⇒` = ค่าภายใน tag

```
business-documents type=Doccontrol
  standard
    states
    task-list
  business-document name=Doccontrol type=Doccontrol version=1
    validation enable=true end-date=unbound start-date=01/12/2016 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    states
    hidden
      attribute-member data-type=red.inf.doccontrol.doccontrol.DoccontrolModel
        attributes class-name=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel name=DocumentItem
        attributes class-name=red.inf.doccontrol.doccontrol.DoccontrolAttachItemModel name=AttachItem
  business-document name=DC type=DC version=1
    validation enable=true end-date=unbound start-date=01/12/2016 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-attribute
      init-attribute-member businessdocument-from=TSR2 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Transferstockrequest item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=txType data-to=refdoc_txtype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=status data-to=refdoc_status data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR4 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR4 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=หมายเหตุ fieldname=remark
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attributes name=ReferenceItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=Brand fieldname=ref_materialCode
            attribute caption=ส่วนลด fieldname=discount_value
            attribute caption=ราคาอ้างอิง fieldname=reference_price
            attribute caption=รหัสอ้างอิง fieldname=discount_reference
        attributes data-from=ReferenceItem data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdetailorderno data-to=parent_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR5 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR5 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})
        init-attribute-display
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=หมายเหตุ fieldname=remark
          attributes name=ReferenceItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=Brand fieldname=ref_materialCode
            attribute caption=ส่วนลด fieldname=discount_value
            attribute caption=ราคาอ้างอิง fieldname=reference_price
            attribute caption=รหัสอ้างอิง fieldname=discount_reference
        attributes data-from=ReferenceItem data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdetailorderno data-to=parent_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=GL data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Gltx inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attributes name=GLAccountItem
            attribute caption=รหัส fieldname=glaccountCode
            attribute caption=ชื่อ fieldname=glaccountName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=txType data-to=refdoc_txtype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=status data-to=refdoc_status data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_AC_005 isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer default-value=4 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=IB isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=MaterialItem data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=parent_refdetailorderno data-type=java.lang.Integer default-value=0 isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
    init-attribute
      init-attribute-member businessdocument-from=STX data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Salestaxinvoice inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ผู้จัดทำ fieldname=createbyCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attribute caption=ประเภทงานเอกสาร fieldname=document_categoryCode
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=parent_refdocno
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=role_owner data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=TSO data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Transferstock item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attribute caption=คลังต้นทาง fieldname=storagelocation_fromCode
          attribute caption=คลังปลายทาง fieldname=storagelocation_toCode
          attribute caption=วันที่ขอโอน fieldname=external_refdocdate
          attribute caption=วันที่/เวลาอนุมัติ fieldname=confirmTime
          attribute caption=ผู้ขอโอน fieldname=external_refdocno
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.doccontrol.doccontrol.DoccontrolModel
        attributes class-name=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel name=DocumentItem
        attributes class-name=red.inf.doccontrol.doccontrol.DoccontrolAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=AR1 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ผู้จัดทำ fieldname=createbyCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=parent_refdocno
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR2 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ผู้จัดทำ fieldname=createbyCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=parent_refdocno
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR3 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String isGroup=false process-expression=Y
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String default-value=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code") isGroup=false
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ผู้จัดทำ fieldname=createbyCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=parent_refdocno
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP2 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ผู้จัดทำ fieldname=createbyCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=parent_refdocno
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=extra_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP1 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ผู้จัดทำ fieldname=createbyCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=parent_refdocno
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=RV data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Rv inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ผู้จัดทำ fieldname=createbyCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=parent_refdocno
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=txNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=PV data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Pv inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ผู้จัดทำ fieldname=createbyCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ประเภทรายกานร fieldname=movementtypeCode
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=parent_refdocno
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP3 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ผู้จัดทำ fieldname=createbyCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=parent_refdocno
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=WHT data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Taxtx inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ผู้จัดทำ fieldname=createbyCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=ประเภทเอกสารปลายทาง fieldname=flow_refdocno
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=parent_refdocno
          attributes name=WitholdingTaxItem
            attribute caption=สินค้า fieldname=taxtypeCode
            attribute caption=ชื่อสินค้า fieldname=taxtypeName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
  business-document name=DC1 type=DC1 version=1
    validation enable=true end-date=unbound start-date=01/12/2016 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-attribute
      init-attribute-member businessdocument-from=TSO data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Transferstock item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
    states
    hidden
      attribute-member data-type=red.inf.doccontrol.doccontrol.DoccontrolModel
        attributes class-name=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel name=DocumentItem
        attributes class-name=red.inf.doccontrol.doccontrol.DoccontrolAttachItemModel name=AttachItem
    init-value
      init-attribute-member
        attributes class-name=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel name=DocumentItem
          attribute data-type=java.lang.String name=lineitem_status process-expression=N
        attributes class-name=red.inf.doccontrol.doccontrol.DoccontrolAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=AR4 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR4 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=หมายเหตุ fieldname=remark
          attributes name=ReferenceItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=Brand fieldname=ref_materialCode
            attribute caption=ส่วนลด fieldname=discount_value
            attribute caption=ราคาอ้างอิง fieldname=reference_price
            attribute caption=รหัสอ้างอิง fieldname=discount_reference
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"status"}
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_FI_005_AR4 isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?8:12)
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR5 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR5 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})
        init-attribute-display
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=หมายเหตุ fieldname=remark
          attributes name=ReferenceItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=Brand fieldname=ref_materialCode
            attribute caption=ส่วนลด fieldname=discount_value
            attribute caption=ราคาอ้างอิง fieldname=reference_price
            attribute caption=รหัสอ้างอิง fieldname=discount_reference
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_FI_005_AR5 isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?8:12)
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=GL data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Gltx item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=GL isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ชื่อสาขา fieldname=branchName
          attributes name=GLAccountItem
            attribute caption=รหัส fieldname=glaccountCode
            attribute caption=ชื่อ fieldname=glaccountName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"status"}
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_AC_005 isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer default-value=4 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=IB isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdetailorderno data-type=java.lang.Integer default-value=0 isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_PC_005 isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer default-value=4 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=IB5 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=IB5 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdetailorderno data-type=java.lang.Integer default-value=0 isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_PC_006 isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("new1")?5:8
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=OB isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=จำนวนสินค้า fieldname=quantity
            attribute caption=ราคา fieldname=amount
            attribute caption=ส่วนลด fieldname=discount_amount
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdetailorderno data-type=java.lang.Integer default-value=0 isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_SD_002_Outbound isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer default-value=4 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB5 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=OB5 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdetailorderno data-type=java.lang.Integer default-value=0 isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"status"}
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_SD_006 isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer default-value=5 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=TSR2 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Transferstockrequest inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=TSR2 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attribute caption=คลังต้นทาง fieldname=storagelocation_fromCode
          attribute caption=คลังปลายทาง fieldname=storagelocation_toCode
          attribute caption=วันที่สร้าง fieldname=createtime
          attribute caption=ผู้ขอโอน fieldname=createbyName
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_MM_013_MovingRequest isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer default-value=12 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR1 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeCode
          attribute caption=ชื่อประเภทรายการ fieldname=movementtypeName
          attribute caption=คู่ค้า fieldname=vat_businesspartnerCode
          attribute caption=ชื่อคู่ค้า fieldname=vat_businesspartner_name
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ชื่อสาขา fieldname=branchName
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=ชื่อจุดขาย fieldname=outletName
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=มูลค่า fieldname=amount
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"status"}
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_FI_005_AR1 isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer default-value=4 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR1 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR1 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_005_AR1
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR2 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR1 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_005_AR2
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR3 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR3 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp default-value=(new java.sql.Timestamp(System.currentTimeMillis())) isGroup=false
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_005_AR3
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13)
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP2 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AP2 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_001_AP2
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP4 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=txNo data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AP4 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_001_AP4
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP5 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AP5 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_001_AP5
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP6 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AP6 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_001_AP6
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=WHT data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Taxtx inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String isGroup=false process-expression=DC1
        attribute data-to=refDocNo data-type=java.lang.String isGroup=false process-expression=WHT
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txDate data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=สถานะเอกสาร fieldname=status
          attributes name=WitholdingTaxItem
            attribute caption=สินค้า fieldname=taxtypeCode
            attribute caption=ชื่อสินค้า fieldname=taxtypeName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_015_WHT
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP3 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AP3 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_001_AP3
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP1 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR1 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txType data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String default-value=$ITEM.{"flow_refdocno"} isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_001_AP1
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AP7 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ap inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AP7 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attribute caption=ลูกค้า fieldname=businesspartnerCode
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_001_AP7
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=RV data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Rv inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=RV isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารต้นทาง fieldname=flow_refdocno
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_006_RV
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=PV data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Pv inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String isGroup=false process-expression=DC1
        attribute data-to=refDocNo data-type=java.lang.String isGroup=false process-expression=PV
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC1" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=สาขา fieldname=branchCode
          attribute caption=เวลาที่สร้างเอกสาร fieldname=createtime
          attribute caption=ประเภทเอกสารต้นทาง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสาสรต้นทาง fieldname=flow_refdocno
          attributes name=MaterialItem
            attribute caption=สินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String isGroup=false process-expression=waitprocess
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocno"}
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"flow_refdocstatus"}
          attribute data-to=confirm_bpname data-type=java.lang.String isGroup=false process-expression=GEN_FI_002_PV
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?9:13
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
  business-document name=DC2 type=DC2 version=1
    validation enable=true end-date=unbound start-date=01/12/2016 suspend=false
    action-list
      action name=create
        tasks
      action name=waitstate
        tasks
      action name=print
        tasks
      action name=view
        tasks
      action name=newfrom
        tasks
      action name=update
        tasks
      action name=confirm
        tasks
      action name=changestate
        tasks
      action name=approve
        tasks
      action name=approvetime
        tasks
      action name=lock
        tasks
      action name=unlock
        tasks
      action name=createByModelList
        tasks
    constraints
      constraint name=postProductAvaliable-positive-only value=true
    init-attribute
      init-attribute-member businessdocument-from=GL data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Gltx item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attributes name=GLAccountItem
            attribute caption=รหัส fieldname=glaccountCode
            attribute caption=ชื่อ fieldname=glaccountName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=txType data-to=refdoc_txtype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=status data-to=refdoc_status data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=TSO data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Transferstock item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=refDocNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=TSR2 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Transferstockrequest inittype=many2one item-from=Master
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-from=txType data-to=refdoc_txtype data-type=java.lang.String isGroup=false
          attribute data-from=txNo data-to=refdoc_txno data-type=java.lang.String isGroup=false
          attribute data-from=status data-to=refdoc_status data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdoctype data-to=flow_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=flow_refdocno data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=parent_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_MM_005_TransferStockRequest isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer default-value=3 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=IB data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Inbounddelivery inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC1 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=IB isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "PO" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchName
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=parent_refdetailorderno data-type=java.lang.Integer default-value=0 isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_PC_005_Inbound isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer default-value=4 isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=AR4 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC2 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR4 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=หมายเหตุ fieldname=remark
          attributes name=ReferenceItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=Brand fieldname=ref_materialCode
            attribute caption=ส่วนลด fieldname=discount_value
            attribute caption=ราคาอ้างอิง fieldname=reference_price
            attribute caption=รหัสอ้างอิง fieldname=discount_reference
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
          attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"status"}
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_FI_005_AR4 isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?8:12)
          attribute data-to=previous_status data-type=java.lang.String isGroup=false process-expression=$M.{"status"}
    init-attribute
      init-attribute-member businessdocument-from=AR5 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Ar inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=AR5 isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "DC" , $M.{"document_categoryCode"})
        init-attribute-display
          attribute caption=จุดขาย fieldname=outletCode
          attribute caption=คู่ค้า fieldname=vat_businesspartnerName
          attribute caption=หมายเหตุ fieldname=remark
          attributes name=ReferenceItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=Brand fieldname=ref_materialCode
            attribute caption=ส่วนลด fieldname=discount_value
            attribute caption=ราคาอ้างอิง fieldname=reference_price
            attribute caption=รหัสอ้างอิง fieldname=discount_reference
        attributes data-from=itemReferenceDoc data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$ITEM.{"txNo"}
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=$ITEM.{"status"}
          attribute data-to=confirm_bpname data-type=java.lang.String default-value=GEN_FI_005_AR5 isGroup=false
          attribute data-to=confirm_flowid data-type=java.lang.Integer isGroup=false process-expression=$ITEM.{"status"}.equals("wait")?4:($ITEM.{"status"}.equals("wait1")?8:12)
    states
    hidden
      attribute-member data-type=red.inf.doccontrol.doccontrol.DoccontrolModel
        attributes class-name=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel name=DocumentItem
        attributes class-name=red.inf.doccontrol.doccontrol.DoccontrolAttachItemModel name=AttachItem
    init-attribute
      init-attribute-member businessdocument-from=OB data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC2 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=OB isGroup=false
        attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=external_refdoctype data-type=java.lang.String default-value=storagelocationtoCode isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC2" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC2" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC2" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ประเภทเอกสารอ้างอิง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=flow_refdocno
          attribute caption=เลขที่เอกสารต้นทาง fieldname=parent_refdocno
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=จำนวนสินค้า fieldname=quantity
            attribute caption=ราคา fieldname=amount
            attribute caption=ส่วนลด fieldname=discount_value
        attributes data-from=MaterialItem data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdocno"}
          attribute data-to=parent_refdetailorderno data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String default-value=1 isGroup=false
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
    init-attribute
      init-attribute-member businessdocument-from=OB5 data-type=red.inf.doccontrol.doccontrol.DoccontrolModel documenttype-from=Outbounddelivery inittype=many2one item-from=Master
        attribute data-to=txType data-type=java.lang.String default-value=DC2 isGroup=false
        attribute data-to=refDocNo data-type=java.lang.String default-value=OB5 isGroup=false
        attribute data-from=remark data-to=remark data-type=java.lang.String isGroup=false
        attribute data-to=createtime data-type=java.sql.Timestamp isGroup=false process-expression=(new java.sql.Timestamp(System.currentTimeMillis()))
        attribute data-from=txType data-to=flow_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=txNo data-to=flow_refdocno data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdoctype data-to=parent_refdoctype data-type=java.lang.String isGroup=false
        attribute data-from=flow_refdocno data-to=parent_refdocno data-type=java.lang.String isGroup=false
        attribute data-to=user_owner data-type=java.lang.String isGroup=false process-expression=$CURRENTUSERNAME
        attribute data-to=role_destination data-type=java.lang.String default-value=autoaction isGroup=false
        attribute data-to=init_type data-type=java.lang.String default-value=Y isGroup=false
        attribute data-to=external_refdoctype data-type=java.lang.String default-value=outlet isGroup=false
        attribute data-to=checkdocstatus data-type=java.lang.String default-value=wait isGroup=false
        attribute data-to=movementtypeCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC2" , $M.{"movementtypeCode"})
        attribute data-to=movementtypeName data-type=java.lang.String isGroup=false process-expression=$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC2" , $M.{"movementtypeCode"})}==null?"":$F.{"MovementtypeFacade",red.plugin.core.CoreFunction.getMovementTypeTo($M.{"txType"}, "", "DC2" , $M.{"movementtypeCode"})}.getProperty("name")
        attribute data-to=createbyCode data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("code")
        attribute data-to=createbyName data-type=java.lang.String isGroup=false process-expression=$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}==null?"":$F.{"EmployeeFacade","username="+$CURRENTUSERNAME}.getProperty("name")
        attribute data-to=document_categoryCode data-type=java.lang.String isGroup=false process-expression=red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})
        attribute data-to=document_categoryName data-type=java.lang.String isGroup=false process-expression=$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}==null?"":$F.{"DocumentcategoryFacade",red.plugin.core.CoreFunction.getDocumentCategoryTo($M.{"txType"}, "", "PO" , $M.{"document_categoryCode"})}.getProperty("name")
        init-attribute-display
          attribute caption=ประเภทรายการ fieldname=movementtypeName
          attribute caption=สาขา fieldname=branchCode
          attribute caption=ประเภทเอกสารอ้างอิง fieldname=flow_refdoctype
          attribute caption=เลขที่เอกสารอ้างอิง fieldname=flow_refdocno
          attribute caption=ประเภทเอกสารต้นทาง fieldname=parent_refdocno
          attributes name=MaterialItem
            attribute caption=รหัสสินค้า fieldname=materialCode
            attribute caption=ชื่อสินค้า fieldname=materialName
            attribute caption=จำนวนสินค้า fieldname=quantity
            attribute caption=ราคา fieldname=amount
            attribute caption=ส่วนลด fieldname=discount_amount
        attributes data-from=MaterialItem data-to=DocumentItem data-type=red.inf.doccontrol.doccontrol.DoccontrolDocumentItemModel
          attribute data-to=flow_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"txType"}
          attribute data-to=flow_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"txNo"}
          attribute data-from=detailOrderNo data-to=flow_refdetailorderno data-type=java.lang.Integer isGroup=false
          attribute data-to=flow_refdocstatus data-type=java.lang.String default-value=waitprocess isGroup=false
          attribute data-to=parent_refdoctype data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdoctype"}
          attribute data-to=parent_refdocno data-type=java.lang.String isGroup=false process-expression=$M.{"flow_refdocno"}
          attribute data-to=parent_refdetailorderno data-type=java.lang.Integer default-value=1 isGroup=false
          attribute data-to=parent_refdocstatus data-type=java.lang.String isGroup=false process-expression=1
          attribute data-to=lineitem_status data-type=java.lang.String default-value=N isGroup=false
```

## predefinemapping ที่สร้าง/อัปเดตเอกสารนี้

`BTNC_01_02_04_Create_DC_from_OB_POS_Sale`, `BTNC_01_02_05_Update_DC_OB_Confirm`, `BTNC_01_04_01_Create_OB_From_webservice`, `BTNC_01_04_02_Create_AR_From_webservice`, `BTNC_01_04_02_Create_RV_From_webservice`, `BTNC_01_04_02_Update_DC_All`, `BTNC_01_04_02_Update_DC_From_AP`, `BTNC_01_04_02_Update_DC_From_AR`, `BTNC_01_04_02_Update_DC_From_AR5`, `BTNC_01_04_02_Update_DC_From_OB`, `BTNC_01_04_02_Update_DC_From_RV`, `BTNC_01_04_03_Create_IB_From_webservice`, `BTNC_01_04_04_Create_GI_From_webservice`, `Create_DC_From_OB_API`, `Create_DC_From_PO_webservice`, `Create_DC_From_RV_webservice`, `Create_DC_From_SO_webservice`, `F_32_02_02_Collective_Confirm`, `F_32_02_02_Collective_Confirm_sequence`, `GEN_AC_ATX_Create_DC_UNDO_GLTX_STX`, `GoldTrade_API_Update_DC_From_AP7`, `GoldTrade_API_Update_DC_From_GI`, `Update_DC_From_AP`, `Update_DC_From_AP1_API`, `Update_DC_From_AR`, `Update_DC_From_AR1_API`, `Update_DC_From_PO_AP1_UNDO`, `Update_DC_From_PO_AP1_UNDO_CANCEL_PO`, `Update_DC_From_SO_AR1_UNDO`, `Update_DC_From_SO_AR1_UNDO_CANCEL_SO`

(รายละเอียด field-by-field อยู่ในการ์ด process ของ BP ที่เรียกใช้)

