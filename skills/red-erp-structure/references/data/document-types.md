# ทะเบียนเอกสาร (Document Types) ทั้งระบบ

ที่มา: `redjaka.ear/conf/red/workflow/documenttype/*/*.xml` บนเครื่อง 233 (ดึงมา 2026-12-18) + ชื่อเมนูจากตาราง `usermenu` ใน red2

- model_type: `master` = ข้อมูลหลัก, `transaction` = เอกสารรายการ, `backend` = เอกสารลงบัญชี/ประมวลผลเบื้องหลัง (ไม่มีหน้าจอให้คีย์)
- main table = ตารางหัวเอกสาร (`<folder><folder>` เช่น `prpr`), child tables = ตาราง item (FK = `<DOC>ID` เช่น `PRID`)
- variants = รหัสเอกสารย่อยจาก `businessdocumentextend` (ใช้เป็นชื่อ business-document ใน flow เช่น AP1..AP7)
- rows* = จำนวนแถวโดยประมาณของ main table ใน red2 (UAT, information_schema.TABLE_ROWS ณ 2026-12-18 — InnoDB เป็นค่าประมาณ; 0 = ยังไม่เคยใช้ใน UAT ไม่ได้แปลว่าไม่มีในระบบ)
- menu = ชื่อที่โชว์ในเมนู (`usermenu.displayname` ที่ requestName ตรงกัน), roles = จำนวน role ที่มีเมนูนี้

รวม 642 ชนิด: backend 42, master 339, transaction 261

## model_type = transaction

| เอกสาร | menu (ชื่อไทย) | variants | controller | main table | rows* | #attr | child tables |
|---|---|---|---|---|---|---|---|
| Activity | - | ATV | ActivityFacade | activityactivity | 0 | 54 | activityactivityattachitem |
| Actualstockdata | ใบตรวจนับ stockจริง (roles 2) | ACD | ActualstockdataFacade | actualstockdataactualstockdata | 0 | 105 | actualstockdataactualstockdatamaterialitem, actualstockdataactualstockdataattachitem, actualstockdataactualstockdataserialnumberitem |
| Actualtaskupdate | Actual Task Update (roles 2) | ATU | ActualtaskupdateFacade | actualtaskupdateactualtaskupdate | 0 | 58 |  |
| Adjustassets | adjustassets / ใบปรับปรุงปริมาณทรัพย์สิน (roles 8) | ASJ | AdjustassetsFacade | adjustassetsadjustassets | 0 | 84 | adjustassetsadjustassetsassetitem |
| Adjuststock | Adjuststock / ใบปรับปรุงจำนวนสินค้า (AJ) (roles 36) | AJ | AdjuststockFacade | adjuststockadjuststock | 13 | 159 | adjuststockadjuststockmaterialitem, adjuststockadjuststockattachitem, adjuststockadjuststockserialnumberadditem, adjuststockadjuststockserialnumberdeleteitem |
| Adjusttax | ใบปรับปรุงภาษี (ATX) (roles 3) | ATX | AdjusttaxFacade | adjusttaxadjusttax | 0 | 84 | adjusttaxadjusttaxoutputtaxitem, adjusttaxadjusttaxinputtaxitem |
| Adjusttaxtx | ใบปรับปรุงใบนำส่งภาษีหัก ณ ที่จ่าย (AWF) (roles 3) | AWF | AdjusttaxtxFacade | adjusttaxtxadjusttaxtx | 0 | 65 | adjusttaxtxadjusttaxtxwitholdingtaxitem |
| Adv | adv / FI-AP (roles 2) |  | AdvFacade | advadv | 0 | 86 | advadvmaterialitem, advadvglitem, advadvopenitem, advadvattachitem |
| Ap | ap / ใบเพิ่มหนี้จากการซื้อ (AP6) (roles 41) | AP1, AP2, AP3, AP4, AP5, AP6, AP7, AP7_DRAFT, APD, APS, QAP | ApFacade | apap | 41 | 606 | apapmaterialitem, apapreferencetaxinvoiceitem, apapprepaiditem, apapdeposititem, apapinvoiceitem, apappaymentitem, apapcreditnoteitem, apapwitholdingtaxitem, apapmanageinvoiceitem, apapattachitem, apapreferenceitem, apapdistributecostcenteritem, apapglaccountitem, apapsubledgeritem, apapspecialledgeritem, apapprofitcenterglitem, apapcostcenterglitem |
| Apmedium | apmedium / เช็คจ่าย (roles 27) | APM | ApmediumFacade | apmediumapmedium | 6 | 52 |  |
| Apopenitem | apopenitem (roles 1) | APO | ApopenitemFacade | apopenitemapopenitem | 0 | 37 | apopenitemapopenitemglaccountitem |
| Applicationform | applicationform / แบบฟอร์มใบสมัครงาน (roles 2) |  | ApplicationformFacade | applicationformapplicationform | 0 | 65 | applicationformapplicationformhrevaluationitem, applicationformapplicationformoaevaluationitem |
| Apspecialsubledgerupdate | ใบบันทึกเจ้าหนี้รายตัวพิเศษ (APSU) (roles 1) | APSU | ApspecialsubledgerupdateFacade | apspecialsubledgerupdateapspecialsubledgerupdate | 0 | 60 | apspecialsubledgerupdateapspecialsubledgerupdateglaccountitem |
| Apsubledgerupdate | apsubledgerupdate / ใบบันทึกเจ้าหนี้รายตัว (APU) (roles 27) | APU | ApsubledgerupdateFacade | apsubledgerupdateapsubledgerupdate | 18 | 69 | apsubledgerupdateapsubledgerupdateglaccountitem |
| Ar | ใบตั้งลูกหนี้ขายสินค้า (AR4) / ใบเพิ่มหนี้จากการขาย (AR6) (roles 45) | AR1, AR2, AR3, AR4, AR5, AR6, AR7, AR7_DRAFT, ARC, ARD, ARS, QAR | ArFacade | arar | 57 | 652 | ararmaterialitem, ararreferencetaxinvoiceitem, ararprepaiditem, arardeposititem, ararinvoiceitem, ararbillingitem, ararpaymentitem, ararwitholdingtaxitem, ararcreditnoteitem, ararreturnpaymentitem, ararreferenceitem, arardistributeprofitcenteritem, ararsubledgeritem, ararspecialledgeritem, ararprofitcenterglitem, ararcostcenterglitem, ararglaccountitem, ararattachitem |
| Armedium | รายการรับเงิน (ARM) / เช็ครับ (roles 27) | ARM, Armedium_2, Armedium_3 | ArmediumFacade | armediumarmedium | 5 | 51 |  |
| Aropenitem | aropenitem (roles 1) | ARO | AropenitemFacade | aropenitemaropenitem | 0 | 37 | aropenitemaropenitemglaccountitem |
| Arspecialsubledgerupdate | ใบบันทึกลูกหนี้รายตัวพิเศษ (ARSU) (roles 1) | ARSU | ArspecialsubledgerupdateFacade | arspecialsubledgerupdatearspecialsubledgerupdate | 4 | 67 | arspecialsubledgerupdatearspecialsubledgerupdateglaccountitem |
| Arsubledgerupdate | arsubledgerupdate / ใบบันทึกลูกหนี้รายตัว (ARU) (roles 27) | ARU | ArsubledgerupdateFacade | arsubledgerupdatearsubledgerupdate | 8 | 69 | arsubledgerupdatearsubledgerupdateglaccountitem |
| Autoreconcile | autoreconcile (roles 1) | BSR | AutoreconcileFacade | autoreconcileautoreconcile | 0 | 22 |  |
| Bankreconcile | bankreconcile / CO-Bankreconcile (roles 2) | BSR | BankreconcileFacade | bankreconcilebankreconcile | 0 | 23 |  |
| Bankstatement | AC-Bankstatement / รายการเคลื่อนไหวบัญชีเงินฝาก (roles 29) | BST | BankstatementFacade | bankstatementbankstatement | 4 | 63 | bankstatementbankstatementbankstatementitem, bankstatementbankstatementreferenceitem |
| Billing | billing (roles 1) | BL | BillingFacade | billingbilling | 0 | 24 | billingbillingbillingdocitem |
| Boardcomment | boardcomment (roles 1) |  | BoardcommentFacade | boardcommentboardcomment | 0 | 23 |  |
| Budgetupdate | ใบบันทึกงบประมาณ (BGU) (roles 11) | BGU | BudgetupdateFacade | budgetupdatebudgetupdate | 170 | 60 | budgetupdatebudgetupdatebudgetitem, budgetupdatebudgetupdateattachitem |
| Calculatedepreciation | calculatedepreciation / ประมวลผลคำนวณค่าเสื่อม (roles 2) |  | CalculatedepreciationFacade | calculatedepreciationcalculatedepreciation | 0 | 41 | calculatedepreciationcalculatedepreciationassetitem, calculatedepreciationcalculatedepreciationreminderitem |
| Campaignsocial | สร้าง Campaign Social (roles 1) | CPS | CampaignsocialFacade | campaignsocialcampaignsocial | 23 | 55 | campaignsocialcampaignsocialprospectitem |
| Cashflowdata | - |  | CashflowdataFacade | cashflowdatacashflowdata | 0 | 37 | cashflowdatacashflowdatamaterialitem |
| Caution | caution / แบบฟอร์มตักเตือน/ลงโทษพนักงาน (roles 2) |  | CautionFacade | cautioncaution | 0 | 37 |  |
| Centercontactinter1 | centercontactinter1 / ระบุเอกสารที่ต้องการ (roles 2) |  | Centercontactinter1Facade | centercontactinter1centercontactinter1 | 0 | 48 | centercontactinter1centercontactinter1itemrequest |
| Centercontactinter2 | centercontactinter2 / ออกจดหมาย (roles 2) |  | Centercontactinter2Facade | centercontactinter2centercontactinter2 | 0 | 46 | centercontactinter2centercontactinter2itemrequest |
| Centercontactinter3 | centercontactinter3 / ยืนยันเอกสารที่ต้องการ (roles 2) |  | Centercontactinter3Facade | centercontactinter3centercontactinter3 | 0 | 45 | centercontactinter3centercontactinter3itemrequest |
| Centercontactinter4 | centercontactinter4 / GHB แจ้งรายละเอียด (roles 2) |  | Centercontactinter4Facade | centercontactinter4centercontactinter4 | 0 | 47 |  |
| Centercontactinter5 | centercontactinter5 / ส่งเอกสารให้ลูกค้า (roles 2) |  | Centercontactinter5Facade | centercontactinter5centercontactinter5 | 0 | 42 |  |
| Cff | - |  | CffFacade | cffcff | ไม่มีตาราง | 125 | cffcffcashindocitem, cffcffcashoutdocitem, cffcffcashindataitem, cffcffcashoutdataitem, cffcffplandateitem, cffcffsourcedocitem, cffcffplanitem |
| Changemedium | changemedium / เปลี่ยนเช็คจ่าย (roles 2) | CM | ChangemediumFacade | changemediumchangemedium | 0 | 56 | changemediumchangemediumoldmediumitem, changemediumchangemediumnewmediumitem |
| Changeposoutbounddelivery | Change Doc POSOB (roles 1) | CPOSOB | ChangeposoutbounddeliveryFacade | changeposoutbounddeliverychangeposoutbounddelivery | 0 | 59 |  |
| Changepurchasetaxinvoice | - | CPTX | ChangepurchasetaxinvoiceFacade | changepurchasetaxinvoicechangepurchasetaxinvoice | 0 | 51 |  |
| Changesalestaxinvoice | แก้ไขข้อมูลลูกค้าใบกำกับภาษีขาย(CSTX) (roles 3) | CSTX | ChangesalestaxinvoiceFacade | changesalestaxinvoicechangesalestaxinvoice | 3 | 50 |  |
| Changetaxtx | - | CWHT | ChangetaxtxFacade | changetaxtxchangetaxtx | 0 | 40 |  |
| Chequemanagement | การจัดการเช็ค (CQM) (roles 1) | CQM | ChequemanagementFacade | chequemanagementchequemanagement | 0 | 71 | chequemanagementchequemanagementapmitem, chequemanagementchequemanagementarmitem, chequemanagementchequemanagementattachitem |
| Clearing | clearing / ใบปรับปรุงเจ้าหนี้ (CAP) (roles 27) | CAP, CAR, CE | ClearingFacade | clearingclearing | 2 | 110 | clearingclearingaritem, clearingclearingapitem, clearingclearingsalestaxinvoiceitem, clearingclearingpurchasetaxinvoiceitem, clearingclearingattachitem |
| Clr | ใบวางบิล (CLR) / ใบเคลียร์เงินทดลอง (roles 24) |  | ClrFacade | clrclr | 0 | 172 | clrclrinvoiceitem, clrclrreferencetaxinvoiceitem, clrclraritem, clrclrapitem, clrclrreferenceitem, clrclrsettlementitem, clrclrattachitem |
| Contactactivity | Contact Activity / ประวัติการติดต่อ (Contact Activity) (roles 3) | CAC | ContactactivityFacade | contactactivitycontactactivity | 3 | 96 | contactactivitycontactactivityattachitem |
| Contract | Contract / ใบสัญญา (CONTRACT) (roles 12) | CO | ContractFacade | contractcontract | 0 | 218 | contractcontractmaterialitem, contractcontractdeliveryitem, contractcontractpaymentitem, contractcontracttoleranceitem, contractcontractdistributecostcenteritem, contractcontractattachitem |
| Costallocationupdate | - | CAL | CostallocationupdateFacade | costallocationupdatecostallocationupdate | 0 | 95 | costallocationupdatecostallocationupdatecostcenterformitem, costallocationupdatecostallocationupdatecostcentertoitem, costallocationupdatecostallocationupdateintercompanyitem, costallocationupdatecostallocationupdateattachitem |
| Countingassets | as-CountingAsset / ใบตรวจนับสินทรัพย์ (roles 8) | ASC | CountingassetsFacade | countingassetscountingassets | 0 | 92 | countingassetscountingassetsassetitem, countingassetscountingassetsattachitem |
| Countingstock | countingstock / MM-CountStock (roles 8) |  | CountingstockFacade | countingstockcountingstock | 0 | 50 | countingstockcountingstockcountingstockitem, countingstockcountingstockcountinguploaditem, countingstockcountingstockreminderitem |
| Countstockdata | ใบตรวจนับ stock (roles 2) | CST | CountstockdataFacade | countstockdatacountstockdata | 0 | 108 | countstockdatacountstockdatamaterialitem, countstockdatacountstockdataattachitem, countstockdatacountstockdataserialnumberitem |
| Courseregist | courseregist / แบบฟอร์มสมัครเข้ารับการฝึกอบรม (roles 2) |  | CourseregistFacade | courseregistcourseregist | 0 | 47 |  |
| Createbusinesspartner | ใบสร้างข้อมูลคู่ค้า (roles 3) | CBP | CreatebusinesspartnerFacade | createbusinesspartnercreatebusinesspartner | 0 | 100 | createbusinesspartnercreatebusinesspartnerattachitem |
| Creditupdate | creditupdate (roles 1) | CDU | CreditupdateFacade | creditupdatecreditupdate | 0 | 43 |  |
| Dayendtransaction | dayendtransaction / ใบปิดสิ้นวัน (DayEnd) (roles 25) | DE | DayendtransactionFacade | dayendtransactiondayendtransaction | 0 | 128 | dayendtransactiondayendtransactionmaterialitem, dayendtransactiondayendtransactioncreditcarditem, dayendtransactiondayendtransactioncreditcardaccountitem, dayendtransactiondayendtransactioncashitem, dayendtransactiondayendtransactionvoucheritem, dayendtransactiondayendtransactiondeposititem, dayendtransactiondayendtransactionattachitem |
| Declinejobsubmit | declinejobsubmit (roles 1) | DJS | DeclinejobsubmitFacade | declinejobsubmitdeclinejobsubmit | 0 | 55 | declinejobsubmitdeclinejobsubmitattachitem, declinejobsubmitdeclinejobsubmitreminderitem |
| Depreciationrun | AS-DepreciationRun / ใบคำนวณค่าเสื่อมราคาทรัพย์สิน (roles 22) | ASD | DepreciationrunFacade | depreciationrundepreciationrun | 1 | 103 | depreciationrundepreciationrundrepreciationglitem, depreciationrundepreciationrunassetsclassitem, depreciationrundepreciationrundepreciationassetitem, depreciationrundepreciationrunattachitem |
| Depreciationupdate | - |  | DepreciationupdateFacade | depreciationupdatedepreciationupdate | 0 | 51 | depreciationupdatedepreciationupdateassetsitem, depreciationupdatedepreciationupdateattachitem |
| Doccontrol | ใบงานเอกสารเป็นชุด (roles 14) | DC, DC1, DC2 | DoccontrolFacade | doccontroldoccontrol | 5 | 87 | doccontroldoccontroldocumentitem, doccontroldoccontrolattachitem |
| Dpo | - |  | DpoFacade | dpodpo | 0 | 83 | dpodpoarmediumitem, dpodpoglitem, dpodpofeeitem |
| Drafttaskupdate | Draft Task Update (roles 1) | DTU | DrafttaskupdateFacade | drafttaskupdatedrafttaskupdate | 0 | 35 |  |
| Dunningprofile | - |  | DunningprofileFacade | dunningprofiledunningprofile | ไม่มีตาราง | 77 | dunningprofiledunningprofiledetailitem |
| Dunningrun | - |  | DunningrunFacade | dunningrundunningrun | ไม่มีตาราง | 137 | dunningrundunningruninvoiceitem, dunningrundunningrunpaymentitem |
| Dunningtransaction | dunningtransaction (roles 1) | DNIV, DNSV | DunningtransactionFacade | dunningtransactiondunningtransaction | 0 | 119 | dunningtransactiondunningtransactiondunningitem |
| Employeementform | employeementform (roles 1) |  | EmployeementformFacade | employeementformemployeementform | 0 | 35 | employeementformemployeementformoaevaluationitem |
| Employeeregistration | employeeregistration / แบบฟอร์มลงทะเบียนพนักงานใหม่ (roles 2) |  | EmployeeregistrationFacade | employeeregistrationemployeeregistration | 0 | 86 | employeeregistrationemployeeregistrationassetitem |
| Employeeresign | employeeresign / แบบฟอร์มบันทึกพนักงานลาออก (roles 2) |  | EmployeeresignFacade | employeeresignemployeeresign | 0 | 37 | employeeresignemployeeresignoaevaluationitem |
| Employmentform | - |  | EmploymentformFacade | employmentformemploymentform | 0 | 44 | employmentformemploymentformoaevaluationitem |
| Estimateprice | - | ESP | EstimatepriceFacade | estimatepriceestimateprice | 0 | 261 | estimatepriceestimatepricematerialitem, estimatepriceestimatepricerepairitem, estimatepriceestimatepriceschedulerepairitem, estimatepriceestimatepricesparepartitem, estimatepriceestimatepricerepairprocessitem, estimatepriceestimatepriceattachitem |
| Evaluateform | evaluateform / แบบฟอร์มประเมินผลการปฏิบัติงาน (roles 2) |  | EvaluateformFacade | evaluateformevaluateform | 0 | 91 | evaluateformevaluateformcompetencyitem, evaluateformevaluateformkpilevelitem, evaluateformevaluateformkpitopicitem, evaluateformevaluateformdocumentitem |
| Evaluateprofile | evaluateprofile / แบบฟอร์มสรุปคะแนนสถิติเวลาทำงาน (roles 2) |  | EvaluateprofileFacade | evaluateprofileevaluateprofile | 0 | 40 | evaluateprofileevaluateprofileruntimeitem, evaluateprofileevaluateprofileemployeetypeitem, evaluateprofileevaluateprofileemployeeitem |
| Financeandinsurance | รายการไฟแนนซ์ / ไฟแนนซ์ (roles 4) | FIN | FinanceandinsuranceFacade | financeandinsurancefinanceandinsurance | 0 | 71 | financeandinsurancefinanceandinsuranceinsuranceitem |
| Formcontactinter | formcontactinter / ติดต่อลูกค้า (roles 3) | CC, CN, CR, CUS_CONTACT, CUS_CRM | FormcontactinterFacade | formcontactinterformcontactinter | 0 | 330 | formcontactinterformcontactinterreminderitem |
| Formcontactinter1 | formcontactinter1 / รับชำระค่าบริการ (roles 2) |  | Formcontactinter1Facade | formcontactinter1formcontactinter1 | 0 | 44 |  |
| Formcontactinter2 | formcontactinter2 / ยืนยันรับชำระค่าบริการ (roles 2) |  | Formcontactinter2Facade | formcontactinter2formcontactinter2 | 0 | 45 |  |
| Formcontactinter3 | formcontactinter3 / เอกสาร Preloan (roles 2) |  | Formcontactinter3Facade | formcontactinter3formcontactinter3 | 0 | 45 |  |
| Formcustomer | dataaccess / บันทึกข้อมูลลูกค้า (roles 16) | CS, CUS_FORM | FormcustomerFacade | formcustomerformcustomer | 0 | 399 | formcustomerformcustomerprojectsubmititem, formcustomerformcustomerpaymentitem, formcustomerformcustomerpreliminaryitem, formcustomerformcustomercontactformitem, formcustomerformcustomersubmitanalystitem, formcustomerformcustomersubmitloanitem, formcustomerformcustomercontractitem, formcustomerformcustomerreminderitem |
| Formintent | formintent / ใบเจตจำนงค์ (roles 2) | CJ | FormintentFacade | formintentformintent | 0 | 40 | formintentformintentattachitem |
| Formloan | formloan / ใบขอใช้บริการนิติกรรมและสินเชื่อ (roles 2) | CA, CR | FormloanFacade | formloanformloan | 2 | 40 | formloanformloanattachitem |
| Formsubmit | formsubmit / ส่งมอบงาน (roles 4) | CD, CUS_SUBMIT | FormsubmitFacade | formsubmitformsubmit | 0 | 47 | formsubmitformsubmitattachitem, formsubmitformsubmitreminderitem |
| Formsun | ใบคำขอสินเชื่อ (roles 1) | LAF | FormsunFacade | formsunformsun | 1 | 397 | formsunformsunattachitem |
| Formtransfer | formtransfer / โอนข้อมูลลูกค้า (roles 2) | CT, CUS_TRANS | FormtransferFacade | formtransferformtransfer | 0 | 33 | formtransferformtransferattachitem |
| Formupdate | formupdate (roles 1) | CL, CU, CUS_COLLECT, CUS_UPDATE | FormupdateFacade | formupdateformupdate | 0 | 385 | formupdateformupdateprojectsubmititem, formupdateformupdatepreliminaryitem, formupdateformupdatecontactformitem, formupdateformupdatesubmitanalystitem, formupdateformupdatesubmitloanitem, formupdateformupdatecontractitem, formupdateformupdatereminderitem |
| Formupload | formupload / แจ้งชำระเงิน (roles 4) | CI, CUS_UPLOAD | FormuploadFacade | formuploadformupload | 0 | 51 | formuploadformuploadattachitem, formuploadformuploadreminderitem |
| Gd | - |  | GdFacade | gdgd | 0 | 209 | gdgdmaterialitem, gdgdattachitem, gdgddistributecostcenteritem, gdgddistributeprofitcenteritem |
| Ggwcustomermargin | เมนูรับฝากหลักประกัน (roles 5) | CMG, CMGS, CMGT | GgwcustomermarginFacade | ggwcustomermarginggwcustomermargin | 0 | 283 | ggwcustomermarginggwcustomermarginrvitem, ggwcustomermarginggwcustomermargingritem, ggwcustomermarginggwcustomermarginpvitem, ggwcustomermarginggwcustomermargingiitem, ggwcustomermarginggwcustomermarginattachitem |
| Ggweditcustomerinfo | - |  | GgweditcustomerinfoFacade | ggweditcustomerinfoggweditcustomerinfo | 0 | 129 | ggweditcustomerinfoggweditcustomerinfocustomercontactitem, ggweditcustomerinfoggweditcustomerinfoattachitem |
| Ggwinterestratecalculation | เอกสารคำนวณดอกเบี้ย (roles 5) | IRC | GgwinterestratecalculationFacade | ggwinterestratecalculationggwinterestratecalculation | 0 | 80 | ggwinterestratecalculationggwinterestratecalculationsoitem, ggwinterestratecalculationggwinterestratecalculationsodetailitem, ggwinterestratecalculationggwinterestratecalculationpoitem, ggwinterestratecalculationggwinterestratecalculationpodetailitem, ggwinterestratecalculationggwinterestratecalculationattachitem |
| Ggwkyccorporation | ใบตรวจสอบ KYC โดย Admin (roles 5) | KYC | GgwkyccorporationFacade | ggwkyccorporationggwkyccorporation | 0 | 271 | ggwkyccorporationggwkyccorporationaddressnormalitem, ggwkyccorporationggwkyccorporationaddressjuristicitem, ggwkyccorporationggwkyccorporationattachitem |
| Ggwnettingtrade | เอกสาร Netting (roles 5) | NTG | GgwnettingtradeFacade | ggwnettingtradeggwnettingtrade | 0 | 125 | ggwnettingtradeggwnettingtradebuytradeitem, ggwnettingtradeggwnettingtradeselltradeitem, ggwnettingtradeggwnettingtradeinterestrateitem, ggwnettingtradeggwnettingtradeattachitem |
| Ggwoverdueorder | เอกสารดอกเบี้ยผิดนัด (roles 5) | VOR, VOR1 | GgwoverdueorderFacade | ggwoverdueorderggwoverdueorder | 0 | 59 | ggwoverdueorderggwoverdueordermaterialitem, ggwoverdueorderggwoverdueorderattachitem |
| Ggwsellstock | ggwsellstock (roles 7) | GTS | GgwsellstockFacade | ggwsellstockggwsellstock | 0 | 61 | ggwsellstockggwsellstockgoldpaiditem, ggwsellstockggwsellstockattachitem |
| Gi | gi / ใบเบิกสินค้าออกจากคลัง (GI) (roles 41) | QGI | GiFacade | gigi | 35 | 239 | gigimaterialitem, gigidistributecostcenteritem, gigiserialnumberitem, gigidistributeprofitcenteritem, gigiattachitem, gigiglaccountitem |
| Giassets | as-GIAsset / ใบเบิกทรัพย์สิน (GIAsset) (roles 14) | ASS | GiassetsFacade | giassetsgiassets | 0 | 126 | giassetsgiassetsassetitem, giassetsgiassetsattachitem |
| Glc | glc (roles 1) |  | GlcFacade | glcglc | ไม่มีตาราง | 129 | glcglcglaccountitem, glcglcattachitem |
| Gltx | ac-Gltx / ใบบันทึกรายการลงบัญชี (GLTX) (roles 33) | GL, GL_DRAFT, Gltx_Manual, Gltx_ManualN, Gltx_N, JV, QGL | GltxFacade | gltxgltx | 151 | 421 | gltxgltxglaccountitem, gltxgltxmaterialitem, gltxgltxinvoiceitem, gltxgltxpaymentitem, gltxgltxwitholdingtaxitem, gltxgltxsubledgeritem, gltxgltxspecialledgeritem, gltxgltxprofitcenteritem, gltxgltxprofitcenterglitem, gltxgltxcostcenteritem, gltxgltxcostcenterglitem, gltxgltxadjustglitem, gltxgltxstatusitem, gltxgltxsalestaxinvoiceitem, gltxgltxattachitem, gltxgltxspecialsubledgeritem |
| Gltxcenter | AC-GltxCenter / gltxcenter (roles 5) | Gltxcenter_Manual, Gltxcenter_N | GltxcenterFacade | gltxcentergltxcenter | 0 | 64 | gltxcentergltxcentercenteritem, gltxcentergltxcentercentermanualitem, gltxcentergltxcentersubledgeritem |
| Gltxcostcenter | ใบปรับปรุงศูนย์ต้นทุน (CostCenter) (roles 26) | GLC | GltxcostcenterFacade | gltxcostcentergltxcostcenter | 27 | 133 | gltxcostcentergltxcostcenterglaccountitem, gltxcostcentergltxcostcenterattachitem |
| Gltxinternalorder | gltxinternalorder (roles 1) | GLI | GltxinternalorderFacade | gltxinternalordergltxinternalorder | 0 | 64 | gltxinternalordergltxinternalordercenteritem, gltxinternalordergltxinternalorderinternalordermanualitem, gltxinternalordergltxinternalorderspecialledgeritem |
| Gltxprofit | gltxprofit (roles 1) |  | GltxprofitFacade | gltxprofitgltxprofit | 0 | 65 | gltxprofitgltxprofitprofitcenteritem, gltxprofitgltxprofitprofitcentermanualitem, gltxprofitgltxprofitsubledgeritem |
| Gltxprofitcenter | ใบปรับปรุงศูนย์กำไร (ProfitCenter) (roles 25) | GLP | GltxprofitcenterFacade | gltxprofitcentergltxprofitcenter | 7 | 127 | gltxprofitcentergltxprofitcenterglaccountitem, gltxprofitcentergltxprofitcenterattachitem |
| Goldavastock | Gold Available Stock (roles 7) | GAS | GoldavastockFacade | goldavastockgoldavastock | 0 | 174 | goldavastockgoldavastockgoldsavingitem, goldavastockgoldavastockattachitem, goldavastockgoldavastockmaterialitem |
| Goldavastockupdate | - | GASU | GoldavastockupdateFacade | goldavastockupdategoldavastockupdate | 0 | 55 | goldavastockupdategoldavastockupdategoldavastockitem, goldavastockupdategoldavastockupdateattachitem |
| Golddepstock | Gold Deposit Stock (roles 7) | GDS | GolddepstockFacade | golddepstockgolddepstock | 0 | 174 | golddepstockgolddepstockgolddepstockitem, golddepstockgolddepstockattachitem, golddepstockgolddepstockmaterialitem |
| Golddepstockupdate | - | GDSU | GolddepstockupdateFacade | golddepstockupdategolddepstockupdate | 0 | 55 | golddepstockupdategolddepstockupdategolddepstockitem, golddepstockupdategolddepstockupdateattachitem |
| Goldpaidstock | Gold Paid Stock (roles 7) | GPS | GoldpaidstockFacade | goldpaidstockgoldpaidstock | 0 | 174 | goldpaidstockgoldpaidstockgoldpaidstockitem, goldpaidstockgoldpaidstockattachitem, goldpaidstockgoldpaidstockmaterialitem |
| Goldpaidstockupdate | - | GPSU | GoldpaidstockupdateFacade | goldpaidstockupdategoldpaidstockupdate | 0 | 55 | goldpaidstockupdategoldpaidstockupdategoldpaidstockitem, goldpaidstockupdategoldpaidstockupdateattachitem |
| Goldsaving | Goldsaving (roles 1) | GS | GoldsavingFacade | goldsavinggoldsaving | 0 | 174 | goldsavinggoldsavinggoldsavingitem, goldsavinggoldsavingattachitem, goldsavinggoldsavingmaterialitem |
| Goldsavingcompanyupdate | - | GSCU | GoldsavingcompanyupdateFacade | goldsavingcompanyupdategoldsavingcompanyupdate | 0 | 49 | goldsavingcompanyupdategoldsavingcompanyupdategoldsavingitem, goldsavingcompanyupdategoldsavingcompanyupdateattachitem |
| Goldsavingupdate | - | GSU | GoldsavingupdateFacade | goldsavingupdategoldsavingupdate | 0 | 55 | goldsavingupdategoldsavingupdategoldsavingitem, goldsavingupdategoldsavingupdateattachitem |
| Gr | gr / ใบรับสินค้าเข้าคลัง (GR) (roles 39) | QGR | GrFacade | grgr | 46 | 244 | grgrmaterialitem, grgrserialnumberitem, grgrdistributecostcenteritem, grgrdistributeprofitcenteritem, grgrattachitem, grgrglaccountitem |
| Grassets | as-GRAsset / ใบรับสินทรัพย์ (ASP) (roles 28) | ASP, GA | GrassetsFacade | grassetsgrassets | 1 | 184 | grassetsgrassetsmaterialitem, grassetsgrassetsinbouddeliveryitem, grassetsgrassetsattachitem |
| Helpdesk | helpdesk (roles 1) | HD | HelpdeskFacade | helpdeskhelpdesk | 0 | 29 |  |
| Helpdeskinform | helpdeskinform (roles 2) |  | HelpdeskinformFacade | helpdeskinformhelpdeskinform | 0 | 35 |  |
| Helpdeskitem | helpdeskitem (roles 1) |  | HelpdeskitemFacade | helpdeskitemhelpdeskitem | 0 | 45 | helpdeskitemhelpdeskitemrepairitem, helpdeskitemhelpdeskitemtoolvalue |
| Helpdesknotify | helpdesknotify / เอกสารใบแจ้งปัญหา (roles 4) | HDN, HDN_1 | HelpdesknotifyFacade | helpdesknotifyhelpdesknotify | 0 | 38 | helpdesknotifyhelpdesknotifyuploaddata |
| Helpdeskservice | helpdeskservice / เอกสารการให้บริการ (roles 4) | HDS, HDS_1 | HelpdeskserviceFacade | helpdeskservicehelpdeskservice | 0 | 26 |  |
| Inbounddelivery | Inbound Data / ใบส่งคืนสืนค้า (IB5) (roles 53) | IB, IB5 | InbounddeliveryFacade | inbounddeliveryinbounddelivery | 41 | 447 | inbounddeliveryinbounddeliverymaterialitem, inbounddeliveryinbounddeliveryskuitem, inbounddeliveryinbounddeliveryserialnumberitem, inbounddeliveryinbounddeliveryexpenditem, inbounddeliveryinbounddeliveryreceiveitem, inbounddeliveryinbounddeliverypaymentitem, inbounddeliveryinbounddeliveryreferencetaxinvoiceitem, inbounddeliveryinbounddeliverydistributecostcenteritem, inbounddeliveryinbounddeliveryattachitem |
| Initsalaryslip | Initsalary / initsalaryslip (roles 2) |  | InitsalaryslipFacade | initsalaryslipinitsalaryslip | 0 | 27 |  |
| Inputtax | AC-InputTax / แบบภาษีซื้อ (roles 27) | ITX, IX | InputtaxFacade | inputtaxinputtax | 2 | 64 | inputtaxinputtaxinputtaxitem |
| Insurance | ประกันภัย / รายการประกันภัย (roles 4) |  | InsuranceFacade | insuranceinsurance | 0 | 62 |  |
| Internaljobappend | - | IJA | InternaljobappendFacade | internaljobappendinternaljobappend | 0 | 55 | internaljobappendinternaljobappendattachitem, internaljobappendinternaljobappendreminderitem |
| Internaljobdelivery | internaljobdelivery / ใบส่งงานอื่น (roles 2) | IJD | InternaljobdeliveryFacade | internaljobdeliveryinternaljobdelivery | 0 | 62 | internaljobdeliveryinternaljobdeliveryattachitem, internaljobdeliveryinternaljobdeliveryreminderitem |
| Internaljobrequest | internaljobrequest / ใบของานอื่น (roles 2) | IJQ | InternaljobrequestFacade | internaljobrequestinternaljobrequest | 0 | 62 | internaljobrequestinternaljobrequestattachitem, internaljobrequestinternaljobrequestreminderitem |
| Inventorycalculate | ใบปิดต้นทุนวัตถุดิบสิ้นงวด(INC) (roles 1) | INC | InventorycalculateFacade | inventorycalculateinventorycalculate | 0 | 107 | inventorycalculateinventorycalculaterawmaterialitem, inventorycalculateinventorycalculatermbysalesitem, inventorycalculateinventorycalculatefgbysalesitem, inventorycalculateinventorycalculategrouprawmaterilitem, inventorycalculateinventorycalculateattachitem |
| Invoice | invoice / ใบกำกับภาษี (roles 4) | IV, IVD, IVG, IVS | InvoiceFacade | invoiceinvoice | 0 | 165 | invoiceinvoicematerialitem, invoiceinvoicedeposititem, invoiceinvoiceinvoiceitem, invoiceinvoicepaymentitem, invoiceinvoicecreditnoteitem, invoiceinvoicewitholdingtaxitem, invoiceinvoiceattachitem |
| Jobappend | jobappend (roles 1) | JA, JAI | JobappendFacade | jobappendjobappend | 0 | 55 | jobappendjobappendattachitem, jobappendjobappendreminderitem |
| Jobassign | jobassign / ใบสั่งงาน (roles 15) | JR | JobassignFacade | jobassignjobassign | 0 | 50 | jobassignjobassignattachitem, jobassignjobassignreminderitem |
| Jobdelivery | jobdelivery (roles 1) | JD, JDI | JobdeliveryFacade | jobdeliveryjobdelivery | 0 | 60 | jobdeliveryjobdeliveryattachitem, jobdeliveryjobdeliveryreminderitem |
| Jobform | jobform / ทะเบียนคุมโปรเจค (roles 2) | JB | JobformFacade | jobformjobform | 0 | 66 | jobformjobformattachitem, jobformjobformreminderitem |
| Jobrequest | jobrequest (roles 1) | JQ, JQI | JobrequestFacade | jobrequestjobrequest | 0 | 62 | jobrequestjobrequestattachitem, jobrequestjobrequestreminderitem |
| Jobschedule | - |  | JobscheduleFacade | jobschedulejobschedule | ไม่มีตาราง | 32 | jobschedulejobschedulescheduleitem |
| Jobsend | jobsend / ใบส่งมอบงาน (roles 4) | JO | JobsendFacade | jobsendjobsend | 0 | 42 | jobsendjobsendattachitem |
| Jobsubmit | jobsubmit (roles 1) | JS | JobsubmitFacade | jobsubmitjobsubmit | 0 | 83 | jobsubmitjobsubmitattachitem, jobsubmitjobsubmitreminderitem |
| Jobticket | jobticket (roles 1) | JT, JTA | JobticketFacade | jobticketjobticket | 0 | 94 | jobticketjobticketmaterialitem |
| Kyccustomer | KYC Customer (roles 1) | KC | KyccustomerFacade | kyccustomerkyccustomer | 0 | 71 | kyccustomerkyccustomerattachitem |
| Lead | Lead / โอกาสขาย (Lead) (roles 3) | LD | LeadFacade | leadlead | 2 | 87 | leadleadmaterialitem, leadleadtradeitem, leadleadactivitystatusitem |
| Leaveform | Leave Form / ใบลา (roles 3) | LF | LeaveformFacade | leaveformleaveform | 0 | 47 | leaveformleaveformdetail, leaveformleaveformattachitem |
| Loanaccountstatus | - |  | LoanaccountstatusFacade | loanaccountstatusloanaccountstatus | 0 | 37 | loanaccountstatusloanaccountstatusaccountdataitem |
| Loanagreement | loanagreement / สัญญาเงินกู้ (roles 2) | LA | LoanagreementFacade | loanagreementloanagreement | 0 | 40 | loanagreementloanagreementattachitem |
| Macostcompanyupdate | - | MCCU | MacostcompanyupdateFacade | macostcompanyupdatemacostcompanyupdate | 0 | 56 | macostcompanyupdatemacostcompanyupdatematerialitem, macostcompanyupdatemacostcompanyupdateattachitem |
| Macosttransitupdate | - | MCTU | MacosttransitupdateFacade | macosttransitupdatemacosttransitupdate | 0 | 56 | macosttransitupdatemacosttransitupdatematerialitem, macosttransitupdatemacosttransitupdateattachitem |
| Macostupdate | macostupdate / ใบปรับปรุงต้นทุนสินค้า (MCU) (roles 20) | MCU | MacostupdateFacade | macostupdatemacostupdate | 0 | 62 | macostupdatemacostupdatematerialitem, macostupdatemacostupdateattachitem |
| Manpowerreplace | manpowerreplace / แบบฟอร์มขอทดแทนอัตรากำลังคน (roles 2) |  | ManpowerreplaceFacade | manpowerreplacemanpowerreplace | 0 | 68 | manpowerreplacemanpowerreplacedocumentitem |
| Manpowerrequest | manpowerrequest / แบบฟอร์มขอเพิ่มอัตรากำลังคน (roles 2) |  | ManpowerrequestFacade | manpowerrequestmanpowerrequest | 0 | 67 | manpowerrequestmanpowerrequestdocumentitem |
| Materialrequisition | - | MR | MaterialrequisitionFacade | materialrequisitionmaterialrequisition | 0 | 160 | materialrequisitionmaterialrequisitionmaterialitem, materialrequisitionmaterialrequisitionattachitem |
| Memberpoint | MemberPoint (roles 1) | MP | MemberpointFacade | memberpointmemberpoint | 0 | 61 | memberpointmemberpointpointitem, memberpointmemberpointattachitem |
| Memberpointupdate | MemberPointUpdate (roles 1) | MPU | MemberpointupdateFacade | memberpointupdatememberpointupdate | 0 | 47 | memberpointupdatememberpointupdatepointitem, memberpointupdatememberpointupdateattachitem |
| Mrpinit | - |  | MrpinitFacade | mrpinitmrpinit | ไม่มีตาราง | 63 | mrpinitmrpinitppreqitem, mrpinitmrpinitdependentppreqitem |
| Mrprun | - | MRP | MrprunFacade | mrprunmrprun | 0 | 75 | mrprunmrprunpritem, mrprunmrprunpdotem, mrprunmrpruntsritem |
| Notification | notification (roles 1) |  | NotificationFacade | notificationnotification | 0 | 46 | notificationnotificationattachfileitem, notificationnotificationlogitem |
| Od | od (roles 1) |  | OdFacade | odod | 0 | 32 | ododwithdrawitem, ododdeposititem |
| Onlinesaleorder | - | ONSO | OnlinesaleorderFacade | onlinesaleorderonlinesaleorder | 0 | 81 | onlinesaleorderonlinesaleordermaterialitem, onlinesaleorderonlinesaleorderpaymentitem |
| Opencourse | opencourse / แบบฟอร์มเปิดหลักสูตรการฝึกอบรม (roles 2) |  | OpencourseFacade | opencourseopencourse | 0 | 79 | opencourseopencoursescheduleitem, opencourseopencoursecandidateitem, opencourseopencourseevaluateitem |
| Otform | otform / ใบขอเปิดโอที (roles 2) |  | OtformFacade | otformotform | 0 | 39 | otformotformotformdetail |
| Outbounddelivery | outbounddelivery / ใบส่งสินค้า (OUTBOUNDDELIVERY) (roles 44) | OB, OB5, OTBD205, OTBD206, OTBD207, OTBD405, OTBD406, OTBD407 | OutbounddeliveryFacade | outbounddeliveryoutbounddelivery | 44 | 655 | outbounddeliveryoutbounddeliverymaterialitem, outbounddeliveryoutbounddeliverypromotionitem, outbounddeliveryoutbounddeliveryinvoiceitem, outbounddeliveryoutbounddeliveryserialnumberitem, outbounddeliveryoutbounddeliveryreferencetaxinvoiceitem, outbounddeliveryoutbounddeliveryskuitem, outbounddeliveryoutbounddeliverymaterialpackageitem, outbounddeliveryoutbounddeliveryassetitem, outbounddeliveryoutbounddeliverycollectionitem, outbounddeliveryoutbounddeliverypaymentitem, outbounddeliveryoutbounddeliveryreturnpaymentitem, outbounddeliveryoutbounddeliverydistributeprofitcenteritem, outbounddeliveryoutbounddeliveryattachitem |
| Outputtax | ac-outputax / แบบภาษีขาย (roles 26) | OTX, OX | OutputtaxFacade | outputtaxoutputtax | 2 | 65 | outputtaxoutputtaxoutputtaxitem |
| Outstandingupdate | - |  | OutstandingupdateFacade | outstandingupdateoutstandingupdate | 3 | 47 | outstandingupdateoutstandingupdatematerialitem, outstandingupdateoutstandingupdateattachitem |
| Payrollprofile | payrollprofile / ข้อมูลชุดการทำเดือน (roles 2) |  | PayrollprofileFacade | payrollprofilepayrollprofile | 0 | 52 | payrollprofilepayrollprofileruntimeitem, payrollprofilepayrollprofileemployeetypeitem, payrollprofilepayrollprofileemployeeitem |
| Payrollrun | PayRollProfile / การทำเงินเดือนพนักงาน (roles 3) |  | PayrollrunFacade | payrollrunpayrollrun | 0 | 82 | payrollrunpayrollrunpayrollitem |
| Payrolltransaction | PayRollTransaction (roles 2) |  | PayrolltransactionFacade | payrolltransactionpayrolltransaction | 0 | 92 | payrolltransactionpayrolltransactionemployeetypeitem, payrolltransactionpayrolltransactionemployeeitem, payrolltransactionpayrolltransactionpayrollitem |
| Pdpacustomer | PDPA Customer (roles 1) | PDC | PdpacustomerFacade | pdpacustomerpdpacustomer | 0 | 69 | pdpacustomerpdpacustomerattachitem |
| Periodend | fi-PeriodEnd / ใบปิดสิ้นงวดข้อมูลสินค้า(PERIODEND) (roles 27) | PED, Periodend_Month, Periodend_Month_Cancel, Periodend_Year | PeriodendFacade | periodendperiodend | 0 | 93 | periodendperiodendreconcilationitem, periodendperiodendvalidatecreateitem, periodendperiodendvalidateconfirmitem |
| Periodlock | CR- Periodlock  ( Periodlock ) / periodlock (roles 4) | LCK | PeriodlockFacade | periodlockperiodlock | 0 | 30 |  |
| Perpetualcalculate | ใบปิดต้นทุนวัตถุดิบสิ้นงวด (Perpetual) (roles 1) | PEC | PerpetualcalculateFacade | perpetualcalculateperpetualcalculate | 0 | 98 | perpetualcalculateperpetualcalculatedirectlaborcostitem, perpetualcalculateperpetualcalculatedirectmaterialcostitem, perpetualcalculateperpetualcalculateoverheaditem, perpetualcalculateperpetualcalculatecostitem, perpetualcalculateperpetualcalculateattachitem |
| Personnelasset | แบบฟอร์มส่งมอบ/รับมอบทรัพย์สิน (roles 1) |  | PersonnelassetFacade | personnelassetpersonnelasset | 0 | 35 | personnelassetpersonnelassetreceiveitem, personnelassetpersonnelassetdeliveritem |
| Plantaskupdate | Plan Task Update (roles 2) | PTU | PlantaskupdateFacade | plantaskupdateplantaskupdate | 0 | 85 |  |
| Pmr | fi-PMR / ใบรับวางบิล (PMR) (roles 24) | BL | PmrFacade | pmrpmr | 0 | 66 | pmrpmrinvoiceitem, pmrpmrattachitem |
| Pmschedule | pmschedule (roles 1) |  | PmscheduleFacade | pmschedulepmschedule | 0 | 48 | pmschedulepmscheduleroomitem, pmschedulepmscheduleassetitem, pmschedulepmschedulepreventiveitem |
| Po | MM-PO / ใบสั่งซื้อ(PO) (roles 65) | PO001, QPO | PoFacade | popo | 28 | 316 | popomaterialitem, poposerialnumberitem, popodeliveryitem, popopaymentitem, popodistributecostcenteritem, popoglaccountitem, popoexpenditem, popoattachitem |
| Poa | poa (roles 1) |  | PoaFacade | poapoa | 0 | 215 | poapoamaterialitem, poapoadeliveryitem, poapoapaymentitem, poapoadistributecostcenteritem, poapoadistributeinternalorderitem, poapoaattachitem |
| Posdayend | POS DayEnd (roles 1) | PDE | PosdayendFacade | posdayendposdayend | 0 | 201 | posdayendposdayendpaymentitem, posdayendposdayendreturnpaymentitem, posdayendposdayendcashitem, posdayendposdayendcreditcarditem, posdayendposdayendotheritem, posdayendposdayendrevenueitem, posdayendposdayendexpenseitem, posdayendposdayendotherpaymentitem, posdayendposdayendtransferinitem, posdayendposdayendtransferoutitem, posdayendposdayendattachitem |
| Posinbounddelivery | POS IB / posib (roles 1) | POSIB, POSIB5, POSIBIV | PosinbounddeliveryFacade | posinbounddeliveryposinbounddelivery | 5 | 347 | posinbounddeliveryposinbounddeliverymaterialitem, posinbounddeliveryposinbounddeliveryinvoiceitem, posinbounddeliveryposinbounddeliveryserialnumberitem, posinbounddeliveryposinbounddeliveryconsignmentitem, posinbounddeliveryposinbounddeliveryconsignmenthistoryitem, posinbounddeliveryposinbounddeliveryadjustprincipalitm, posinbounddeliveryposinbounddeliveryreceiveitem, posinbounddeliveryposinbounddeliverypaymentitem, posinbounddeliveryposinbounddeliveryrevenueitem, posinbounddeliveryposinbounddeliveryattachitem |
| Posinbounddeliveryupdate | POS IBU (roles 1) | POSIBU | PosinbounddeliveryupdateFacade | posinbounddeliveryupdateposinbounddeliveryupdate | 0 | 305 | posinbounddeliveryupdateposinbounddeliveryupdatematerialitem, posinbounddeliveryupdateposinbounddeliveryupdateinvoiceitem, posinbounddeliveryupdateposinbounddeliveryupdateserialnumberitem, posinbounddeliveryupdateposinbounddeliveryupdateconsignmentitem, posinbounddeliveryupdateposinbounddeliveryupdatereceiveitem, posinbounddeliveryupdateposinbounddeliveryupdatepaymentitem, posinbounddeliveryupdateposinbounddeliveryupdaterevenueitem, posinbounddeliveryupdateposinbounddeliveryupdateattachitem |
| Posoutbounddelivery | POS OB / POSOB5 (roles 2) | POSOB, POSOB5, POSOBIV, POSOBIVS | PosoutbounddeliveryFacade | posoutbounddeliveryposoutbounddelivery | 5 | 367 | posoutbounddeliveryposoutbounddeliverymaterialitem, posoutbounddeliveryposoutbounddeliverypromotionitem, posoutbounddeliveryposoutbounddeliveryinvoiceitem, posoutbounddeliveryposoutbounddeliveryserialnumberitem, posoutbounddeliveryposoutbounddeliverypaymentitem, posoutbounddeliveryposoutbounddeliveryreturnpaymentitem, posoutbounddeliveryposoutbounddeliveryexpenseitem, posoutbounddeliveryposoutbounddeliveryattachitem |
| Possalestaxinvoice | POS Taxinvoice (roles 1) | POSIV | PossalestaxinvoiceFacade | possalestaxinvoicepossalestaxinvoice | 0 | 58 |  |
| Posupdateoutbounddelivery | - |  | PosupdateoutbounddeliveryFacade | posupdateoutbounddeliveryposupdateoutbounddelivery | 0 | 333 | posupdateoutbounddeliveryposupdateoutbounddeliverymaterialitem, posupdateoutbounddeliveryposupdateoutbounddeliverypromotionitem, posupdateoutbounddeliveryposupdateoutbounddeliveryinvoiceitem, posupdateoutbounddeliveryposupdateoutbounddeliveryreferencetaxinvoiceitem, posupdateoutbounddeliveryposupdateoutbounddeliverycollectionitem, posupdateoutbounddeliveryposupdateoutbounddeliverypaymentitem, posupdateoutbounddeliveryposupdateoutbounddeliverydistributeprofitcenteritem, posupdateoutbounddeliveryposupdateoutbounddeliveryattachitem |
| Powerofattorney | เอกสารมอบอำนาจนิติกรรม (roles 1) | PA | PowerofattorneyFacade | powerofattorneypowerofattorney | 5 | 98 |  |
| Pr | MM-PR / ใบขออนุมัติซื้อ(PR) (roles 60) | PR001, PR001_DRAFT, QPR | PrFacade | prpr | 45 | 277 | prprmaterialitem, prprserialnumberitem, prprdeliveryitem, prprpaymentitem, prprpistatusitem, prprdistributecostcenteritem, prprglaccountitem, prprattachitem |
| Pra | PC-เอกสารแนบใบขอซื้อ (PRA) / pra (roles 2) |  | PraFacade | prapra | 0 | 232 | prapramaterialitem, prapradeliveryitem, praprapaymentitem, praprapistatusitem, prapradistributecostcenteritem, prapradistributeinternalorderitem, prapraattachitem |
| Preloanapprove | preloanapprove / ใบอนุมัติวงเงินเบื้องต้น (roles 2) | CP | PreloanapproveFacade | preloanapprovepreloanapprove | 0 | 35 | preloanapprovepreloanapproveattachitem |
| Pri | PC-PRI / ใบแยกอนุมัติ(PRI) (roles 29) | PIA, PIB, PIC, PID, PIE | PriFacade | pripri | 12 | 245 | priprimaterialitem, priprideliveryitem, pripripaymentitem, pripritoleranceitem, pripridistributecostcenteritem, pripridistributeinternalorderitem, pripriattachitem |
| Pria | pria (roles 1) | PIAA, PIBA, PICA, PIDA, PIEA | PriaFacade | priapria | 0 | 211 | priapriamaterialitem, priapriadeliveryitem, priapriapaymentitem, priapriatoleranceitem, priapriadistributecostcenteritem, priapriadistributeinternalorderitem, priapriaattachitem |
| Pricechange | MM-PriceChange / ใบปรับปรุงมูลค่าสินค้า (PRICECHANGE) (roles 34) | PRC | PricechangeFacade | pricechangepricechange | 9 | 118 | pricechangepricechangematerialitem, pricechangepricechangeattachitem |
| Propertycontract | propertycontract / สัญญาโครงการอสังหาริมทรัพย์ (roles 2) | PC | PropertycontractFacade | propertycontractpropertycontract | 2 | 35 | propertycontractpropertycontractattachitem |
| Purchasetaxinvoice | FI-PTX / ใบกำกับภาษีซื้อ (PTX) (roles 25) | PTX, PX, QPTX | PurchasetaxinvoiceFacade | purchasetaxinvoicepurchasetaxinvoice | 9 | 198 | purchasetaxinvoicepurchasetaxinvoicematerialitem, purchasetaxinvoicepurchasetaxinvoiceglaccountitem |
| Pv | fi-pv / ใบสำคัญจ่าย (roles 43) | PVA, PVC, PVD, PVG, PVO, PVS, Pv501, Pv502, QPV | PvFacade | pvpv | 17 | 502 | pvpvmaterialitem, pvpvinvoiceitem, pvpvcreditnoteitem, pvpvpaymentitem, pvpvwitholdingtaxitem, pvpvdeposititem, pvpvreferencetaxinvoiceitem, pvpvmanageinvoiceitem, pvpvprepaiditem, pvpvclearingitem, pvpvarapnettingitem, pvpvattachitem, pvpvdistributecostcenteritem, pvpvglaccountitem, pvpvsubledgeritem, pvpvspecialledgeritem, pvpvprofitcenterglitem, pvpvcostcenterglitem |
| Qp | ac-QP (Wdo) / รายการถอน (QP) (roles 24) |  | QpFacade | qpqp | 8 | 101 | qpqpwithdrawitem, qpqpfeeitem, qpqpotheritem, qpqpadjustglitem |
| Qr | รายการนำฝาก (QR) (roles 27) |  | QrFacade | qrqr | 34 | 107 | qrqrdeposititem, qrqrfeeitem, qrqrotheritem, qrqradjustglitem |
| Quotation | quotation / ใบเสนอราคา (QT) (roles 4) | QT | QuotationFacade | quotationquotation | 2 | 156 | quotationquotationmaterialitem, quotationquotationattachitem |
| Quotationquick | สร้างเอกสาร QT (roles 1) | QQT | QuotationquickFacade | quotationquickquotationquick | 4 | 165 | quotationquickquotationquickmaterialitem, quotationquickquotationquickattachitem |
| Rebateadjust | - | RBJ | RebateadjustFacade | rebateadjustrebateadjust | 0 | 60 |  |
| Rebateupdate | rebateupdate (roles 1) | RBU | RebateupdateFacade | rebateupdaterebateupdate | 0 | 41 |  |
| Registerinformation | - | RIF | RegisterinformationFacade | registerinformationregisterinformation | 0 | 101 | registerinformationregisterinformationidcarditem, registerinformationregisterinformationattachitem |
| Reminder | reminder (roles 1) | REM | ReminderFacade | reminderreminder | 0 | 26 |  |
| Repairassets | as-RepairAsset / ใบซ่อมสินทรัพย์ (roles 7) | ASW | RepairassetsFacade | repairassetsrepairassets | 0 | 150 | repairassetsrepairassetsmaterialitem, repairassetsrepairassetsattachitem |
| Repairorder | repairorder / ใบสั่งซ่อมสินค้า (REPAIRORDER) (roles 6) | RO | RepairorderFacade | repairorderrepairorder | 0 | 194 | repairorderrepairorderrepairitem, repairorderrepairordermaterialitem, repairorderrepairorderissueitem, repairorderrepairorderinvoiceitem, repairorderrepairorderattachitem |
| Repairrequestassets | as-RepairRequestAsset / ใบแจ้งซ่อมสินทรัพย์ (roles 7) | ASQ | RepairrequestassetsFacade | repairrequestassetsrepairrequestassets | 0 | 89 | repairrequestassetsrepairrequestassetsattachitem |
| Requestoutareaassets | AS-RequestOutAreaAsset / ใบนำสินทรัพย์ออกนอกสถานที่ (roles 7) | ASO | RequestoutareaassetsFacade | requestoutareaassetsrequestoutareaassets | 0 | 83 | requestoutareaassetsrequestoutareaassetsassetitem, requestoutareaassetsrequestoutareaassetsattachitem |
| Reservestock | MM- ใบจองรับ/เบิกสินค้า(Reservestock) / ใบรับจองสินค้า (RESERVESTOCK) (roles 9) | RGI, RGR | ReservestockFacade | reservestockreservestock | 0 | 88 | reservestockreservestockmaterialitem |
| Reserveupdate | - |  | ReserveupdateFacade | reserveupdatereserveupdate | 0 | 50 | reserveupdatereserveupdatematerialitem, reserveupdatereserveupdateattachitem |
| Resurveyquestionsinter | resurveyquestionsinter / เปลี่ยนสถานะลูกค้า (roles 2) |  | ResurveyquestionsinterFacade | resurveyquestionsinterresurveyquestionsinter | 0 | 115 |  |
| Retirementassets | AS-ใบยกเลิกสินทรัพย์ (RetirementAssets) / ใบยกเลิกสินทรัพย์ (roles 4) | ASR | RetirementassetsFacade | retirementassetsretirementassets | 0 | 84 | retirementassetsretirementassetsassetitem, retirementassetsretirementassetsattachitem |
| Rfq | rfq (roles 1) |  | RfqFacade | rfqrfq | 0 | 255 | rfqrfqmaterialitem, rfqrfqchangestateitem, rfqrfqprintitem, rfqrfqcollectionitem, rfqrfqhistoryitem, rfqrfqsubcontractgritem, rfqrfqsubcontractgiitem, rfqrfqshippingitem |
| Runschedulework | กำหนดเวลาทำงาน (roles 1) |  | RunscheduleworkFacade | runscheduleworkrunschedulework | 0 | 27 | runscheduleworkrunscheduleworkemployeeitem |
| Rv | FI-RV / ใบเสร็จรับเงิน (roles 41) | QRV, RVC, RVD, RVG, RVO, RVS, RVT, Rv406, Rv406N, Rv407, Rv407N, Rv408, Rv408N | RvFacade | rvrv | 26 | 473 | rvrvmaterialitem, rvrvinvoiceitem, rvrvcreditnoteitem, rvrvpaymentitem, rvrvwitholdingtaxitem, rvrvdeposititem, rvrvreferencetaxinvoiceitem, rvrvprepaiditem, rvrvclearingitem, rvrvclritem, rvrvbillingitem, rvrvarapnettingitem, rvrvattachitem, rvrvglaccountitem, rvrvsubledgeritem, rvrvspecialledgeritem, rvrvprofitcenterglitem, rvrvcostcenterglitem |
| Salaryslip | SalarySlip (roles 2) |  | SalaryslipFacade | salaryslipsalaryslip | 0 | 53 | salaryslipsalaryslipincomedetail, salaryslipsalaryslipexpendetail, salaryslipsalaryslipotdetail |
| Saleorder | saleorder / ใบสั่งขาย (SO) (roles 42) | QSO, SO | SaleorderFacade | saleordersaleorder | 26 | 526 | saleordersaleordermaterialitem, saleordersaleorderpaymentitem, saleordersaleorderreceiveitem, saleordersaleordermaterialpackageitem, saleordersaleorderdeliveryitem, saleordersaleorderpromotionitem, saleordersaleorderserialnumberitem, saleordersaleorderassetitem, saleordersaleorderdistributeprofitcenteritem, saleordersaleorderattachitem |
| Saleorderupdate | - |  | SaleorderupdateFacade | saleorderupdatesaleorderupdate | 0 | 129 | saleorderupdatesaleorderupdatematerialorderitem, saleorderupdatesaleorderupdatematerialappenditem |
| Salestaxinvoice | FI-SaleTaxInvoice / ใบกำกับภาษีขาย (STX) (roles 36) | QSTX, STX | SalestaxinvoiceFacade | salestaxinvoicesalestaxinvoice | 18 | 255 | salestaxinvoicesalestaxinvoicematerialitem, salestaxinvoicesalestaxinvoicedeposititem, salestaxinvoicesalestaxinvoicebillingitem, salestaxinvoicesalestaxinvoiceglaccountitem |
| Schedule | Schedule / ตารางงาน (Schedule) (roles 3) | SCD | ScheduleFacade | scheduleschedule | 0 | 57 | schedulescheduleattachitem |
| Serialcontrol | - | SCL | SerialcontrolFacade | serialcontrolserialcontrol | 0 | 46 | serialcontrolserialcontrolmaterialitem, serialcontrolserialcontrolattachitem |
| Serialnumberupdate | ใบปรับปรุงสถานะ Serial (roles 2) | SNU | SerialnumberupdateFacade | serialnumberupdateserialnumberupdate | 1 | 70 | serialnumberupdateserialnumberupdateserialnumberitem, serialnumberupdateserialnumberupdateattachitem |
| Servicecontract | servicecontract (roles 2) | SC | ServicecontractFacade | servicecontractservicecontract | 0 | 42 | servicecontractservicecontractattachitem |
| Setcourse | setcourse / แบบฟอร์มกำหนดหลักสูตรการฝึกอบรม (roles 2) |  | SetcourseFacade | setcoursesetcourse | 0 | 59 | setcoursesetcoursescheduleitem, setcoursesetcourseexpenseitem, setcoursesetcourseevaluateitem |
| Settlement | ใบปรับปรุงหนี้ (STM) (roles 28) | STM | SettlementFacade | settlementsettlement | 1 | 606 | settlementsettlementapitem, settlementsettlementapprepaiditem, settlementsettlementapcreditnoteitem, settlementsettlementapinvoiceitem, settlementsettlementpaymentitem, settlementsettlementpvwitholdingtaxitem, settlementsettlementapnewinvoiceitem, settlementsettlementaritem, settlementsettlementarprepaiditem, settlementsettlementarcreditnoteitem, settlementsettlementarinvoiceitem, settlementsettlementreceiveitem, settlementsettlementrvwitholdingtaxitem, settlementsettlementarnewinvoiceitem, settlementsettlementreferenceptxitem, settlementsettlementreferencestxitem, settlementsettlementattachitem, settlementsettlementsharedexpenseitem, settlementsettlementtradediscountitem, settlementsettlementarconsignitem, settlementsettlementreturnitem |
| Shiftchangerequest | แบบฟอร์มเปลี่ยนเวลาทำงาน / ใบเปลี่ยนกะ (roles 2) |  | ShiftchangerequestFacade | shiftchangerequestshiftchangerequest | 0 | 29 | shiftchangerequestshiftchangerequestdetail |
| Sinv | sinv / ใบรับวางบิล (roles 5) | SVD, SVG, SVS, Sinv501, Sinv502 | SinvFacade | sinvsinv | 0 | 182 | sinvsinvmaterialitem, sinvsinvdeposititem, sinvsinvinvoiceitem, sinvsinvpaymentitem, sinvsinvcreditnoteitem, sinvsinvwitholdingtaxitem, sinvsinvattachitem |
| Sop | SD-SOP / ใบประมาณการยอดขาย (SOP) (roles 22) |  | SopFacade | sopsop | 0 | 120 | sopsopmaterialitem, sopsopattachitem |
| Specialledgercostcenterupdate | AC-SpecialLedger CostCenter / ใบบันทึกรายการแยกประเภทศูนย์ต้นทุนย่อยย่อย (roles 6) | SLC | SpecialledgercostcenterupdateFacade | specialledgercostcenterupdatespecialledgercostcenterupdate | 0 | 104 | specialledgercostcenterupdatespecialledgercostcenterupdateglaccountitem |
| Specialledgerprofitcenterupdate | ac-_SpecialLedger_ProfitCenter / ใบบันทึกรายการแยกประเภทศูนย์กำไรย่อยย่อย (roles 7) | SLP | SpecialledgerprofitcenterupdateFacade | specialledgerprofitcenterupdatespecialledgerprofitcenterupdate | ไม่มีตาราง | 104 | specialledgerprofitcenterupdatespecialledgerprofitcenterupdateglaccountitem |
| Specialledgerupdate | AC-SpecialLedgerUpdate / ใบบันทึกรายการแยกประเภทย่อย (SPL) (roles 19) | SLU | SpecialledgerupdateFacade | specialledgerupdatespecialledgerupdate | 2 | 55 | specialledgerupdatespecialledgerupdateglaccountitem |
| Stcostcompanyupdate | - | SCCU | StcostcompanyupdateFacade | stcostcompanyupdatestcostcompanyupdate | 0 | 44 | stcostcompanyupdatestcostcompanyupdatematerialitem, stcostcompanyupdatestcostcompanyupdateattachitem |
| Stcosttransitupdate | - | SCTU | StcosttransitupdateFacade | stcosttransitupdatestcosttransitupdate | 0 | 44 | stcosttransitupdatestcosttransitupdatematerialitem, stcosttransitupdatestcosttransitupdateattachitem |
| Stcostupdate | stcostupdate (roles 1) | SCU | StcostupdateFacade | stcostupdatestcostupdate | 0 | 44 | stcostupdatestcostupdatematerialitem, stcostupdatestcostupdateattachitem |
| Stockcompanyupdate | - | STCU | StockcompanyupdateFacade | stockcompanyupdatestockcompanyupdate | 0 | 56 | stockcompanyupdatestockcompanyupdatematerialitem, stockcompanyupdatestockcompanyupdateattachitem |
| Stocktransitupdate | - | STTU | StocktransitupdateFacade | stocktransitupdatestocktransitupdate | 0 | 56 | stocktransitupdatestocktransitupdatematerialitem, stocktransitupdatestocktransitupdateattachitem |
| Stockupdate | mm-StockUpdate / stockupdate (roles 4) | STU | StockupdateFacade | stockupdatestockupdate | 0 | 61 | stockupdatestockupdatematerialitem, stockupdatestockupdateattachitem |
| Subledgerupdate | subledgerupdate (roles 1) |  | SubledgerupdateFacade | subledgerupdatesubledgerupdate | 0 | 55 | subledgerupdatesubledgerupdateglaccountitem |
| Suninquiry | สอบถามข้อมูลทรัพย์ (roles 1) | SIQ | SuninquiryFacade | suninquirysuninquiry | 6 | 39 |  |
| Suninterloan1 | suninterloan1 / ยืนยันลูกค้าตกลงยื่นกู้จริง (roles 2) |  | Suninterloan1Facade | suninterloan1suninterloan1 | ไม่มีตาราง | 57 |  |
| Suninterloan10 | suninterloan10 / ฝ่าย CS รับข้อมูลและ View ดู (roles 2) |  | Suninterloan10Facade | suninterloan10suninterloan10 | ไม่มีตาราง | 49 |  |
| Suninterloan11 | suninterloan11 / ฝ่าย FI รับข้อมูลและ View ดู (roles 2) |  | Suninterloan11Facade | suninterloan11suninterloan11 | ไม่มีตาราง | 49 |  |
| Suninterloan2 | suninterloan2 / ฝ่ายกฏหมายเรียกเก็บเอกสาร (roles 2) |  | Suninterloan2Facade | suninterloan2suninterloan2 | ไม่มีตาราง | 54 | suninterloan2suninterloan2documentbank, suninterloan2suninterloan2documentoffice, suninterloan2suninterloan2documentprivate, suninterloan2suninterloan2documentproperty |
| Suninterloan3 | suninterloan3 / ฝ่ายกฏหมายยืนยันเรียกเก็บเอกสาร (roles 2) |  | Suninterloan3Facade | suninterloan3suninterloan3 | ไม่มีตาราง | 56 | suninterloan3suninterloan3documentbank, suninterloan3suninterloan3documentoffice, suninterloan3suninterloan3documentprivate, suninterloan3suninterloan3documentproperty |
| Suninterloan4 | suninterloan4 / ฝ่ายกฏหมายยืนยันการรับเอกสาร (roles 2) |  | Suninterloan4Facade | suninterloan4suninterloan4 | ไม่มีตาราง | 60 | suninterloan4suninterloan4documentbank, suninterloan4suninterloan4documentoffice, suninterloan4suninterloan4documentprivate, suninterloan4suninterloan4documentproperty |
| Suninterloan5 | suninterloan5 / ฝ่ายประสานงานธนาคารส่งเอกสารให้ธนาคาร (roles 2) |  | Suninterloan5Facade | suninterloan5suninterloan5 | ไม่มีตาราง | 45 |  |
| Suninterloan6 | suninterloan6 / ฝ่ายประสานงานธนาคารขอเอกสารเพิ่ม (roles 2) |  | Suninterloan6Facade | suninterloan6suninterloan6 | ไม่มีตาราง | 48 |  |
| Suninterloan7 | suninterloan7 / ฝ่ายประสานงานธนาคารประสานงานการประเมิณทรัพย์ (roles 2) |  | Suninterloan7Facade | suninterloan7suninterloan7 | ไม่มีตาราง | 47 |  |
| Suninterloan8 | suninterloan8 / ฝ่ายการเงินชำระค่าประเมิณทรัพย์ (roles 2) |  | Suninterloan8Facade | suninterloan8suninterloan8 | ไม่มีตาราง | 43 |  |
| Suninterloan9 | suninterloan9 / ฝ่ายประสานงานธนาคาร แจ้งผลประเมิณ และ ผลวงเงินกู้จริง ให้ CS และ (roles 2) |  | Suninterloan9Facade | suninterloan9suninterloan9 | ไม่มีตาราง | 49 |  |
| Surveyquestionsinter | Present โครงการ / surveyquestionsinter (roles 2) |  | SurveyquestionsinterFacade | surveyquestionsintersurveyquestionsinter | 0 | 109 |  |
| Swapholidayrequest | เปลี่ยนวันหยุด (roles 1) |  | SwapholidayrequestFacade | swapholidayrequestswapholidayrequest | 0 | 24 | swapholidayrequestswapholidayrequestdetail |
| Taxinvoice | taxinvoice / ใบกำกับภาษีซื้อ (roles 4) | PT, PTA, PTC, PurchaseInvoice, ST, STA, STC, SalesInvoice | TaxinvoiceFacade | taxinvoicetaxinvoice | 0 | 34 |  |
| Taxtx | หนังสือรับรองหักณ.ที่จ่าย (WHT) (roles 32) | QWHT, WHT, WHT03, WHT53 | TaxtxFacade | taxtxtaxtx | 2 | 78 | taxtxtaxtxwitholdingtaxitem |
| Testpr | testpr (roles 1) |  | TestprFacade | testprtestpr | 0 | 307 | testprtestprmaterialitem, testprtestprmaterial2item, testprtestprmaterial3item, testprtestprmaterial4item, testprtestprpistatusitem, testprtestprattachitem |
| Timeattendance | timeattendance (roles 2) |  | TimeattendanceFacade | timeattendancetimeattendance | 0 | 21 |  |
| Timechangerequest | - |  | TimechangerequestFacade | timechangerequesttimechangerequest | 0 | 29 | timechangerequesttimechangerequestdetail |
| Timescanupdate | แบบฟอร์มแทนการลงเวลาทำงาน / ใบลงเวลาทำงาน (roles 2) |  | TimescanupdateFacade | timescanupdatetimescanupdate | 0 | 29 | timescanupdatetimescanupdatedetail |
| Transferassets | as-TransferAsset / ใบโอนย้ายทรัพย์สิน (roles 10) | AST, TA | TransferassetsFacade | transferassetstransferassets | 0 | 96 | transferassetstransferassetsgiassetsitem, transferassetstransferassetsgrassetsitem, transferassetstransferassetsattachitem |
| Transferpayment | รายการโอนเงินระหว่างธนาคาร (MTR) (roles 2) | MTR | TransferpaymentFacade | transferpaymenttransferpayment | 8 | 171 | transferpaymenttransferpaymentpaymentitem, transferpaymenttransferpaymentreceiveitem, transferpaymenttransferpaymentglaccountitem, transferpaymenttransferpaymentsubledgeritem, transferpaymenttransferpaymentspecialledgeritem, transferpaymenttransferpaymentprofitcenterglitem, transferpaymenttransferpaymentcostcenterglitem |
| Transferstock | MM-TransferStock / ใบโอนย้ายสินค้า (TSO) (roles 47) | TSO | TransferstockFacade | transferstocktransferstock | 18 | 244 | transferstocktransferstockmaterialitem, transferstocktransferstockattachitem, transferstocktransferstockserialnumberitem, transferstocktransferstockskuitem |
| Transferstockrequest | MM-TransferRequest / ใบขอโอนย้ายสินค้า (TSR) (roles 44) | TSR, TSR2 | TransferstockrequestFacade | transferstockrequesttransferstockrequest | 12 | 158 | transferstockrequesttransferstockrequestmaterialitem, transferstockrequesttransferstockrequestattachitem, transferstockrequesttransferstockrequestserialnumberitem |
| Txitem2 | txitem2 (roles 1) |  | Txitem2Facade | txitem2txitem2 | ไม่มีตาราง | 38 | txitem2txitem2item1, txitem2txitem2item2 |
| Useragreementregister | UserAgreementRegister (roles 1) | UAR | UseragreementregisterFacade | useragreementregisteruseragreementregister | 4 | 47 |  |
| Vatform | AC-VatForm / ใบนำส่งภาษีมูลค่าเพิ่ม (VF) (roles 27) | VF | VatformFacade | vatformvatform | 1 | 70 |  |
| Vattx | vattx (roles 1) |  | VattxFacade | vattxvattx | 0 | 32 |  |
| Wdo | - |  | WdoFacade | wdowdo | 0 | 72 | wdowdoapmediumitem, wdowdoglitem |
| Welfarerequest | welfarerequest (roles 2) |  | WelfarerequestFacade | welfarerequestwelfarerequest | 0 | 37 |  |
| Witholdingtaxform | ใบนำส่งภาษีหัก.ที่จ่าย (WF) / ใบนำส่งภาษีหักณ.ที่จ่าย (WF) (roles 26) | WF, WHTForm, WHTForm03, WHTForm53 | WitholdingtaxformFacade | witholdingtaxformwitholdingtaxform | 1 | 65 | witholdingtaxformwitholdingtaxformwitholdingtaxitem |
| Workinprocess | ใบสั่งการแปรรูป (WIP) (roles 2) | WIP, WIP2 | WorkinprocessFacade | workinprocessworkinprocess | 0 | 409 | workinprocessworkinprocessissueitem, workinprocessworkinprocessreceiveitem, workinprocessworkinprocessactualissueitem, workinprocessworkinprocessactualreceiveitem, workinprocessworkinprocessinboundoutsourceitem, workinprocessworkinprocessap7outsourceitem, workinprocessworkinprocessoverheadexpenseitem, workinprocessworkinprocessoutsourceexpenseitem, workinprocessworkinprocessattachitem |
| Workorder | workorder (roles 1) | WO, WOA | WorkorderFacade | workorderworkorder | 0 | 38 |  |
| Workrequest | - | WR | WorkrequestFacade | workrequestworkrequest | 0 | 191 | workrequestworkrequestmaterialitem, workrequestworkrequestpaymentitem, workrequestworkrequestattachitem |

## model_type = master

| เอกสาร | menu (ชื่อไทย) | variants | controller | main table | rows* | #attr | child tables |
|---|---|---|---|---|---|---|---|
| Aboutus | About Us (roles 1) |  | AboutusFacade | aboutusaboutus | 4 | 13 |  |
| Accountfiscalyear | accountfiscalyear / ปีภาษี (roles 4) |  | AccountfiscalyearFacade | accountfiscalyearaccountfiscalyear | ไม่มีตาราง | 13 | accountfiscalyearaccountfiscalyearperioditem |
| Accountingformular | สูตรการลงบัญชี / สูตรบัญชี (roles 2) |  | AccountingformularFacade | accountingformularaccountingformular | 12 | 29 | accountingformularaccountingformularformularitem, accountingformularaccountingformularproductformularitem |
| Activityconfig | Activity Config (roles 1) |  | ActivityconfigFacade | activityconfigactivityconfig | 5 | 30 | activityconfigactivityconfigconfigitem |
| Activitygroup | Activity Group / กลุ่มขั้นตอน (roles 3) |  | ActivitygroupFacade | activitygroupactivitygroup | 10 | 17 |  |
| Activityinapp | - |  | ActivityinappFacade | activityinappactivityinapp | 0 | 14 |  |
| Activitystatus | ActivityStatus (roles 1) |  | ActivitystatusFacade | activitystatusactivitystatus | 1 | 13 |  |
| Activitystep | Activity Step / ขั้นตอน (roles 3) |  | ActivitystepFacade | activitystepactivitystep | 21 | 17 |  |
| Agency | agency / ข้อมูลบริษัทลูกค้า (roles 3) |  | AgencyFacade | agencyagency | 0 | 6 |  |
| Agreementgroup | กลุ่มโปรโมชั่นส่งเสริมการขาย (roles 4) |  | AgreementgroupFacade | agreementgroupagreementgroup | 10 | 19 | agreementgroupagreementgroupsequenceitem |
| Agreementmaster | หลักเกณฑ์โปรโมชั่น (roles 4) |  | AgreementmasterFacade | agreementmasteragreementmaster | 23 | 15 |  |
| Agreementprocedure | กำหนดวิธีหาโปรโมชั่นส่งเสริมการขาย (roles 4) |  | AgreementprocedureFacade | agreementprocedureagreementprocedure | 6 | 17 | agreementprocedureagreementprocedurecalculationtypeitem |
| Agreementtype | ประเภทโปรโมชั่นส่งเสริมการขาย (roles 4) |  | AgreementtypeFacade | agreementtypeagreementtype | 6 | 12 |  |
| Apsubledger | apsubledger / บัญชีคุมเจ้าหนี้รายตัว (roles 25) |  | ApsubledgerFacade | apsubledgerapsubledger | 28 | 35 | apsubledgerapsubledgerglaccountitem |
| Arsubledger | arsubledger / กำหนดบัญชีที่คุมลูกหนี้รายตัว (roles 25) |  | ArsubledgerFacade | arsubledgerarsubledger | 16 | 35 | arsubledgerarsubledgerglaccountitem |
| Assetgroup | assetgroup (roles 1) |  | AssetgroupFacade | assetgroupassetgroup | 0 | 16 |  |
| Assets | AS- สินทรัพย์(Assets) / สินทรัพย์ (roles 20) |  | AssetsFacade | assetsassets | 18 | 141 | assetsassetsdepreciationitem, assetsassetsoutofareaitem, assetsassetstransferitem, assetsassetsrepairitem, assetsassetsattachitem, assetsassetsdistributeprofitcenteritem, assetsassetsdistributecostcenteritem |
| Assetsbom | assetsbom (roles 1) |  | AssetsbomFacade | assetsbomassetsbom | 0 | 21 | assetsbomassetsbomingredientitem |
| Assetsclass | AS- กลุ่มสินทรัพย์ (AssetsClass) / ข้อมูลกลุ่มสินทรัพย์ (roles 20) |  | AssetsclassFacade | assetsclassassetsclass | 22 | 46 | assetsclassassetsclassassetvalueitem, assetsclassassetsclassbranchitem |
| Assetsgroup | Assets group / กลุ่มสินทรัพย์ (roles 3) |  | AssetsgroupFacade | assetsgroupassetsgroup | 13 | 19 |  |
| Assettype | AssetType / ประเภทสินทรัพย์ (roles 2) |  | AssettypeFacade | assettypeassettype | 0 | 7 |  |
| Associatefeedprice | ราคาทองสมาคม / ราคาฟีด (roles 3) |  | AssociatefeedpriceFacade | associatefeedpriceassociatefeedprice | 2 | 19 |  |
| Attachfiletype | AttachFileType / CR-ประเภทไฟล์ (attachfiletype) (roles 3) |  | AttachfiletypeFacade | attachfiletypeattachfiletype | 2 | 8 |  |
| Attributename | attributename / CM-AttributeName (roles 3) |  | AttributenameFacade | attributenameattributename | 5 | 6 |  |
| Autodealerconfig | AutoDealerConfig (roles 1) |  | AutodealerconfigFacade | autodealerconfigautodealerconfig | 1 | 14 |  |
| Bank | Bank - ธนาคาร / ธนาคาร (roles 34) |  | BankFacade | bankbank | 18 | 19 | bankbankcreditcarditem |
| Bankbook | bankbook / บัญชีเงินฝากธนาคาร (roles 35) |  | BankbookFacade | bankbookbankbook | 9 | 19 |  |
| Bankpayment | bankpayment (roles 1) |  | BankpaymentFacade | bankpaymentbankpayment | ไม่มีตาราง | 7 |  |
| Bankreconcileconfig | BankreconcileConfig / ตั้งค่าระบบ (roles 11) |  | BankreconcileconfigFacade | bankreconcileconfigbankreconcileconfig | 5 | 60 | bankreconcileconfigbankreconcileconfigglitem, bankreconcileconfigbankreconcileconfigtransferitem, bankreconcileconfigbankreconcileconfigmatchsearchitem, bankreconcileconfigbankreconcileconfigreceivemethoditem, bankreconcileconfigbankreconcileconfigpaymentmethoditem |
| Banner | Banner (roles 1) |  | BannerFacade | bannerbanner | 1 | 16 |  |
| Bannerconfig | BannerConfig (roles 1) |  | BannerconfigFacade | bannerconfigbannerconfig | 1 | 23 | bannerconfigbannerconfigadvertiseitem |
| Batchnumber | BatchNumber / ล็อตสินค้า (roles 29) |  | BatchnumberFacade | batchnumberbatchnumber | 2 | 17 |  |
| Branch | Branch / สาขา (roles 36) |  | BranchFacade | branchbranch | 7 | 30 | branchbranchdeliveryplaceitem |
| Btncpricelist | BtncPriceList / CR-Pricelist (roles 3) |  | BtncpricelistFacade | btncpricelistbtncpricelist | 1 | 20 |  |
| Budgetmaster | budgetmaster / กำหนดงบประมาณ (roles 21) |  | BudgetmasterFacade | budgetmasterbudgetmaster | 20 | 39 | budgetmasterbudgetmasterbudgetitem |
| Businessdocumentattribute | CM-BusinessdocumentAttribute / กำหนดประเภทเอกสาร (roles 22) |  | BusinessdocumentattributeFacade | businessdocumentattributebusinessdocumentattribute | 50 | 18 | businessdocumentattributebusinessdocumentattributeattributeitem |
| Businessentity | นิติบุคคล (roles 1) |  | BusinessentityFacade | businessentitybusinessentity | 2 | 38 |  |
| Businesspartner | Business Partner / ลูกค้า/ผู้ขาย (roles 42) |  | BusinesspartnerFacade | businesspartnerbusinesspartner | 30 | 227 | businesspartnerbusinesspartnercustomercontactitem, businesspartnerbusinesspartnervendorcontactitem, businesspartnerbusinesspartnerbusinessplaceitem, businesspartnerbusinesspartnershiptoitem, businesspartnerbusinesspartnershippingpointitem, businesspartnerbusinesspartnerbilltoitem, businesspartnerbusinesspartnerpayeritem, businesspartnerbusinesspartnerpayeeitem, businesspartnerbusinesspartnerbankitem, businesspartnerbusinesspartnerreceiveitem, businesspartnerbusinesspartnerpaymentitem, businesspartnerbusinesspartnerattachitem |
| Businesspartnertype | BusinessPartnerType / ประเภทบริษัท (roles 33) |  | BusinesspartnertypeFacade | businesspartnertypebusinesspartnertype | 34 | 18 |  |
| Businesspartnerview | businesspartnerview / กำหนดมุมมองคู่ค้า (roles 29) |  | BusinesspartnerviewFacade | businesspartnerviewbusinesspartnerview | 4 | 20 | businesspartnerviewbusinesspartnerviewbusinesspartneritem |
| Businessplace | businessplace / สาขาที่จดทะเบียน (roles 34) |  | BusinessplaceFacade | businessplacebusinessplace | 7 | 26 |  |
| Businesstype | ลักษณะธุรกิจ (roles 4) |  | BusinesstypeFacade | businesstypebusinesstype | 6 | 12 |  |
| Businessunit | businessunit / หน่วยธุรกิจ (roles 17) |  | BusinessunitFacade | businessunitbusinessunit | 8 | 40 | businessunitbusinessunitprofitcenterhierarchyitem, businessunitbusinessunitprofitcenteritem, businessunitbusinessunitcostcenterhierarchyitem, businessunitbusinessunitcostcenteritem, businessunitbusinessunitprofitcentermaterialgroupitem, businessunitbusinessunitcostcentermaterialgroupitem |
| Businessunitgroup | ข้อมูลกลุ่มหน่วยธุรกิจ (roles 1) |  | BusinessunitgroupFacade | businessunitgroupbusinessunitgroup | 3 | 11 |  |
| Calltype | calltype / ประเภทการโทร (roles 3) |  | CalltypeFacade | calltypecalltype | 0 | 8 |  |
| Campaign | Campaign / SD-ข้อมูลCampaign (roles 3) |  | CampaignFacade | campaigncampaign | 1 | 19 | campaigncampaignpromotionitem |
| Cashdiscountterm | - |  | CashdiscounttermFacade | cashdiscounttermcashdiscountterm | ไม่มีตาราง | 13 | cashdiscounttermcashdiscounttermdiscountitem |
| Cashflowconfig | - |  | CashflowconfigFacade | cashflowconfigcashflowconfig | ไม่มีตาราง | 54 | cashflowconfigcashflowconfigcashinformatitem, cashflowconfigcashflowconfigcashoutformatitem, cashflowconfigcashflowconfigcashindataitem, cashflowconfigcashflowconfigcashoutdataitem |
| Center | - |  | CenterFacade | centercenter | 0 | 7 |  |
| Centerplan | centerplan / ศูนย์ต้นทุน/กำไร(แผน) (roles 23) |  | CenterplanFacade | centerplancenterplan | 3 | 38 | centerplancenterplanglaccountitem |
| Characteristic | Characteristic / ค่าคุณสมบัติ (roles 25) |  | CharacteristicFacade | characteristiccharacteristic | 174 | 20 | characteristiccharacteristicpropertyitem |
| Characteristicclass | characteristicclass / กลุ่มคุณสมบัติ (roles 25) |  | CharacteristicclassFacade | characteristicclasscharacteristicclass | 30 | 39 | characteristicclasscharacteristicclasspropertyitem, characteristicclasscharacteristicclasspropertydependencyitem, characteristicclasscharacteristicclassgenerateitem |
| Chequebook | chequebook / สมุดเช็ค (roles 30) |  | ChequebookFacade | chequebookchequebook | 3 | 36 | chequebookchequebookchequeitem |
| Colletioncategory | colletioncategory / CR- ประเภทเงินที่เรียกเก็บ(Colletioncategory) (roles 3) |  | ColletioncategoryFacade | colletioncategorycolletioncategory | 1 | 11 |  |
| Communicationtype | Communicationtype / ประเภทการติดต่อ (roles 3) |  | CommunicationtypeFacade | communicationtypecommunicationtype | 10 | 11 |  |
| Companyprice | Company Price / ราคาทองแบบกำหนดเอง (roles 3) |  | CompanypriceFacade | companypricecompanyprice | 181 | 51 | companypricecompanypricematerialtypepriceitem, companypricecompanypricematerialgrouppriceitem, companypricecompanypricematerialviewpriceitem |
| Competency | Competency / ข้อมูลการประเมินผลสมรรถภาพการทำงาน (roles 3) |  | CompetencyFacade | competencycompetency | 1 | 11 |  |
| Condiment | Condiment (roles 1) |  | CondimentFacade | condimentcondiment | 1 | 14 | condimentcondimentpredefineitem |
| Conditiondata | conditiondata / ราคาและเงื่อนไข (roles 27) |  | ConditiondataFacade | conditiondataconditiondata | 9 | 120 | conditiondataconditiondatabusinesspartneritem, conditiondataconditiondatabranchitem, conditiondataconditiondataoutletitem, conditiondataconditiondatastoragelocationitem, conditiondataconditiondatapriceitem, conditiondataconditiondatadiscountitem |
| Conditiongroup | conditiongroup / กลุ่มราคาและเงื่อนไข (roles 27) |  | ConditiongroupFacade | conditiongroupconditiongroup | 13 | 19 | conditiongroupconditiongroupsequenceitem |
| Conditionmaster | conditionmaster / หลักเกณฑ์ราคาและเงื่อนไข (roles 27) |  | ConditionmasterFacade | conditionmasterconditionmaster | 29 | 21 |  |
| Conditiontype | conditiontype / ประเภทราคาและเงื่อนไข (roles 27) |  | ConditiontypeFacade | conditiontypeconditiontype | 11 | 12 |  |
| Configfeedprice | ConfigFeedPrice (roles 1) |  | ConfigfeedpriceFacade | configfeedpriceconfigfeedprice | 1 | 17 |  |
| Consignmentgoldconfig | Config ขายฝากทอง / ตั้งค่าขายฝากทอง (roles 3) |  | ConsignmentgoldconfigFacade | consignmentgoldconfigconsignmentgoldconfig | 2 | 43 | consignmentgoldconfigconsignmentgoldconfiginterestitem, consignmentgoldconfigconsignmentgoldconfiginterestfractionitem |
| Contactaddressbook | ContactAddressBook / CR-ผู้ติดต่อ(ContactAddressBook) (roles 3) |  | ContactaddressbookFacade | contactaddressbookcontactaddressbook | 1 | 25 | contactaddressbookcontactaddressbookbusinesspartneritem |
| Contactaddressbooktype | ContactAddressBookType / CR-ประเภทผู้ติดต่อ(ContactAddressBookType) (roles 3) |  | ContactaddressbooktypeFacade | contactaddressbooktypecontactaddressbooktype | 1 | 10 |  |
| Contacttype | ประเภทการติดต่อ (roles 1) |  | ContacttypeFacade | contacttypecontacttype | 16 | 11 |  |
| Contactus | Contact Us (roles 1) |  | ContactusFacade | contactuscontactus | 4 | 22 |  |
| Costallocation | CostAllocation (roles 1) |  | CostallocationFacade | costallocationcostallocation | 1 | 45 | costallocationcostallocationcostcenterformitem, costallocationcostallocationcostcentertoitem, costallocationcostallocationintercompanyitem |
| Costcenter | Costcenter - ศูนย์ค่าใช้จ่าย / ศูนย์ต้นทุน (roles 24) |  | CostcenterFacade | costcentercostcenter | 10 | 11 |  |
| Costcenterallocation | การปันส่วนศูนย์ต้นทุน (roles 20) |  | CostcenterallocationFacade | costcenterallocationcostcenterallocation | 3 | 29 | costcenterallocationcostcenterallocationglaccountitem |
| Costcentergroup | - |  | CostcentergroupFacade | costcentergroupcostcentergroup | ไม่มีตาราง | 45 | costcentergroupcostcentergroupcostcenteritem |
| Costcenterhierarchy | CO-CostCenterHierarchy / โครงสร้างศูนย์ต้นทุน (roles 22) |  | CostcenterhierarchyFacade | costcenterhierarchycostcenterhierarchy | 10 | 62 | costcenterhierarchycostcenterhierarchybranchitem, costcenterhierarchycostcenterhierarchydepartmentitem, costcenterhierarchycostcenterhierarchyhierarchyitem |
| Costcenterkey | CO-CostCenterKey / หลักเกณฑ์ที่ใช้ตรวจสอบศูนย์ต้นทุน (roles 22) |  | CostcenterkeyFacade | costcenterkeycostcenterkey | 6 | 13 |  |
| Costcentertype | - |  | CostcentertypeFacade | costcentertypecostcentertype | ไม่มีตาราง | 11 |  |
| Costcenterview | CO-CostCenterView / ประเภทศูนย์ต้นทุน (roles 22) |  | CostcenterviewFacade | costcenterviewcostcenterview | 4 | 14 |  |
| Country | ประเทศ (roles 2) |  | CountryFacade | countrycountry | 17 | 12 |  |
| Coupontype | ประเภทคูปอง (roles 1) |  | CoupontypeFacade | coupontypecoupontype | 4 | 13 |  |
| Course | Course / ข้อมูลหลักสูตรอบรม (roles 2) |  | CourseFacade | coursecourse | 1 | 57 | coursecoursescheduleitem, coursecourseexpenseitem, coursecourseevaluateitem |
| Courseevaluate | CourseEvaluate / แบบฟอร์มประเมินผลการฝึกอบรม (roles 2) |  | CourseevaluateFacade | courseevaluatecourseevaluate | 1 | 11 |  |
| Creditcard | CreditCard / Creditcard Type (roles 3) |  | CreditcardFacade | creditcardcreditcard | 4 | 17 | creditcardcreditcardcreditcarditem |
| Creditcardtype | Creditcardtype / ประเภทบัตรเครดิต (roles 3) |  | CreditcardtypeFacade | creditcardtypecreditcardtype | 34 | 18 |  |
| Currency | CR- สกุลเงิน (Currency) / สกุลเงิน Currency (roles 4) |  | CurrencyFacade | currencycurrency | 5 | 11 |  |
| Customergroup | Customer Group / ข้อมูลกลุ่มลูกค้า (roles 34) |  | CustomergroupFacade | customergroupcustomergroup | 13 | 14 |  |
| Customerinter | customerinter / ข้อมูลลูกค้า (roles 2) |  | CustomerinterFacade | customerintercustomerinter | 0 | 311 |  |
| Customershipping | สถานที่ส่งของ(ลูกค้า) (roles 24) |  | CustomershippingFacade | customershippingcustomershipping | 4 | 17 |  |
| Customersources | customersources / แหล่งที่มาของลูกค้า (roles 3) |  | CustomersourcesFacade | customersourcescustomersources | ไม่มีตาราง | 6 |  |
| Customertype | customertype / ประเภทลูกค้า (roles 33) |  | CustomertypeFacade | customertypecustomertype | 16 | 11 |  |
| Datamigration | ConfFieldDownload / Datamigration (roles 5) |  | DatamigrationFacade | datamigrationdatamigration | 94 | 17 | datamigrationdatamigrationlistitem |
| Dataviewtype | CR-DataViewType / dataviewtype (roles 3) |  | DataviewtypeFacade | dataviewtypedataviewtype | 6 | 11 |  |
| Delinquent | Delinquent / ข้อมูลประเภทการกระทำผิด (roles 3) |  | DelinquentFacade | delinquentdelinquent | 1 | 16 | delinquentdelinquentdetailitem |
| Deliveryplace | CR-สถานที่รับสินค้า (Deliveryplace) / สถานที่รับสินค้า (roles 32) |  | DeliveryplaceFacade | deliveryplacedeliveryplace | 7 | 17 |  |
| Department | CR- แผนก/ฝ่าย (Department) / แผนก/หน่วยงาน (roles 36) |  | DepartmentFacade | departmentdepartment | 11 | 26 | departmentdepartmentmanpoweritem |
| Depreciationarea | DepreciationArea / ขอบเขตการคำนวณค่าเสื่อม (roles 2) |  | DepreciationareaFacade | depreciationareadepreciationarea | 0 | 13 | depreciationareadepreciationareaspreadsheetsitem |
| Depreciationkey | AS- ค่าเสื่อม(Depreciationkey) / ประเภทการคิดค่าเสื่อม (roles 20) |  | DepreciationkeyFacade | depreciationkeydepreciationkey | 4 | 11 |  |
| Depreciationmethod | AS-วิธีคำนวณค่าเสื่อม (DepreciationMethod) / วิธีการคิดค่าเสื่อมราคา (roles 20) |  | DepreciationmethodFacade | depreciationmethoddepreciationmethod | 2 | 11 |  |
| Discountformula | DiscountFormula / SD-วิธีคำนวณส่วนลด (roles 2) |  | DiscountformulaFacade | discountformuladiscountformula | 1 | 65 | discountformuladiscountformulaconditonitem, discountformuladiscountformuladiscountpriceitem, discountformuladiscountformuladiscountamountitem, discountformuladiscountformuladiscountpercentquantityitem, discountformuladiscountformuladiscountpercentvalueitem, discountformuladiscountformulafreegiftitem |
| Discounttype | DiscountType (roles 1) |  | DiscounttypeFacade | discounttypediscounttype | 1 | 12 |  |
| Distributionchannel | distributionchannel / ช่องทางจำหน่าย (roles 30) |  | DistributionchannelFacade | distributionchanneldistributionchannel | 4 | 19 | distributionchanneldistributionchannelcustomeritem |
| District | อำเภอ / เขต/อำเภอ (roles 4) |  | DistrictFacade | districtdistrict | 933 | 20 |  |
| Division | division / หน่วยธุรกิจ (roles 30) |  | DivisionFacade | divisiondivision | 20 | 11 |  |
| Documentcategory | CR-documentcategory / ประเภทงานเอกสาร (roles 20) |  | DocumentcategoryFacade | documentcategorydocumentcategory | 687 | 16 | documentcategorydocumentcategorymaterialitem |
| Documentsuninter | courseevaluate / ข้อมูล ระบุเอกสาร (roles 2) |  | DocumentsuninterFacade | documentsuninterdocumentsuninter | 0 | 10 | documentsuninterdocumentsuninteritemrequest |
| Dunningconfig | dunningconfig (roles 1) |  | DunningconfigFacade | dunningconfigdunningconfig | ไม่มีตาราง | 217 | dunningconfigdunningconfigconditionitem, dunningconfigdunningconfiggroupitem |
| Employee | Employee - พนักงาน / พนักงาน (roles 34) |  | EmployeeFacade | employeeemployee | 33 | 174 | employeeemployeedirectreportitem, employeeemployeedepartmentitem, employeeemployeesubpositionitem, employeeemployeebranchitem, employeeemployeestoragelocationitem, employeeemployeeoutletitem, employeeemployeejournalitem, employeeemployeecharttypeitem, employeeemployeeassetitem, employeeemployeelineaccountitem, employeeemployeefacebookaccountitem |
| Employeeattendance | Employeeattendance / ข้อมูลเวลาทำงาน (roles 3) |  | EmployeeattendanceFacade | employeeattendanceemployeeattendance | 1 | 90 | employeeattendanceemployeeattendanceleaveprofileitem, employeeattendanceemployeeattendancelateitem, employeeattendanceemployeeattendanceleaveitem |
| Employeedev | employeedev / ข้อมูลการฝึกอบรมพนักงาน (roles 2) |  | EmployeedevFacade | employeedevemployeedev | 0 | 53 | employeedevemployeedevtalentitem, employeedevemployeedevcomputerskillitem, employeedevemployeedevtrainingitem, employeedevemployeedevlanguageitem, employeedevemployeedevtraingworkingitem |
| Employeegroup | EmployeeGroup / ข้อมูลกลุ่มพนักงาน (roles 3) |  | EmployeegroupFacade | employeegroupemployeegroup | 1 | 11 |  |
| Employeepayroll | Employeepayroll / ข้อมูลเงินเดือนพนักงานรายบุคคล (roles 3) |  | EmployeepayrollFacade | employeepayrollemployeepayroll | 1 | 220 | employeepayrollemployeepayrollincomeitem, employeepayrollemployeepayrollexpensehistoryitem, employeepayrollemployeepayrollsalaryslipitem |
| Employeepayrollx | employeepayrollx (roles 1) |  | EmployeepayrollxFacade | employeepayrollxemployeepayrollx | 0 | 152 | employeepayrollxemployeepayrollxsalaryhistoryitem, employeepayrollxemployeepayrollxexpensehistoryitem |
| Employeetype | Employeetype / ประเภทพนักงาน (roles 4) |  | EmployeetypeFacade | employeetypeemployeetype | 1 | 10 |  |
| Emppayroll | Emppayroll (roles 2) |  | EmppayrollFacade | emppayrollemppayroll | 1 | 41 | emppayrollemppayrollincomeitem, emppayrollemppayrollexpensitem |
| Entitygroup | Entity Group (roles 1) |  | EntitygroupFacade | entitygroupentitygroup | 2 | 8 |  |
| Exchangerate | ExchangeRate / อัตราแลกเปลี่ยน (roles 2) |  | ExchangerateFacade | exchangerateexchangerate | 7 | 17 |  |
| Faq | FAQ (roles 1) |  | FaqFacade | faqfaq | 4 | 13 |  |
| Feature | Feature (roles 2) |  | FeatureFacade | featurefeature | 4 | 11 |  |
| Fiscalyears | CR- ปีบัญชี(FiscalYear) / ปีภาษี (roles 27) |  | FiscalyearsFacade | fiscalyearsfiscalyears | 18 | 19 | fiscalyearsfiscalyearsperioditem |
| Fistatement | Fistatement (roles 19) |  | FistatementFacade | fistatementfistatement | 1 | 35 | fistatementfistatementrevenueitem, fistatementfistatementvariablecostitem, fistatementfistatementfixcostitem |
| Fistatementrep | Fistatementrep / ชื่องบการเงิน (roles 22) |  | FistatementrepFacade | fistatementrepfistatementrep | 6 | 8 |  |
| Fistatementrepfmt | fistatementrepfmt / รูปแบบงบการเงิน (roles 22) |  | FistatementrepfmtFacade | fistatementrepfmtfistatementrepfmt | 6 | 42 | fistatementrepfmtfistatementrepfmtdetailitem, fistatementrepfmtfistatementrepfmtvalueitem |
| Formconfig | ตั้งค่า Form (roles 1) |  | FormconfigFacade | formconfigformconfig | 64 | 21 |  |
| Futureaction | งานที่ต้องทำต่อไป (roles 2) |  | FutureactionFacade | futureactionfutureaction | 4 | 11 |  |
| Generalsubledger | - |  | GeneralsubledgerFacade | generalsubledgergeneralsubledger | ไม่มีตาราง | 14 | generalsubledgergeneralsubledgersubledgeritem |
| Geography | ภาค (roles 1) |  | GeographyFacade | geographygeography | 11 | 11 |  |
| Ggwproduct | - |  | GgwproductFacade | ggwproductggwproduct | 0 | 14 |  |
| Giftvoucher | Giftvoucher / SD-บัตรกำนัล (roles 2) |  | GiftvoucherFacade | giftvouchergiftvoucher | 1 | 23 |  |
| Glaccount | AC-GLAccount / หมายเลขรายการลงบัญชี (roles 30) |  | GlaccountFacade | glaccountglaccount | 846 | 48 | glaccountglaccountsubledgeritem, glaccountglaccountreportitem, glaccountglaccountreversetitem |
| Glaccountgroup | GLAccountGroup (roles 1) |  | GlaccountgroupFacade | glaccountgroupglaccountgroup | 48 | 11 |  |
| Glaccounttype | AC-GLAccountType / ประเภทหมายเลขบัญชี (roles 22) |  | GlaccounttypeFacade | glaccounttypeglaccounttype | 642 | 15 |  |
| Glcostcenter | AC-GltxCostCenter / กำหนดบัญชีที่คุมศูนย์ต้นทุน (roles 22) |  | GlcostcenterFacade | glcostcenterglcostcenter | 3 | 18 | glcostcenterglcostcenterglaccountitem |
| Glmovementtype | - |  | GlmovementtypeFacade | glmovementtypeglmovementtype | ไม่มีตาราง | 12 | glmovementtypeglmovementtypedocumenttypeitem |
| Glprocessformat | AC-GLProcessformat / รูปแบบการลงบัญชี (roles 26) |  | GlprocessformatFacade | glprocessformatglprocessformat | 103 | 64 | glprocessformatglprocessformatmovementtypeitem, glprocessformatglprocessformatgltypeitem |
| Glprofitcenter | AC-GltxProfitCenter / กำหนดบัญชีที่คุมศูนย์กำไร (roles 23) |  | GlprofitcenterFacade | glprofitcenterglprofitcenter | 2 | 18 | glprofitcenterglprofitcenterglaccountitem |
| Glspecialledger | AC-GLSpecialLedger / กำหนดบัญชีที่คุมแยกประเภทพิเศษ (roles 22) |  | GlspecialledgerFacade | glspecialledgerglspecialledger | 3 | 169 | glspecialledgerglspecialledgercustomertypeitem, glspecialledgerglspecialledgercustomergroupitem, glspecialledgerglspecialledgervendortypeitem, glspecialledgerglspecialledgervendorgroupitem, glspecialledgerglspecialledgerbusinesspartneritem, glspecialledgerglspecialledgerdepartmenttypeitem, glspecialledgerglspecialledgerdepartmentitem, glspecialledgerglspecialledgerbranchitem, glspecialledgerglspecialledgeroutletitem, glspecialledgerglspecialledgermaterialtypeitem, glspecialledgerglspecialledgermaterialgroupitem, glspecialledgerglspecialledgermaterialitem, glspecialledgerglspecialledgerdivisionitem, glspecialledgerglspecialledgerdistributionchannelitem, glspecialledgerglspecialledgersaleorghierarchyitem, glspecialledgerglspecialledgersaleorganizationitem, glspecialledgerglspecialledgerpaymentmethoditem, glspecialledgerglspecialledgerreceivemethoditem, glspecialledgerglspecialledgerbankbookitem |
| Glsubledger | Glsubledger / กำหนดบัญชีรายตัว (roles 3) |  | GlsubledgerFacade | glsubledgerglsubledger | ไม่มีตาราง | 21 | glsubledgerglsubledgerglaccountitem |
| Gltxtemplate | gltxtemplate / รายการลงบัญชีที่ใช้ประจำ (roles 23) |  | GltxtemplateFacade | gltxtemplategltxtemplate | 3 | 18 | gltxtemplategltxtemplateglaccountitem |
| Gltype | gltype / ประเภทรายการบัญชี (roles 25) |  | GltypeFacade | gltypegltype | 434 | 14 |  |
| Goldassociationprice | GoldAssociationPrice (roles 1) |  | GoldassociationpriceFacade | goldassociationpricegoldassociationprice | 1 | 26 |  |
| Goldinstallmentconfig | goldinstallmentconfig (roles 1) |  | GoldinstallmentconfigFacade | goldinstallmentconfiggoldinstallmentconfig | 2 | 17 | goldinstallmentconfiggoldinstallmentconfigfeeitem |
| Goldtraderprice | GoldTraderPrice (roles 1) |  | GoldtraderpriceFacade | goldtraderpricegoldtraderprice | 1 | 25 | goldtraderpricegoldtraderpricepriceitem |
| Helpdesktype | helpdesktype / ข้อมูลปัญหาที่แจ้ง (roles 3) |  | HelpdesktypeFacade | helpdesktypehelpdesktype | 0 | 6 |  |
| Holidaycalendar | ข้อมูลวันหยุดประจำปี / วันหยุด (roles 4) |  | HolidaycalendarFacade | holidaycalendarholidaycalendar | 3 | 15 |  |
| Holidaygroup | CR-กลุ่มวันหยุด(Holidaygroup) / รูปแบบวันหยุด (roles 7) |  | HolidaygroupFacade | holidaygroupholidaygroup | 3 | 19 | holidaygroupholidaygroupholidayitem |
| Holidaytype | ข้อมูลประเภทวันหยุด / ประเภทวันหยุด (roles 4) |  | HolidaytypeFacade | holidaytypeholidaytype | 6 | 12 |  |
| Holidayyear | CR-ปฏิทินวันหยุด (Holidayyear) / วันหยุดประจำปี (roles 6) |  | HolidayyearFacade | holidayyearholidayyear | 7 | 20 | holidayyearholidayyearholidayitem |
| Importtime | importtime / กำหนดเครื่องแสกนนิ้ว (roles 3) |  | ImporttimeFacade | importtimeimporttime | 1 | 19 |  |
| Income | Income / รายได้ค่าใช้จ่าย (roles 3) |  | IncomeFacade | incomeincome | 1 | 15 |  |
| Incometax | Incometax / ข้อมูลภาษี (roles 3) |  | IncometaxFacade | incometaxincometax | 1 | 49 | incometaxincometaxtaxstepitem |
| Incometype | Incometype (roles 2) |  | IncometypeFacade | incometypeincometype | 1 | 10 |  |
| Insurancenotificationtype | ประเภทการแจ้งประกันภัย (roles 4) |  | InsurancenotificationtypeFacade | insurancenotificationtypeinsurancenotificationtype | 4 | 8 |  |
| Insurancetype | รูปแบบประกัน (roles 4) |  | InsurancetypeFacade | insurancetypeinsurancetype | 6 | 12 |  |
| Internalorder | InternalOrder (roles 1) |  | InternalorderFacade | internalorderinternalorder | 1 | 11 |  |
| Interviewevaluate | interviewevaluate / แบบฟอร์มประเมินผลการสัมภาษณ์งาน (roles 3) |  | InterviewevaluateFacade | interviewevaluateinterviewevaluate | 1 | 12 |  |
| Itemcategory | Itemcategory / ประเภทข้อมูล (roles 21) |  | ItemcategoryFacade | itemcategoryitemcategory | 43 | 14 |  |
| Itemcategoryconfig | CR-ItemCategory Config / หลักเกณฑ์ประเภทข้อมูล (roles 20) |  | ItemcategoryconfigFacade | itemcategoryconfigitemcategoryconfig | 4 | 23 | itemcategoryconfigitemcategoryconfigitemcategoryitem |
| Jobstatus | jobstatus / สถานะโปรเจค (roles 2) |  | JobstatusFacade | jobstatusjobstatus | 0 | 11 |  |
| Jobstatusgroup | jobstatusgroup (roles 1) |  | JobstatusgroupFacade | jobstatusgroupjobstatusgroup | 0 | 7 |  |
| Jobtype | jobtype / ประเภทโปรเจค (roles 2) |  | JobtypeFacade | jobtypejobtype | 0 | 25 | jobtypejobtypejobstatusitem |
| Journal | AC-Journal / สมุดรายวัน (roles 26) |  | JournalFacade | journaljournal | 8 | 11 |  |
| Kitchen | Kitchen (roles 2) |  | KitchenFacade | kitchenkitchen | 1 | 17 |  |
| Kpi | kpi / ข้อมูลการประเมินผลตัวชี้วัดการทำงาน (roles 3) |  | KpiFacade | kpikpi | 1 | 16 |  |
| Kpilevel | kpilevel / ข้อมูลระดับการประเมินผลตัวชี้วัดการทำงาน (roles 3) |  | KpilevelFacade | kpilevelkpilevel | 1 | 10 |  |
| Kpitarget | กำหนดเป้า KPI / กำหนดเป้าหมาย KPI (roles 18) |  | KpitargetFacade | kpitargetkpitarget | 3 | 44 | kpitargetkpitargetkpitargetitem, kpitargetkpitargetkpiitem |
| Leaveprofile | Leave profile / ข้อมูลสิทธิการลาของระดับพนักงาน (roles 4) |  | LeaveprofileFacade | leaveprofileleaveprofile | 3 | 49 |  |
| Leavetype | ข้อมูลประเภทวันลา / ประเภทวันลา (roles 4) |  | LeavetypeFacade | leavetypeleavetype | 3 | 14 |  |
| Lecturer | lecturer / ข้อมูลวิทยากร (roles 2) |  | LecturerFacade | lecturerlecturer | 0 | 16 |  |
| Loancontract | สัญญาเงินกู้ (roles 1) |  | LoancontractFacade | loancontractloancontract | 3 | 48 | loancontractloancontractinterestrateitem, loancontractloancontractloanmovementitem, loancontractloancontractattachitem |
| Loantype | รูปแบบสินเชื่อ (roles 4) |  | LoantypeFacade | loantypeloantype | 6 | 11 |  |
| Location | Location (roles 1) |  | LocationFacade | locationlocation | 0 | 16 |  |
| Lockdata | CR- ล็อกห้ามแก้ไข(Lockdata) / LockData (roles 4) |  | LockdataFacade | lockdatalockdata | 1 | 14 | lockdatalockdataperioditem |
| Maincustomerkey | maincustomerkey (roles 1) |  | MaincustomerkeyFacade | maincustomerkeymaincustomerkey | 4 | 125 | maincustomerkeymaincustomerkeyhistoryitem, maincustomerkeymaincustomerkeyattachitem |
| Manageuserauthen | Manage Customer Authen (roles 4) |  | ManageuserauthenFacade | manageuserauthenmanageuserauthen | 0 | 14 |  |
| Marketingchanel | ช่องทางการตลาด (roles 4) |  | MarketingchanelFacade | marketingchanelmarketingchanel | 10 | 15 |  |
| Marketinggroup | กลุ่มการตลาด (roles 4) |  | MarketinggroupFacade | marketinggroupmarketinggroup | 6 | 12 |  |
| Marketlist | Marketlist / รายการซื้อประจำ (roles 27) |  | MarketlistFacade | marketlistmarketlist | 4 | 19 | marketlistmarketlistmateriallistitem |
| Marketprice | marketprice / ราคาซื้อประจำ (roles 27) |  | MarketpriceFacade | marketpricemarketprice | 4 | 22 | marketpricemarketpricepricelistitem |
| Markupfeedprice | ข้อมูลการปรับปรุงราคาสินค้า (roles 2) |  | MarkupfeedpriceFacade | markupfeedpricemarkupfeedprice | 2 | 25 | markupfeedpricemarkupfeedpriceggwproductitem |
| Masterconfiglimitadjust | Config Limit Adjust / ตั้งค่ายอดเงินปรับปรุง (roles 3) |  | MasterconfiglimitadjustFacade | masterconfiglimitadjustmasterconfiglimitadjust | 5 | 14 |  |
| Material | CR- สินค้า(Material) / สินค้า (roles 41) |  | MaterialFacade | materialmaterial | 1460 | 170 | materialmaterialcharacteristicitem, materialmaterialattachitem, materialmaterialunitofmeasureitem, materialmaterialunitconvertitem, materialmaterialassembleitem, materialmaterialsobomitem, materialmaterialcustomertypeitem, materialmaterialmembertypeitem, materialmaterialwithdrawproductitem |
| Materialcategory | CR-materialcategory / หมวดสินต้า (roles 29) |  | MaterialcategoryFacade | materialcategorymaterialcategory | 6 | 16 | materialcategorymaterialcategorymaterialtypeitem |
| Materialgroup | CR- กลุ่มสินค้า(Materialgroup) / ข้อมูลกลุ่มสินค้า (roles 40) |  | MaterialgroupFacade | materialgroupmaterialgroup | 472 | 82 | materialgroupmaterialgroupunitofmeasureitem, materialgroupmaterialgroupunitconvertitem |
| Materialmovingtype | MaterialMovingType (roles 1) |  | MaterialmovingtypeFacade | materialmovingtypematerialmovingtype | 7 | 12 |  |
| Materialset | MaterialSet (roles 1) |  | MaterialsetFacade | materialsetmaterialset | 1 | 17 | materialsetmaterialsetmaterialsetlistitem |
| Materialsubgroup | Material SubGroup / ข้อมูลกลุ่มสินค้าย่อย (roles 5) |  | MaterialsubgroupFacade | materialsubgroupmaterialsubgroup | 1 | 20 |  |
| Materialsubgroupcondition | Materialsubgroupcondition / เงื่อนไขจัดกลุ่มสินค้าย่อย (roles 3) |  | MaterialsubgroupconditionFacade | materialsubgroupconditionmaterialsubgroupcondition | 2 | 19 | materialsubgroupconditionmaterialsubgroupconditionpropertyitem |
| Materialtype | CR- ประเภทสินค้า (Materialtype) / ประเภทสินค้า (roles 37) |  | MaterialtypeFacade | materialtypematerialtype | 95 | 28 |  |
| Materialview | CR-MaterialView / กำหนดมุมมองสินค้า (roles 28) |  | MaterialviewFacade | materialviewmaterialview | 3 | 20 | materialviewmaterialviewmaterialitem |
| Matgroupasasset | AS- กลุ่มวัสดุของกลุ่มสินทรัพย์ (MatGroupAsAsset) / กลุ่มสินค้าที่เป็นสินทรัพย์ (roles 20) |  | MatgroupasassetFacade | matgroupasassetmatgroupasasset | 21 | 18 |  |
| Member | member / สมาชิก (roles 26) |  | MemberFacade | membermember | 2 | 112 | membermemberavailablecouponitem, membermemberusedcouponitem, membermemberexpiredcouponitem, membermemberpointearnitem, membermembermembertypehistoryitem |
| Membertype | SD-ประเภทสมาชิก / ประเภทสมาชิก (roles 25) |  | MembertypeFacade | membertypemembertype | 6 | 16 |  |
| Movementtype | CR- ประเภทการเคลื่อนไหวสินค้า (MovementType) / ประเภทรายการ (roles 24) |  | MovementtypeFacade | movementtypemovementtype | 685 | 75 | movementtypemovementtypematerialtypeitem, movementtypemovementtypepurchasegroupitem, movementtypemovementtypetxtypeitem, movementtypemovementtypedocumentcategoryitem, movementtypemovementtypesettleruleitem, movementtypemovementtypematerialcategoryitem, movementtypemovementtypeitemcategoryitem, movementtypemovementtypeemployeeitem, movementtypemovementtypepaymentmethoditem, movementtypemovementtypereceivemethoditem |
| Movementtypeemployee | CR-กลุ่มประเภทรายการพนักงาน(MovementTypeEmployee) / กลุ่มประเภทรายการพนักงาน(MovementTypeEmployee) (roles 24) |  | MovementtypeemployeeFacade | movementtypeemployeemovementtypeemployee | 4 | 16 | movementtypeemployeemovementtypeemployeeemployeeitem |
| Movementtypegroup | MovementTypeGroup (roles 1) |  | MovementtypegroupFacade | movementtypegroupmovementtypegroup | 3 | 11 |  |
| Movementtyperule | C-MovementTypeRule / หลักเกณฑ์ประเภทรายการ (roles 21) |  | MovementtyperuleFacade | movementtyperulemovementtyperule | 206 | 31 | movementtyperulemovementtyperulemovementtyperuleitem, movementtyperulemovementtyperuledocumentcategoryitem |
| Mps | - |  | MpsFacade | mpsmps | ไม่มีตาราง | 20 | mpsmpsmemberitem |
| Mrpview | MRPView (roles 1) |  | MrpviewFacade | mrpviewmrpview | 1 | 17 | mrpviewmrpviewprocurementitem |
| Occupation | อาชีพ (roles 4) |  | OccupationFacade | occupationoccupation | 18 | 12 |  |
| Outlet | CR-จุดขาย (Outlet) / จุดขาย (roles 32) |  | OutletFacade | outletoutlet | 9 | 103 | outletoutletsalegroupitem, outletoutletdivisionitem, outletoutletreceivemethoditem, outletoutletpaymentmethoditem |
| Patternworkday | CR- รูปแบบวันทำงาน (Patternworkday) / รูปแบบวันทำงาน (roles 6) |  | PatternworkdayFacade | patternworkdaypatternworkday | 1 | 23 | patternworkdaypatternworkdayshiftitem |
| Paymentcalendar | - |  | PaymentcalendarFacade | paymentcalendarpaymentcalendar | ไม่มีตาราง | 14 | paymentcalendarpaymentcalendarpaymentdateitem |
| Paymentcard | Paymentcard / บัตรชำระเงิน (roles 4) |  | PaymentcardFacade | paymentcardpaymentcard | 7 | 11 |  |
| Paymentmethod | FI-วิธีการจ่ายเงิน (Paymentmethod) / วิธีรับชำระเงิน (roles 36) |  | PaymentmethodFacade | paymentmethodpaymentmethod | 27 | 19 |  |
| Payrollarea | PayrollArea / ข้อมูลบริษัทเพื่อทำเงินเดือน (roles 3) |  | PayrollareaFacade | payrollareapayrollarea | 1 | 21 |  |
| Payrollperiod | Payrollperiod / ข้อมูลรอบการจ่ายเงินเดือน (roles 3) |  | PayrollperiodFacade | payrollperiodpayrollperiod | 1 | 22 | payrollperiodpayrollperiodemployeetypeitem, payrollperiodpayrollperiodperioditem |
| Pdpaagreement | PDPA Agreement (roles 1) |  | PdpaagreementFacade | pdpaagreementpdpaagreement | 3 | 21 | pdpaagreementpdpaagreementattachitem |
| Penalty | penalty / ข้อมูลประเภทการลงโทษพนักงาน (roles 3) |  | PenaltyFacade | penaltypenalty | 1 | 11 |  |
| Periodendconfig | - |  | PeriodendconfigFacade | periodendconfigperiodendconfig | 1 | 30 | periodendconfigperiodendconfigdoctypeitem |
| Posdiscounttype | Posdiscounttype (roles 1) |  | PosdiscounttypeFacade | posdiscounttypeposdiscounttype | 1 | 35 | posdiscounttypeposdiscounttypeposdiscounttypeitem, posdiscounttypeposdiscounttypemembertypeitem |
| Position | HR-Position / ตำแหน่งงาน (roles 30) |  | PositionFacade | positionposition | 24 | 54 | positionpositionwelfareitem, positionpositioncompetencyitem, positionpositionkpilevelitem, positionpositionkpitopicitem, positionpositionrolepositionitem |
| Posterminal | POS Terminal / จุดขาย (roles 4) |  | PosterminalFacade | posterminalposterminal | 5 | 16 |  |
| Postion | postion (roles 1) |  | PostionFacade | postionpostion | ไม่มีตาราง | 50 | postionpostionwelfareitem, postionpostioncompetencyitem, postionpostionkpilevelitem, postionpostionkpitopicitem, postionpostionrolepositionitem |
| Preventivegroup | preventivegroup (roles 2) |  | PreventivegroupFacade | preventivegrouppreventivegroup | 0 | 6 |  |
| Preventivelist | preventivelist (roles 2) |  | PreventivelistFacade | preventivelistpreventivelist | 0 | 11 | preventivelistpreventivelistprocedureitem |
| Pricingprocedure | CR-PricingProcedure / กำหนดวิธีหาราคาและเงื่อนไข (roles 27) |  | PricingprocedureFacade | pricingprocedurepricingprocedure | 9 | 17 | pricingprocedurepricingprocedurecalculationtypeitem |
| Problemgroup | problemgroup (roles 2) |  | ProblemgroupFacade | problemgroupproblemgroup | 0 | 6 |  |
| Problemlist | problemlist (roles 2) |  | ProblemlistFacade | problemlistproblemlist | 0 | 13 |  |
| Productcategory | ProductCategory (roles 1) |  | ProductcategoryFacade | productcategoryproductcategory | 1 | 11 |  |
| Profitcenter | CO-ProfitCenter / ศูนย์กำไร (roles 25) |  | ProfitcenterFacade | profitcenterprofitcenter | 8 | 11 |  |
| Profitcenterhierarchy | CO-ProfitCenterHierarchy / โครงสร้างศูนย์กำไร (roles 23) |  | ProfitcenterhierarchyFacade | profitcenterhierarchyprofitcenterhierarchy | 8 | 112 | profitcenterhierarchyprofitcenterhierarchymaterialgroupitem, profitcenterhierarchyprofitcenterhierarchybranchitem, profitcenterhierarchyprofitcenterhierarchyoutletitem, profitcenterhierarchyprofitcenterhierarchychannelitem, profitcenterhierarchyprofitcenterhierarchysaleorganizationitem, profitcenterhierarchyprofitcenterhierarchysaleorghierarchyitem, profitcenterhierarchyprofitcenterhierarchybusinessplaceitem, profitcenterhierarchyprofitcenterhierarchydivisionitem, profitcenterhierarchyprofitcenterhierarchyprofitcenteritem |
| Profitcenterkey | CO-ProfitCenterKey / หลักเกณฑ์ที่ใช้ตรวจสอบศูนย์กำไร (roles 23) |  | ProfitcenterkeyFacade | profitcenterkeyprofitcenterkey | 8 | 13 |  |
| Profitcenterview | CO-ProfitCenterView / ประเภทศูนย์กำไร (roles 23) |  | ProfitcenterviewFacade | profitcenterviewprofitcenterview | 4 | 14 |  |
| Project | โปรเจค (roles 2) |  | ProjectFacade | projectproject | 4 | 36 | projectprojectemployeeitem |
| Projecttask | งาน (roles 2) |  | ProjecttaskFacade | projecttaskprojecttask | 3 | 92 | projecttaskprojecttaskplanupdateitem, projecttaskprojecttaskactualupdateitem, projecttaskprojecttaskattachmentitem |
| Projecttype | ประเภทโปรเจค (roles 2) |  | ProjecttypeFacade | projecttypeprojecttype | 10 | 11 |  |
| Promotion | promotion / โปรโมชั่นส่งเสริมการขาย (roles 27) |  | PromotionFacade | promotionpromotion | 13 | 181 | promotionpromotionmaterialconditionitem, promotionpromotionoutletconditionitem, promotionpromotiontotaldiscountamountbyquantityitem, promotionpromotiontotaldiscountamountbyvalueitem, promotionpromotiontotalunitdiscountbyquantityitem, promotionpromotiontotaldiscountratebyquantityitem, promotionpromotiontotaldiscountratebyvalueitem, promotionpromotionpricebyquantityitem, promotionpromotionpricebyvalueitem, promotionpromotionitemdiscountratebyquantityitem, promotionpromotionitemdiscountratebyvalueitem, promotionpromotionitemdiscountamountbyquantityitem, promotionpromotionitemdiscountamountbyvalueitem, promotionpromotionfreegiftbyquantityitem, promotionpromotionfreegiftbyamountitem, promotionpromotionconditionitem, promotionpromotionplanningitem |
| Promotioncreditcard | PromotionCreditcard (roles 2) |  | PromotioncreditcardFacade | promotioncreditcardpromotioncreditcard | 1 | 25 | promotioncreditcardpromotioncreditcarddetailitem |
| Promotiontype | รูปแบบโปรโมชั่น (roles 4) |  | PromotiontypeFacade | promotiontypepromotiontype | 42 | 28 |  |
| Property | CR- คุณสมบัติ (Property) / รายการคุณสมบัติ (roles 24) |  | PropertyFacade | propertyproperty | 102 | 23 | propertypropertypropertyitem |
| Propertyconsignment | - |  | PropertyconsignmentFacade | propertyconsignmentpropertyconsignment | 0 | 29 | propertyconsignmentpropertyconsignmentattachitem |
| Propertygroup | กลุ่มรายการคุณสมบัติ (roles 2) |  | PropertygroupFacade | propertygrouppropertygroup | 16 | 11 |  |
| Prospect | Prospect / ลูกค้าเป้าหมาย (roles 4) |  | ProspectFacade | prospectprospect | 53 | 118 | prospectprospectsocialitem |
| Prospectcustomerinter | prospectcustomerinter / ข้อมูลลูกค้า Prospect (roles 2) |  | ProspectcustomerinterFacade | prospectcustomerinterprospectcustomerinter | 0 | 34 |  |
| Prospectinfo | ProspectInfo / ข้อมูลลูกค้าเป้าหมาย (roles 3) |  | ProspectinfoFacade | prospectinfoprospectinfo | 1 | 57 | prospectinfoprospectinfomaterialitem |
| Prospectvendor | PC-ข้อมูลผู้ขายภายหน้า (Prospectvendor) / Prospectvendor (roles 3) |  | ProspectvendorFacade | prospectvendorprospectvendor | 0 | 19 | prospectvendorprospectvendormaterialitem, prospectvendorprospectvendorattachitem |
| Province | จังหวัด (roles 4) |  | ProvinceFacade | provinceprovince | 81 | 15 |  |
| Provincemap | ProvinceMap (roles 1) |  | ProvincemapFacade | provincemapprovincemap | 1 | 17 | provincemapprovincemaplocationitem |
| Purchasegroup | PC-ข้อมูลกลุ่มการซื้อ (PurchaseGroup) / กลุ่มจัดซื้อ (roles 30) |  | PurchasegroupFacade | purchasegrouppurchasegroup | 6 | 26 | purchasegrouppurchasegroupmaterialgroupitem, purchasegrouppurchasegrouppurchasepersonitem, purchasegrouppurchasegroupbranchitem |
| Purchaseperson | PC-ข้อมูลพนักงานผู้จัดซื้อ (Purchaseperson) / พนักงานจัดซื้อ (roles 32) |  | PurchasepersonFacade | purchasepersonpurchaseperson | 5 | 16 | purchasepersonpurchasepersonemployeeitem |
| Rebate | Rebate / SD-Rebate (roles 2) |  | RebateFacade | rebaterebate | 1 | 29 |  |
| Receivemethod | FI-Receivemethod / วิธีรับเงิน (roles 35) |  | ReceivemethodFacade | receivemethodreceivemethod | 34 | 52 | receivemethodreceivemethodcreditcardtypeitem |
| Recipe | Recipe / ข้อมูลสูตรอาหาร (roles 4) |  | RecipeFacade | reciperecipe | 1 | 44 | reciperecipeingredientitem |
| Registeragreement | RegisterAgreement (roles 2) |  | RegisteragreementFacade | registeragreementregisteragreement | 3 | 24 | registeragreementregisteragreementattachitem |
| Registercustomer | RegisterCustomer (roles 1) |  | RegistercustomerFacade | registercustomerregistercustomer | 1 | 65 | registercustomerregistercustomerbankitem |
| Repairtype | - |  | RepairtypeFacade | repairtyperepairtype | 0 | 6 |  |
| Repairwork | RepairWork (roles 1) |  | RepairworkFacade | repairworkrepairwork | 1 | 40 | repairworkrepairworksparepartitem, repairworkrepairworkplanminutesitem |
| Reportfilterconfig | ReportConfigFilter / รายงานการกำหนดค่าตัวกรอง (roles 5) |  | ReportfilterconfigFacade | reportfilterconfigreportfilterconfig | 5 | 26 | reportfilterconfigreportfilterconfigemployeeitem, reportfilterconfigreportfilterconfigparameteritem, reportfilterconfigreportfilterconfigdateitem |
| Reservetype | - |  | ReservetypeFacade | reservetypereservetype | 0 | 7 |  |
| Reward | reward / ข้อมูลประเภทการให้รางวัลพนักงาน (roles 3) |  | RewardFacade | rewardreward | 1 | 10 |  |
| Room | room (roles 1) |  | RoomFacade | roomroom | 0 | 51 | roomroomcontractitem, roomroomavailabilityitem, roomroomroomstatusitem |
| Roomstatus | - |  | RoomstatusFacade | roomstatusroomstatus | 0 | 6 |  |
| Roomstatusvalue | roomstatusvalue (roles 1) |  | RoomstatusvalueFacade | roomstatusvalueroomstatusvalue | 0 | 10 |  |
| Roomtype | roomtype (roles 1) |  | RoomtypeFacade | roomtyperoomtype | 0 | 79 | roomtyperoomtypereceivelistreservation, roomtyperoomtypereceivelistcontractitem, roomtyperoomtypereceivelistrentitem, roomtyperoomtypereceivelistserviceitem, roomtyperoomtypereceivelistutilityitem, roomtyperoomtypereceivelistotheritem |
| Salebom | Salebom (roles 1) |  | SalebomFacade | salebomsalebom | 1 | 22 | salebomsalebomsalebommaterialitem |
| Salegroup | salegroup / กลุ่มพนักงานขาย (roles 30) |  | SalegroupFacade | salegroupsalegroup | 8 | 11 |  |
| Saleorganization | saleorganization / ข้อมูลกลุ่มจุดขาย (roles 28) |  | SaleorganizationFacade | saleorganizationsaleorganization | 4 | 11 |  |
| Saleorghierarchy | Saleorghierarchy - โครงสร้างการขาย / โครงสร้างหน่วยงานขาย (roles 28) |  | SaleorghierarchyFacade | saleorghierarchysaleorghierarchy | 4 | 15 |  |
| Saleperson | saleperson / พนักงานขาย (roles 30) |  | SalepersonFacade | salepersonsaleperson | 13 | 23 | salepersonsalepersonsalegroupitem |
| Salepricelist | SalePriceList (roles 1) |  | SalepricelistFacade | salepricelistsalepricelist | 1 | 32 | salepricelistsalepricelistpricelistitem |
| Salepromotion | SalePromotion (roles 1) |  | SalepromotionFacade | salepromotionsalepromotion | 1 | 124 | salepromotionsalepromotionconditionitem, salepromotionsalepromotiontotaldiscountamountbyquantityitem, salepromotionsalepromotiontotaldiscountamountbyvalueitem, salepromotionsalepromotiontotalunitdiscountbyquantityitem, salepromotionsalepromotiontotaldiscountratebyquantityitem, salepromotionsalepromotionpricebyquantityitem, salepromotionsalepromotionpricebyvalueitem, salepromotionsalepromotionitemdiscountratebyquantityitem, salepromotionsalepromotionitemdiscountratebyvalueitem, salepromotionsalepromotionitemdiscountamountbyquantityitem, salepromotionsalepromotionitemdiscountamountbyvalueitem, salepromotionsalepromotionfreegiftitem, salepromotionsalepromotionmaterialconditionitem, salepromotionsalepromotionmaterialfreegiftitem |
| Satisfaction | แบบสำรวจความพึงพอใจ (roles 1) |  | SatisfactionFacade | satisfactionsatisfaction | 6 | 45 |  |
| Section | section / ข้อมูลแผนกหรือส่วน (roles 3) |  | SectionFacade | sectionsection | 0 | 6 |  |
| Serialmaster | - | SMT | SerialmasterFacade | serialmasterserialmaster | ไม่มีตาราง | 53 | serialmasterserialmasterpartneritem |
| Serialnumber | serialnumber / หมายเลขประจำสินค้า (roles 29) | SN | SerialnumberFacade | serialnumberserialnumber | 1 | 96 | serialnumberserialnumberpartneritem, serialnumberserialnumbertrackingitem, serialnumberserialnumberserialcostitem |
| Serialprofile | serialprofile / ประเภทหมายเลขประจำสินค้า (roles 4) | SPF | SerialprofileFacade | serialprofileserialprofile | 4 | 28 |  |
| Servicebomdetail | ServicebomDetail (roles 1) |  | ServicebomdetailFacade | servicebomdetailservicebomdetail | 1 | 33 | servicebomdetailservicebomdetailsparepartitem |
| Servicefee | servicefee / ประเภทค่าบริการที่เรียกเก็บ (roles 2) |  | ServicefeeFacade | servicefeeservicefee | 0 | 7 |  |
| Settlementconfig | Settlement Config (roles 2) |  | SettlementconfigFacade | settlementconfigsettlementconfig | 2 | 45 | settlementconfigsettlementconfigcustomergroupitem, settlementconfigsettlementconfigcustomeritem |
| Shifttime | กะการทำงาน / รอบการทำงาน (roles 3) |  | ShifttimeFacade | shifttimeshifttime | 0 | 24 |  |
| Shippingmethod | ShippingMethod (roles 1) |  | ShippingmethodFacade | shippingmethodshippingmethod | ไม่มีตาราง | 66 | shippingmethodshippingmethodshippingratesitem, shippingmethodshippingmethodfeeitem, shippingmethodshippingmethodaccountitem |
| Slaterms | SLATerms (roles 1) |  | SlatermsFacade | slatermsslaterms | 1 | 34 | slatermsslatermsslatopicitem |
| Slatopic | SLATopic (roles 1) |  | SlatopicFacade | slatopicslatopic | 1 | 16 | slatopicslatopicvalueitem |
| Slavalue | SLAValue (roles 1) |  | SlavalueFacade | slavalueslavalue | 1 | 11 |  |
| Socialsecurity | socialsecurity / ข้อมูลประกันสังคม (roles 3) |  | SocialsecurityFacade | socialsecuritysocialsecurity | 1 | 21 |  |
| Sopcenter | SOPCenter (roles 1) |  | SopcenterFacade | sopcentersopcenter | 1 | 11 |  |
| Sopcenterhierarchy | SOPCenterHierarchy (roles 1) |  | SopcenterhierarchyFacade | sopcenterhierarchysopcenterhierarchy | 1 | 65 | sopcenterhierarchysopcenterhierarchyhierarchyitem |
| Sopcenterkey | SOPCenterKey (roles 1) |  | SopcenterkeyFacade | sopcenterkeysopcenterkey | 1 | 13 |  |
| Sopcenterview | SOPCenterView (roles 1) |  | SopcenterviewFacade | sopcenterviewsopcenterview | 1 | 14 |  |
| Sopplan | SOPplan (roles 1) |  | SopplanFacade | sopplansopplan | 1 | 61 | sopplansopplanplantitem |
| Sourcelist | PC- ข้อมูลรายการผู้ขาย(Sourcelist) / แหล่งจัดซื้อ (roles 27) |  | SourcelistFacade | sourcelistsourcelist | 3 | 32 | sourcelistsourcelistmaterialitem |
| Sparepartgroup | SparepartGroup (roles 1) |  | SparepartgroupFacade | sparepartgroupsparepartgroup | 1 | 11 |  |
| Specialcondition | SpecialCondition / เงื่อนไขราคาและส่วนลด (roles 24) |  | SpecialconditionFacade | specialconditionspecialcondition | 6 | 44 | specialconditionspecialconditionmembertypeitem, specialconditionspecialconditionmemberitem, specialconditionspecialconditionpaymentcarditem, specialconditionspecialconditionrebateitem |
| Specialledger | AC-SpecialLedger / ชื่อรายการแยกประเภทพิเศษ (roles 26) |  | SpecialledgerFacade | specialledgerspecialledger | 3 | 11 |  |
| Specialledgergroup | AC-SpecialLedgerGroup / specialledgergroup (roles 2) |  | SpecialledgergroupFacade | specialledgergroupspecialledgergroup | ไม่มีตาราง | 12 | specialledgergroupspecialledgergroupspecialledgerkeyitem |
| Specialledgerkey | specialledgerkey (roles 1) |  | SpecialledgerkeyFacade | specialledgerkeyspecialledgerkey | ไม่มีตาราง | 10 |  |
| Sprint | Sprint (roles 2) |  | SprintFacade | sprintsprint | 4 | 13 |  |
| Standardcost | MM-ราคามาตรฐาน (Standardcost) / ต้นทุนสินค้ามาตรฐาน (roles 31) |  | StandardcostFacade | standardcoststandardcost | 55 | 20 |  |
| Stepcontact | stepcontact / รายละเอียดการดำเนินงาน (roles 3) |  | StepcontactFacade | stepcontactstepcontact | 0 | 11 |  |
| Stepprocess | stepprocess / กลุ่มการดำเนินงาน (roles 2) |  | StepprocessFacade | stepprocessstepprocess | 0 | 8 |  |
| Stockstatus | AC-SpecialLedgerCostCenter / stockstatus (roles 4) |  | StockstatusFacade | stockstatusstockstatus | 4 | 8 |  |
| Stocktype | MM- วิธีการจัดการสต๊อก (Stocktype) / StockType (roles 4) |  | StocktypeFacade | stocktypestocktype | 5 | 8 |  |
| Storagelocation | CR- (Storagelocation) / คลังสินค้า (roles 35) |  | StoragelocationFacade | storagelocationstoragelocation | 10 | 23 |  |
| Subdistrict | ตำบล/แขวง (roles 1) |  | SubdistrictFacade | subdistrictsubdistrict | 7442 | 18 |  |
| Subledgergroup | - |  | SubledgergroupFacade | subledgergroupsubledgergroup | ไม่มีตาราง | 11 | subledgergroupsubledgergroupkeyitem |
| Subledgerkey | - |  | SubledgerkeyFacade | subledgerkeysubledgerkey | ไม่มีตาราง | 16 | subledgerkeysubledgerkeysubledgeritem |
| Suncriticalinfo | - |  | SuncriticalinfoFacade | suncriticalinfosuncriticalinfo | 0 | 43 | suncriticalinfosuncriticalinfoattachitem |
| Sunprospectinfo | Sun Prospect Info / sunprospectinfo (roles 2) |  | SunprospectinfoFacade | sunprospectinfosunprospectinfo | 19 | 486 | sunprospectinfosunprospectinfoattachitem |
| Supportinginfo | Supportinginfo (roles 1) |  | SupportinginfoFacade | supportinginfosupportinginfo | 1 | 17 | supportinginfosupportinginfoattachitem |
| Supportinginfotype | SupportinginfoType (roles 1) |  | SupportinginfotypeFacade | supportinginfotypesupportinginfotype | 1 | 11 |  |
| Systemparameter | CR- ค่าตัวแปรระบบ(Systemparameter) / กำหนดค่าระบบ (roles 6) |  | SystemparameterFacade | systemparametersystemparameter | 8 | 15 | systemparametersystemparameterparamitem |
| Tablematerial | Tablematerial (roles 1) |  | TablematerialFacade | tablematerialtablematerial | 0 | 21 |  |
| Taskrequest | taskrequest / หัวข้องาน (roles 2) |  | TaskrequestFacade | taskrequesttaskrequest | 0 | 20 |  |
| Tasksubject | tasksubject / หัวข้องานขอใช้บริการ (roles 2) |  | TasksubjectFacade | tasksubjecttasksubject | 0 | 9 |  |
| Tasktype | ประเภทงาน (roles 2) |  | TasktypeFacade | tasktypetasktype | 16 | 13 |  |
| Taxform | ประเภทหนังสือหักณ.ที่จ่าย (roles 10) |  | TaxformFacade | taxformtaxform | 6 | 17 |  |
| Taxinvoiceinfo | customerinfo / ข้อมูลออกใบกำกับ (roles 4) |  | TaxinvoiceinfoFacade | taxinvoiceinfotaxinvoiceinfo | 2 | 115 | taxinvoiceinfotaxinvoiceinfoproductitem, taxinvoiceinfotaxinvoiceinfoshippingitem |
| Taxtype | FI-Taxtype / ประเภทภาษีหักณ.ที่จ่าย (roles 31) |  | TaxtypeFacade | taxtypetaxtype | 21 | 11 |  |
| Team | Team (roles 1) |  | TeamFacade | teamteam | 3 | 15 | teamteammemberitem |
| Teammember | สมาชิกทีม (roles 2) |  | TeammemberFacade | teammemberteammember | 4 | 16 |  |
| Termofpaymentkey | - |  | TermofpaymentkeyFacade | termofpaymentkeytermofpaymentkey | 0 | 16 |  |
| Testpattern | - |  | TestpatternFacade | testpatterntestpattern | 0 | 20 |  |
| Testtype | ประเภทการทดสอบ (roles 2) |  | TesttypeFacade | testtypetesttype | 4 | 12 |  |
| Timeattendanceconfig | Timeattendanceconfig (roles 3) |  | TimeattendanceconfigFacade | timeattendanceconfigtimeattendanceconfig | 1 | 22 |  |
| Titletype | Titletype / คำนำหน้าชื่อ (roles 3) |  | TitletypeFacade | titletypetitletype | 7 | 10 |  |
| Tolerance | Tolerance (roles 3) |  | ToleranceFacade | tolerancetolerance | 2 | 17 | tolerancetolerancetoleranceitem |
| Toleranceassign | ToleranceAssign (roles 2) |  | ToleranceassignFacade | toleranceassigntoleranceassign | 1 | 20 | toleranceassigntoleranceassignemployeeitem |
| Tolerancegroup | CR-ToleranceGroup(ToleranceGroup) / tolerancegroup (roles 3) |  | TolerancegroupFacade | tolerancegrouptolerancegroup | 2 | 30 |  |
| Traderpartner | ข้อมูลลูกค้าเทรด (roles 1) |  | TraderpartnerFacade | traderpartnertraderpartner | 0 | 66 | traderpartnertraderpartnergoldavairableitem, traderpartnertraderpartnergoldmarginitem, traderpartnertraderpartnergoldpaiditem |
| Trainingplace | trainingplace / ข้อมูลสถานที่ฝึกอบรม (roles 3) |  | TrainingplaceFacade | trainingplacetrainingplace | 1 | 13 |  |
| Txtypecounter | Txtypecounter (roles 1) |  | TxtypecounterFacade | txtypecountertxtypecounter | 1 | 14 |  |
| Unitconvert | CR-แปลงหน่วยนับสินค้า(Unitconvert) / การแปลงหน่วยนับสินค้า (roles 29) |  | UnitconvertFacade | unitconvertunitconvert | 8 | 21 | unitconvertunitconvertunitofmeasureitem |
| Unitofmeasure | CR- หน่วยนับ(Unitofmeasure) / หน่วยนับสินค้า (roles 34) |  | UnitofmeasureFacade | unitofmeasureunitofmeasure | 83 | 12 |  |
| Unitofmeasuregroup | - |  | UnitofmeasuregroupFacade | unitofmeasuregroupunitofmeasuregroup | 0 | 11 | unitofmeasuregroupunitofmeasuregroupunitofmeasureitem |
| Valuationarea | - |  | ValuationareaFacade | valuationareavaluationarea | ไม่มีตาราง | 8 |  |
| Valuationareaformat | - |  | ValuationareaformatFacade | valuationareaformatvaluationareaformat | ไม่มีตาราง | 13 | valuationareaformatvaluationareaformatvaluationareaitem |
| Valuationclass | - |  | ValuationclassFacade | valuationclassvaluationclass | ไม่มีตาราง | 12 | valuationclassvaluationclassmaterialitem |
| Vendorgroup | PC- ข้อมูลกลุ่มผู้ขาย(Vendorgroup) / กลุ่มผู้ขาย (roles 36) |  | VendorgroupFacade | vendorgroupvendorgroup | 20 | 14 |  |
| Vendortype | PC-ประเภทผู้ขาย / ประเภทผู้ขาย (roles 33) |  | VendortypeFacade | vendortypevendortype | 14 | 11 |  |
| Vouchertype | Vouchertype (roles 1) |  | VouchertypeFacade | vouchertypevouchertype | 1 | 23 | vouchertypevouchertypematerialsubgroupitem |
| Wage | Wage (roles 1) |  | WageFacade | wagewage | 1 | 12 |  |
| Warehouse | Warehouse (roles 2) |  | WarehouseFacade | warehousewarehouse | ไม่มีตาราง | 16 |  |
| Warranty | - |  | WarrantyFacade | warrantywarranty | ไม่มีตาราง | 31 | warrantywarrantypartserviceitem |
| Warrantytype | WarrantyType (roles 1) |  | WarrantytypeFacade | warrantytypewarrantytype | 1 | 11 |  |
| Welfare | welfare / ข้อมูลประเภทสวัสดิการ (roles 3) |  | WelfareFacade | welfarewelfare | 1 | 12 |  |
| Witholdingtax | FI-Witholdingtax / รายการเงินได้ที่ถูกหักณ.ที่จ่าย (roles 31) |  | WitholdingtaxFacade | witholdingtaxwitholdingtax | 32 | 17 |  |
| Witholdingtaxformat | FI-Witholdingtaxformat / อัตราภาษีหักณ.ที่จ่าย (roles 32) |  | WitholdingtaxformatFacade | witholdingtaxformatwitholdingtaxformat | 33 | 27 | witholdingtaxformatwitholdingtaxformattaxformatitem |
| Worker | worker / ข้อมูลเจ้าหน้าที่ (roles 3) |  | WorkerFacade | workerworker | 0 | 6 |  |
| Workinprocesslist | สูตรการแปรรูป (roles 3) |  | WorkinprocesslistFacade | workinprocesslistworkinprocesslist | 3 | 33 | workinprocesslistworkinprocesslistmateriallistitem |
| Worktype | WorkType (roles 1) |  | WorktypeFacade | worktypeworktype | 1 | 11 |  |
| Zonetable | Zonetable (roles 1) |  | ZonetableFacade | zonetablezonetable | 1 | 11 |  |

## model_type = backend

| เอกสาร | menu (ชื่อไทย) | variants | controller | main table | rows* | #attr | child tables |
|---|---|---|---|---|---|---|---|
| Arapsummary | - |  | ArapsummaryFacade | arapsummaryarapsummary | ไม่มีตาราง | 17 |  |
| Assetdepreciation | - |  | AssetdepreciationFacade | assetdepreciationassetdepreciation | ไม่มีตาราง | 13 |  |
| Inforecord | - |  | InforecordFacade | inforecordinforecord | ไม่มีตาราง | 12 |  |
| Macost | - |  | MacostFacade | macostmacost | ไม่มีตาราง | 15 |  |
| Macostcompany | - |  | MacostcompanyFacade | macostcompanymacostcompany | ไม่มีตาราง | 14 |  |
| Macosttransit | - |  | MacosttransitFacade | macosttransitmacosttransit | ไม่มีตาราง | 15 |  |
| Postapspecialsubledger | - |  | PostapspecialsubledgerFacade | postapspecialsubledgerpostapspecialsubledger | ไม่มีตาราง | 15 |  |
| Postapsubledger | - |  | PostapsubledgerFacade | postapsubledgerpostapsubledger | ไม่มีตาราง | 18 |  |
| Postarspecialsubledger | - |  | PostarspecialsubledgerFacade | postarspecialsubledgerpostarspecialsubledger | ไม่มีตาราง | 16 |  |
| Postarsubledger | - |  | PostarsubledgerFacade | postarsubledgerpostarsubledger | ไม่มีตาราง | 18 |  |
| Postbudget | - |  | PostbudgetFacade | postbudgetpostbudget | ไม่มีตาราง | 16 |  |
| Postcredit | - |  | PostcreditFacade | postcreditpostcredit | ไม่มีตาราง | 10 |  |
| Postglc | - |  | PostglcFacade | postglcpostglc | ไม่มีตาราง | 34 |  |
| Postglcenter | - |  | PostglcenterFacade | postglcenterpostglcenter | ไม่มีตาราง | 15 |  |
| Postglinternalorder | - |  | PostglinternalorderFacade | postglinternalorderpostglinternalorder | ไม่มีตาราง | 16 |  |
| Postglprofitcenter | - |  | PostglprofitcenterFacade | postglprofitcenterpostglprofitcenter | ไม่มีตาราง | 15 |  |
| Postgltx | - |  | PostgltxFacade | postgltxpostgltx | ไม่มีตาราง | 14 |  |
| Postgltxcostcenter | - |  | PostgltxcostcenterFacade | postgltxcostcenterpostgltxcostcenter | ไม่มีตาราง | 35 |  |
| Postgltxprofitcenter | - |  | PostgltxprofitcenterFacade | postgltxprofitcenterpostgltxprofitcenter | ไม่มีตาราง | 35 |  |
| Postgoldavastock | - |  | PostgoldavastockFacade | postgoldavastockpostgoldavastock | ไม่มีตาราง | 15 |  |
| Postgolddepstock | - |  | PostgolddepstockFacade | postgolddepstockpostgolddepstock | ไม่มีตาราง | 15 |  |
| Postgoldpaidstock | - |  | PostgoldpaidstockFacade | postgoldpaidstockpostgoldpaidstock | ไม่มีตาราง | 15 |  |
| Postgoldsaving | - |  | PostgoldsavingFacade | postgoldsavingpostgoldsaving | ไม่มีตาราง | 15 |  |
| Postgoldsavingcompany | - |  | PostgoldsavingcompanyFacade | postgoldsavingcompanypostgoldsavingcompany | ไม่มีตาราง | 13 |  |
| Postissuecosting | - |  | PostissuecostingFacade | postissuecostingpostissuecosting | ไม่มีตาราง | 19 |  |
| Postmemberpoint | - |  | PostmemberpointFacade | postmemberpointpostmemberpoint | ไม่มีตาราง | 11 |  |
| Postoutstanding | - |  | PostoutstandingFacade | postoutstandingpostoutstanding | ไม่มีตาราง | 12 |  |
| Postrebate | - |  | PostrebateFacade | postrebatepostrebate | ไม่มีตาราง | 11 |  |
| Postreceivecosting | - |  | PostreceivecostingFacade | postreceivecostingpostreceivecosting | ไม่มีตาราง | 19 |  |
| Postreserve | - |  | PostreserveFacade | postreservepostreserve | ไม่มีตาราง | 13 |  |
| Postsdepreciation | - |  | PostsdepreciationFacade | postsdepreciationpostsdepreciation | ไม่มีตาราง | 13 |  |
| Postspecialledger | - |  | PostspecialledgerFacade | postspecialledgerpostspecialledger | ไม่มีตาราง | 18 |  |
| Postspecialledgercostcenter | - |  | PostspecialledgercostcenterFacade | postspecialledgercostcenterpostspecialledgercostcenter | ไม่มีตาราง | 34 |  |
| Postspecialledgerprofitcenter | - |  | PostspecialledgerprofitcenterFacade | postspecialledgerprofitcenterpostspecialledgerprofitcenter | ไม่มีตาราง | 34 |  |
| Poststock | - |  | PoststockFacade | poststockpoststock | ไม่มีตาราง | 18 |  |
| Poststockcompany | - |  | PoststockcompanyFacade | poststockcompanypoststockcompany | ไม่มีตาราง | 17 |  |
| Poststockreserve | - |  | PoststockreserveFacade | poststockreservepoststockreserve | ไม่มีตาราง | 22 |  |
| Poststocktransit | - |  | PoststocktransitFacade | poststocktransitpoststocktransit | ไม่มีตาราง | 15 |  |
| Stcost | - |  | StcostFacade | stcoststcost | ไม่มีตาราง | 11 |  |
| Stcostcompany | - |  | StcostcompanyFacade | stcostcompanystcostcompany | ไม่มีตาราง | 11 |  |
| Stcosttransit | - |  | StcosttransitFacade | stcosttransitstcosttransit | ไม่มีตาราง | 11 |  |
| WFController | - |  | WFControllerFacade |  | ไม่มีตาราง | 10 |  |

## หน้าจอที่อยู่ในเมนูแต่ไม่มี documenttype ชื่อเดียวกันบน 233

apupdate, arupdate, board, btnctmpdisc, budget, budgetgroup, budgetsource, budgetyear, centerchart, detail_fi_statement, employeedevelopment, financecharge, fistatementadjust, formupdateinter, fund, importcustomer, importrv, kpigroup, lecture, openitem, paymetmethod, pccontrol, serialmasterm, shift3, specialsubledger, studentcostfmt, studentinfo, subledger
