# เมนู Master/Transaction (role 285 Super_SUPER_MENU)

ที่มา: ตาราง `usermenu` (red2) แปลงเป็นต้นไม้ตาม `groupid` ด้วย `scripts/menu_tree.pl`. role 285 คือเมนูรวม Master+Transaction ที่ครบที่สุดใน red2; ลูกค้าแต่ละรายมี role ของตัวเองที่เลือกบางส่วนไปใช้ (ดู screens-and-menu-pages.md สำหรับหน้าจอทุกตัวจากทุก role)

รูปแบบ: **กลุ่ม** wt=<worktype> และรายการลูกพร้อม path (ตัดยาว 110 ตัวอักษร)

- **BusinessPartnerType** wt=master  ``
  - CR-ประเภทคู่ค้า(BusinessPartnerType)  `/jsp/businesspartnertype/businesspartnertype/businesspartnertype/businesspartnertype-controller.jsp?requestNam`
- **BusinessPartner** wt=master  ``
  - CR-คู่ค้า (BusinessPartner)  `/jsp/businesspartner/businesspartner/businesspartner/businesspartner-controller.jsp?requestName=businesspartne`
- **Department** wt=master  ``
  - CR- แผนก/ฝ่าย (Department)  `/jsp/department/department/department/department-controller.jsp?requestName=department&callPage=main&action=ma`
- **Employee** wt=master  ``
  - CR- พนักงาน (Employee)  `/jsp/employee/employee/employee/employee-controller.jsp?requestName=employee&callPage=main&action=main&callFro`
- **Patternworkday** wt=master  ``
  - CR- รูปแบบวันทำงาน (Patternworkday)  `/jsp/patternworkday/patternworkday/patternworkday/patternworkday-controller.jsp?requestName=patternworkday&cal`
- **Holidaygroup** wt=master  ``
  - CR-กลุ่มวันหยุด(Holidaygroup)  `/jsp/holidaygroup/holidaygroup/holidaygroup/holidaygroup-controller.jsp?requestName=holidaygroup&callPage=main`
- **Holidayyear** wt=master  ``
  - CR-ปฏิทินวันหยุด (Holidayyear)  `/jsp/holidayyear/holidayyear/holidayyear/holidayyear-controller.jsp?requestName=holidayyear&callPage=main&acti`
- **Planworkschedule** wt=master  ``
  - CR-ตารางการทำงาน (Planworkschedule)  `/jsp/patternworkday/patternworkday/patternworkday/patternworkday-controller.jsp?requestName=patternworkday&cal`
- **Branch** wt=master  ``
  - CR-สาขา (Branch)  `/jsp/branch/branch/branch/branch-controller.jsp?requestName=branch&callPage=main&action=main&callFromType=main`
- **Outlet** wt=master  ``
  - CR-จุดขาย (Outlet)  `/jsp/outlet/outlet/outlet/outlet-controller.jsp?requestName=outlet&callPage=main&action=main&callFromType=main`
- **Storagelocation** wt=master  ``
  - CR- (Storagelocation)  `/jsp/storagelocation/storagelocation/storagelocation/storagelocation-controller.jsp?requestName=storagelocatio`
- **MovementType** wt=master  ``
  - CR- ประเภทการเคลื่อนไหวสินค้า (MovementType)  `/jsp/movementtype/movementtype/movementtype/movementtype-controller.jsp?requestName=movementtype&callPage=main`
- **Materialtype** wt=master  ``
  - CR- ประเภทสินค้า (Materialtype)  `/jsp/materialtype/materialtype/materialtype/materialtype-controller.jsp?requestName=materialtype&callPage=main`
- **Materialgroup** wt=master  ``
  - CR- กลุ่มสินค้า(Materialgroup)  `/jsp/materialgroup/materialgroup/materialgroup/materialgroup-controller.jsp?requestName=materialgroup&callPage`
- **Material** wt=master  ``
  - CR- สินค้า(Material)  `/jsp/material/material/material/material-controller.jsp?requestName=material&callPage=main&action=main&callFro`
- **Unitofmeasure** wt=master  ``
  - CR- หน่วยนับ(Unitofmeasure)  `/jsp/unitofmeasure/unitofmeasure/unitofmeasure/unitofmeasure-controller.jsp?requestName=unitofmeasure&callPage`
- **Unitconvert** wt=master  ``
  - CR-แปลงหน่วยนับสินค้า(Unitconvert)  `/jsp/unitconvert/unitconvert/unitconvert/unitconvert-controller.jsp?requestName=unitconvert&callPage=main&acti`
- **Property** wt=master  ``
  - CR- คุณสมบัติ (Property)  `/jsp/property/property/property/property-controller.jsp?requestName=property&callPage=main&action=main&callFro`
- **CharacteristicClass** wt=master  ``
  - CR- ประเภทคุณลักษณะ (CharacteristicClass)  `/jsp/characteristicclass/characteristicclass/characteristicclass/characteristicclass-controller.jsp?requestNam`
- **Characteristic** wt=master  ``
  - CR-คุณลักษณะ (Characteristic)  `/jsp/characteristic/characteristic/characteristic/characteristic-controller.jsp?requestName=characteristic&cal`
- **Currency** wt=master  ``
  - CR- สกุลเงิน (Currency)  `/jsp/currency/currency/currency/currency-controller.jsp?requestName=currency&callPage=main&action=main&callFro`
- **Tolerance** wt=master  ``
  - CR-ToleranceGroup(ToleranceGroup)  `/jsp/tolerancegroup/tolerancegroup/tolerancegroup/tolerancegroup-controller.jsp?requestName=tolerancegroup&cal`
- **Systemparameter** wt=master  ``
  - CR- ค่าตัวแปรระบบ(Systemparameter)  `/jsp/systemparameter/systemparameter/systemparameter/systemparameter-controller.jsp?requestName=systemparamete`
- **FiscalYear** wt=master  ``
  - CR- ปีบัญชี(FiscalYear)  `/jsp/fiscalyears/fiscalyears/fiscalyears/fiscalyears-controller.jsp?requestName=fiscalyears&callPage=main&acti`
- **Lockdata** wt=master  ``
  - CR- ล็อกห้ามแก้ไข(Lockdata)  `/jsp/lockdata/lockdata/lockdata/lockdata-controller.jsp?requestName=lockdata&callPage=main&action=main&callFro`
- **Attachfiletype** wt=master  ``
  - CR-ประเภทไฟล์ (attachfiletype)  `/jsp/attachfiletype/attachfiletype/attachfiletype/attachfiletype-controller.jsp?requestName=attachfiletype&cal`
- **MarketList** wt=master  ``
  - PC-ข้อมูลสินค้าซื้อประจำวัน (MarketList)  `/jsp/marketlist/marketlist/marketlist/marketlist-controller.jsp?requestName=marketlist&callPage=main&action=ma`
- **MarketPrice** wt=master  ``
  - PC-ข้อมูลราคาตลาด(MarketPrice)  `/jsp/marketprice/marketprice/marketprice/marketprice-controller.jsp?requestName=marketprice&callPage=main&acti`
- **Vendorgroup** wt=master  ``
  - PC- ข้อมูลกลุ่มผู้ขาย(Vendorgroup)  `/jsp/vendorgroup/vendorgroup/vendorgroup/vendorgroup-controller.jsp?requestName=vendorgroup&callPage=main&acti`
- **PurchaseGroup** wt=master  ``
  - PC-ข้อมูลกลุ่มการซื้อ (PurchaseGroup)  `/jsp/purchasegroup/purchasegroup/purchasegroup/purchasegroup-controller.jsp?requestName=purchasegroup&callPage`
- **PurchasePerson** wt=master  ``
  - PC-ข้อมูลพนักงานผู้จัดซื้อ (Purchaseperson)  `/jsp/purchaseperson/purchaseperson/purchaseperson/purchaseperson-controller.jsp?requestName=purchaseperson&cal`
- **Sourcelist** wt=master  ``
  - PC- ข้อมูลรายการผู้ขาย(Sourcelist)  `/jsp/sourcelist/sourcelist/sourcelist/sourcelist-controller.jsp?requestName=sourcelist&callPage=main&action=ma`
- **Prospectvendor** wt=master  ``
  - PC-ข้อมูลผู้ขายภายหน้า (Prospectvendor)  `/jsp/prospectvendor/prospectvendor/prospectvendor/prospectvendor-controller.jsp?requestName=prospectvendor&cal`
- **PR** wt=transaction  ``
  - PC-ใบขอซื้อ (PR)  `/jsp/pr/pr/pr/pr-controller.jsp?requestName=pr&callPage=main&action=main&callFromType=mainmenu&pathinfo=href%3`
- **PRI** wt=transaction  ``
  - PC-ใบขอซื้อแยกตามกลุ่ม (PRI)  `/jsp/pri/pri/pri/pri-controller.jsp?requestName=pri&callPage=main&action=main&callFromType=mainmenu&pathinfo=h`
- **PO** wt=transaction  ``
  - PC- ใบสั่งซื้อ(PO)  `/jsp/po/po/po/po-controller.jsp?requestName=po&callPage=main&action=main&callFromType=mainmenu&pathinfo=href%3`
- **Contract** wt=transaction  ``
  - PC-ใบสัญญา (Contract)  `/jsp/contract/contract/contract/contract-controller.jsp?requestName=contract&callPage=main&action=main&callFro`
- **Inbounddelivery** wt=transaction  ``
  - PC-ใบรับสินค้า (Inbounddelivery)  `/jsp/inbounddelivery/inbounddelivery/inbounddelivery/inbounddelivery-controller.jsp?requestName=inbounddeliver`
- **Stockstatus** wt=master  ``
  - MM-สภาพสินค้า (Stockstatus)  `/jsp/stockstatus/stockstatus/stockstatus/stockstatus-controller.jsp?requestName=stockstatus&callPage=main&acti`
- **Stocktype** wt=master  ``
  - MM- วิธีการจัดการสต๊อก (Stocktype)  `/jsp/stocktype/stocktype/stocktype/stocktype-controller.jsp?requestName=stocktype&callPage=main&action=main&ca`
- **Batchnumber** wt=master  ``
  - MM- Batch Number(Batchnumber)  `/jsp/batchnumber/batchnumber/batchnumber/batchnumber-controller.jsp?requestName=batchnumber&callPage=main&acti`
- **Standardcost** wt=master  ``
  - MM-ราคามาตรฐาน (Standardcost)  `/jsp/standardcost/standardcost/standardcost/standardcost-controller.jsp?requestName=standardcost&callPage=main`
- **Assets** wt=master  ``
  - AS- สินทรัพย์(Assets)  `/jsp/assets/assets/assets/assets-controller.jsp?requestName=assets&callPage=main&action=main&callFromType=main`
- **AssetsClass** wt=master  ``
  - AS- กลุ่มสินทรัพย์ (AssetsClass)  `/jsp/assetsclass/assetsclass/assetsclass/assetsclass-controller.jsp?requestName=assetsclass&callPage=main&acti`
- **MatGroupAsAsset** wt=master  ``
  - AS- กลุ่มวัสดุของกลุ่มสินทรัพย์ (MatGroupAsAsset)  `/jsp/matgroupasasset/matgroupasasset/matgroupasasset/matgroupasasset-controller.jsp?requestName=matgroupasasse`
- **Depreciationkey** wt=master  ``
  - AS- ค่าเสื่อม(Depreciationkey)  `/jsp/depreciationkey/depreciationkey/depreciationkey/depreciationkey-controller.jsp?requestName=depreciationke`
- **GR** wt=transaction  ``
  - MM- ใบรับสินค้าเข้าคลัง (GR )  `/jsp/gr/gr/gr/gr-controller.jsp?requestName=gr&callPage=main&action=main&callFromType=mainmenu&pathinfo=href%3`
- **DepreciationMethod** wt=master  ``
  - AS-วิธีคำนวณค่าเสื่อม (DepreciationMethod)  `/jsp/depreciationmethod/depreciationmethod/depreciationmethod/depreciationmethod-controller.jsp?requestName=de`
- **GI** wt=transaction  ``
  - MM-ใบเบิกสินค้าออกจากคลัง (GI)  `/jsp/gi/gi/gi/gi-controller.jsp?requestName=gi&callPage=main&action=main&callFromType=mainmenu&pathinfo=href%3`
- **Adjuststock** wt=transaction  ``
  - MM-ใบปรับปรุงจำนวนสินค้า (Adjuststock)  `/jsp/adjuststock/adjuststock/adjuststock/adjuststock-controller.jsp?requestName=adjuststock&callPage=main&acti`
- **Pricechange** wt=transaction  ``
  - MM-ใบปรับปรุงมูลค่าสินค้า (Pricechange)  `/jsp/pricechange/pricechange/pricechange/pricechange-controller.jsp?requestName=pricechange&callPage=main&acti`
- **Transferstockrequest** wt=transaction  ``
  - MM-ใบขอโอนย้ายสินค้า (Transferstockrequest)  `/jsp/transferstockrequest/transferstockrequest/transferstockrequest/transferstockrequest-controller.jsp?reques`
- **Transferstockorder** wt=transaction  ``
  - MM-ใบโอนย้ายสินค้า (Transferstock)  `/jsp/transferstock/transferstock/transferstock/transferstock-controller.jsp?requestName=transferstock&callPage`
- **Reservestock** wt=transaction  ``
  - MM- ใบจองรับ/เบิกสินค้า(Reservestock)  `/jsp/reservestock/reservestock/reservestock/reservestock-controller.jsp?requestName=reservestock&callPage=main`
- **PeriodEnd** wt=transaction  ``
  - MM- PeriodEnd(PeriodEnd)  `/jsp/periodend/periodend/periodend/periodend-controller.jsp?requestName=periodend&callPage=main&action=main&ca`
- **Lockperiod** wt=transaction  ``
- **GRAssets** wt=transaction  ``
- **TransferAssets** wt=transaction  ``
- **GIAssets** wt=transaction  ``
- **RetirementAssets** wt=transaction  ``
- **RepairRequestAssets** wt=transaction  ``
- **RepairAssets** wt=transaction  ``
- **RequestoutofareaAssets** wt=transaction  ``
- **CountingAssets** wt=transaction  ``
- **GRAssets** wt=transaction  ``
  - AS-ใบรับสินทรัพย์ (GRAssets)  `/jsp/grassets/grassets/grassets/grassets-controller.jsp?requestName=grassets&callPage=main&action=main&callFro`
- **TransferAssets** wt=transaction  ``
- **GIAssets** wt=transaction  ``
  - AS-ใบขายสินทรัพย์ (GIAssets)  `/jsp/giassets/giassets/giassets/giassets-controller.jsp?requestName=giassets&callPage=main&action=main&callFro`
- **RetirementAssets** wt=transaction  ``
  - AS-ใบยกเลิกสินทรัพย์ (RetirementAssets)  `/jsp/retirementassets/retirementassets/retirementassets/retirementassets-controller.jsp?requestName=retirement`
- **RepairRequestAssets** wt=transaction  ``
  - AS-ใบแจ้งซ่อมสินทรัพย์ (RepairRequestAssets)  `/jsp/repairrequestassets/repairrequestassets/repairrequestassets/repairrequestassets-controller.jsp?requestNam`
- **RepairAssets** wt=transaction  ``
  - AS-ใบซ่อมสินทรัพย์ (RepairAssets)  `/jsp/repairassets/repairassets/repairassets/repairassets-controller.jsp?requestName=repairassets&callPage=main`
- **RequestoutofareaAsset** wt=transaction  ``
  - AS-ใบนำสินทรัพย์ออกนอกสถานที่ (RequestoutofareaAsset)  `/jsp/requestoutareaassets/requestoutareaassets/requestoutareaassets/requestoutareaassets-controller.jsp?reques`
- **PeriodLock** wt=transaction  ``
  - CR-PeriodLock (PeriodLock)  `/jsp/periodlock/periodlock/periodlock/periodlock-controller.jsp?requestName=periodlock&callPage=main&action=ma`
- **Depreciationrun** wt=transaction  ``
  - AS-ใบคำนวณค่าเสื่อม (Depreciationrun)  `/jsp/depreciationrun/depreciationrun/depreciationrun/depreciationrun-controller.jsp?requestName=depreciationru`
- **Deliveryplace** wt=master  ``
  - CR-สถานที่รับสินค้า (Deliveryplace)  `/jsp/deliveryplace/deliveryplace/deliveryplace/deliveryplace-controller.jsp?requestName=deliveryplace&callPage`
- **CountingAssets** wt=transaction  ``
  - AS-ใบตรวจนับสินทรัพย์ (CountingAssets)  `/jsp/countingassets/countingassets/countingassets/countingassets-controller.jsp?requestName=countingassets&cal`
- **Colletioncategory** wt=master  ``
  - CR- ประเภทเงินที่เรียกเก็บ(Colletioncategory)  `/jsp/colletioncategory/colletioncategory/colletioncategory/colletioncategory-controller.jsp?requestName=collet`
- **Itemcategory** wt=master  ``
  - Itemcategory  `/jsp/itemcategory/itemcategory/itemcategory/itemcategory-controller.jsp?requestName=itemcategory&callPage=main`
- **Adjustassets** wt=transaction  ``
  - AS- Adjust Asset(Adjustassets)  `/jsp/adjustassets/adjustassets/adjustassets/adjustassets-controller.jsp?requestName=adjustassets&callPage=main`
- **ConditionType** wt=master  ``
  - CR-ConditionType  `/jsp/conditiontype/conditiontype/conditiontype/conditiontype-controller.jsp?requestName=conditiontype&callPage`
- **ConditionGroup** wt=master  ``
  - CR-ConditionGroup  `/jsp/conditiongroup/conditiongroup/conditiongroup/conditiongroup-controller.jsp?requestName=conditiongroup&cal`
- **ConditionMaster** wt=master  ``
  - CR-ConditionMaster  `/jsp/conditionmaster/conditionmaster/conditionmaster/conditionmaster-controller.jsp?requestName=conditionmaste`
- **ConditionData** wt=master  ``
  - CR-ConditionData  `/jsp/conditiondata/conditiondata/conditiondata/conditiondata-controller.jsp?requestName=conditiondata&callPage`
- **PricingProcedure** wt=master  ``
  - CR-PricingProcedure  `/jsp/pricingprocedure/pricingprocedure/pricingprocedure/pricingprocedure-controller.jsp?requestName=pricingpro`
- **DataViewType** wt=master  ``
  - CR-DataViewType  `/jsp/dataviewtype/dataviewtype/dataviewtype/dataviewtype-controller.jsp?requestName=dataviewtype&callPage=main`
- **BusinesspartnerView** wt=master  ``
  - CR-BusinesspartnerView  `/jsp/businesspartnerview/businesspartnerview/businesspartnerview/businesspartnerview-controller.jsp?requestNam`
- **MaterialView** wt=master  ``
  - CR-MaterialView  `/jsp/materialview/materialview/materialview/materialview-controller.jsp?requestName=materialview&callPage=main`
- **BudgetMaster** wt=master  ``
  - CO-งบประมาณ  `/jsp/budgetmaster/budgetmaster/budgetmaster/budgetmaster-controller.jsp?requestName=budgetmaster&callPage=main`
- **ItemCategoryConfig** wt=master  ``
  - CR-ItemCategory Config  `/jsp/itemcategoryconfig/itemcategoryconfig/itemcategoryconfig/itemcategoryconfig-controller.jsp?requestName=it`
- **SaleOrganization** wt=master  ``
  - SD-Saleorganization  `/jsp/saleorganization/saleorganization/saleorganization/saleorganization-controller.jsp?requestName=saleorgani`
- **DistributionChannel** wt=master  ``
  - SD-DistributionChannel  `/jsp/distributionchannel/distributionchannel/distributionchannel/distributionchannel-controller.jsp?requestNam`
- **Division** wt=master  ``
  - SD-Division  `/jsp/division/division/division/division-controller.jsp?requestName=division&callPage=main&action=main&callFro`
- **Salegroup** wt=master  ``
  - SD-Salegroup  `/jsp/salegroup/salegroup/salegroup/salegroup-controller.jsp?requestName=salegroup&callPage=main&action=main&ca`
- **Saleperson** wt=master  ``
  - SD-Saleperson  `/jsp/saleperson/saleperson/saleperson/saleperson-controller.jsp?requestName=saleperson&callPage=main&action=ma`
- **SaleOrder** wt=transaction  ``
  - SD-ใบสั่งขาย  `/jsp/saleorder/saleorder/saleorder/saleorder-controller.jsp?requestName=saleorder&callPage=main&action=main&ca`
- **Outbounddelivery** wt=transaction  ``
  - SD-ใบส่งสินค้า  `/jsp/outbounddelivery/outbounddelivery/outbounddelivery/outbounddelivery-controller.jsp?requestName=outboundde`
- **RepairOrder** wt=transaction  ``
  - SD-ใบสั่งซ่อมสินค้า  `/jsp/repairorder/repairorder/repairorder/repairorder-controller.jsp?requestName=repairorder&callPage=main&acti`
- **SaleTaxInvoice** wt=transaction  ``
  - SD-ใบกำกับภาษีขาย  `/jsp/salestaxinvoice/salestaxinvoice/salestaxinvoice/salestaxinvoice-controller.jsp?requestName=salestaxinvoic`
- **SaleOperationPlan** wt=transaction  ``
  - SD-ใบประมาณการยอดขาย  `/jsp/sop/sop/sop/sop-controller.jsp?requestName=sop&callPage=main&action=main&action=find&bp_dataAccessName=&p`
- **MemberType** wt=master  ``
  - SD-ประเภทสมาชิก  `/jsp/membertype/membertype/membertype/membertype-controller.jsp?requestName=membertype&callPage=main&action=ma`
- **Member** wt=master  ``
  - SD-ข้อมูลสมาชิก  `/jsp/member/member/member/member-controller.jsp?requestName=member&callPage=main&action=main&callFromType=main`
- **DiscountFormula** wt=master  ``
  - SD-วิธีคำนวณส่วนลด  `/jsp/discountformula/discountformula/discountformula/discountformula-controller.jsp?requestName=discountformul`
- **Promotion** wt=master  ``
  - SD-ข้อมูลโปรโมชั่น  `/jsp/promotion/promotion/promotion/promotion-controller.jsp?requestName=promotion&callPage=main&action=main&ca`
- **Campaign** wt=master  ``
  - SD-ข้อมูลCampaign  `/jsp/campaign/campaign/campaign/campaign-controller.jsp?requestName=campaign&callPage=main&action=main&callFro`
- **Rebate** wt=implementer_config  ``
  - SD-Rebate  `/jsp/rebate/rebate/rebate/rebate-controller.jsp?requestName=rebate&callPage=main&action=main&callFromType=main`
- **GiftVoucher** wt=master  ``
  - SD-บัตรกำนัล  `/jsp/giftvoucher/giftvoucher/giftvoucher/giftvoucher-controller.jsp?requestName=giftvoucher&callPage=main&acti`
- **PaymentCard** wt=master  ``
  - SD-บัตรเครดิต  `/jsp/paymentcard/paymentcard/paymentcard/paymentcard-controller.jsp?requestName=paymentcard&callPage=main&acti`
- **Inputtax** wt=transaction  ``
  - AC-Inputtax  `/jsp/inputtax/inputtax/inputtax/inputtax-controller.jsp?requestName=inputtax&callPage=main&action=main&callFro`
- **Outputtax** wt=transaction  ``
  - AC-Outputtax  `/jsp/outputtax/outputtax/outputtax/outputtax-controller.jsp?requestName=outputtax&callPage=main&action=main&ca`
- **Vatform** wt=transaction  ``
  - AC-Vatform  `/jsp/vatform/vatform/vatform/vatform-controller.jsp?requestName=vatform&callPage=main&action=main&callFromType`
- **WitholdingtaxForm** wt=transaction  ``
  - AC-WitholdingtaxForm  `/jsp/witholdingtaxform/witholdingtaxform/witholdingtaxform/witholdingtaxform-controller.jsp?requestName=withol`
- **GLTX** wt=transaction  ``
  - AC-GLTX  `/jsp/gltx/gltx/gltx/gltx-controller.jsp?requestName=gltx&callPage=main&action=main&callFromType=mainmenu&pathi`
- **GLTXCenter** wt=transaction  ``
  - AC-GLTXCenter  `/jsp/gltxcenter/gltxcenter/gltxcenter/gltxcenter-controller.jsp?requestName=gltxcenter&callPage=main&action=ma`
- **ใบเบิกค่าใช้จ่าย** wt=transaction  ``
- **AP** wt=transaction  ``
  - FI-AP  `/jsp/ap/ap/ap/ap-controller.jsp?requestName=ap&callPage=main&action=main&callFromType=mainmenu&pathinfo=href%3`
  - ใบเบิกค่าใช่จ่าย  `/jsp/ap/ap/ap/ap-controller.jsp?requestName=ap&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
  - AP7  `/jsp/ap/ap/ap/ap-controller.jsp?requestName=ap&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
  - AP3  `/jsp/ap/ap/ap/ap-controller.jsp?requestName=ap&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
  - AP5  `/jsp/ap/ap/ap/ap-controller.jsp?requestName=ap&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
  - AP2  `/jsp/ap/ap/ap/ap-controller.jsp?requestName=ap&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
  - AP6  `/jsp/ap/ap/ap/ap-controller.jsp?requestName=ap&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
- **PV** wt=transaction  ``
  - FI-PV  `/jsp/pv/pv/pv/pv-controller.jsp?requestName=pv&callPage=main&action=main&callFromType=mainmenu&pathinfo=href%3`
- **PMR** wt=transaction  ``
  - FI-PMR  `/jsp/pmr/pmr/pmr/pmr-controller.jsp?requestName=pmr&callPage=main&action=main&callFromType=mainmenu&pathinfo=h`
- **PurchaseTaxInvoice** wt=transaction  ``
  - FI-PurchaseTaxInvoice  `/jsp/purchasetaxinvoice/purchasetaxinvoice/purchasetaxinvoice/purchasetaxinvoice-controller.jsp?requestName=pu`
- **Costcenter** wt=master  ``
- **RV** wt=transaction  ``
  - FI-RV  `/jsp/rv/rv/rv/rv-controller.jsp?requestName=rv&callPage=main&action=main&callFromType=mainmenu&pathinfo=href%3`
- **CLR** wt=transaction  ``
  - FI-CLR  `/jsp/clr/clr/clr/clr-controller.jsp?requestName=clr&callPage=main&action=main&callFromType=mainmenu&pathinfo=h`
- **SalesTaxInvoice** wt=transaction  ``
  - FI-SaleTaxInvoice  `/jsp/salestaxinvoice/salestaxinvoice/salestaxinvoice/salestaxinvoice-controller.jsp?requestName=salestaxinvoic`
- **Clearing** wt=transaction  ``
  - FI-Clearing  `/jsp/clearing/clearing/clearing/clearing-controller.jsp?requestName=clearing&callPage=main&action=main&callFro`
- **Bankstatement** wt=transaction  ``
  - CO-Bankstatement  `/jsp/bankstatement/bankstatement/bankstatement/bankstatement-controller.jsp?requestName=bankstatement&callPage`
- **Bankreconcile** wt=transaction  ``
  - CO-Bankreconcile  `/jsp/bankreconcile/bankreconcile/bankreconcile/bankreconcile-controller.jsp?requestName=bankreconcile&callPage`
- **Budgetupdate** wt=transaction  ``
  - CO-Budgetupdate  `/jsp/budgetupdate/budgetupdate/budgetupdate/budgetupdate-controller.jsp?requestName=budgetupdate&callPage=main`
- **Bank** wt=master  ``
  - FI-Bank  `/jsp/bank/bank/bank/bank-controller.jsp?requestName=bank&callPage=main&action=main&callFromType=mainmenu&pathi`
- **Bankbook** wt=master  ``
  - FI-Bankbook  `/jsp/bankbook/bankbook/bankbook/bankbook-controller.jsp?requestName=bankbook&callPage=main&action=main&callFro`
- **FI-วิธีการจ่ายเงิน (Paymentmethod)** wt=master  ``
  - FI-วิธีการจ่ายเงิน (Paymentmethod)  `/jsp/paymentmethod/paymentmethod/paymentmethod/paymentmethod-controller.jsp?requestName=paymentmethod&callPage`
- **Receivemethod** wt=master  ``
  - FI-Receivemethod  `/jsp/receivemethod/receivemethod/receivemethod/receivemethod-controller.jsp?requestName=receivemethod&callPage`
- **Witholdingtax** wt=master  ``
  - FI-Witholdingtax  `/jsp/witholdingtax/witholdingtax/witholdingtax/witholdingtax-controller.jsp?requestName=witholdingtax&callPage`
- **Witholdingtaxformat** wt=master  ``
  - FI-Witholdingtaxformat  `/jsp/witholdingtaxformat/witholdingtaxformat/witholdingtaxformat/witholdingtaxformat-controller.jsp?requestNam`
- **Taxtype** wt=master  ``
  - FI-Taxtype  `/jsp/taxtype/taxtype/taxtype/taxtype-controller.jsp?requestName=taxtype&callPage=main&action=main&callFromType`
- **GLAccountType** wt=master  ``
  - AC-GLAccountType  `/jsp/glaccounttype/glaccounttype/glaccounttype/glaccounttype-controller.jsp?requestName=glaccounttype&callPage`
- **GLAccount** wt=master  ``
  - AC-GLAccount  `/jsp/glaccount/glaccount/glaccount/glaccount-controller.jsp?requestName=glaccount&callPage=main&action=main&ca`
- **Journal** wt=master  ``
  - AC-Journal  `/jsp/journal/journal/journal/journal-controller.jsp?requestName=journal&callPage=main&action=main&callFromType`
- **GLProcessformat** wt=master  ``
  - AC-GLProcessformat  `/jsp/glprocessformat/glprocessformat/glprocessformat/glprocessformat-controller.jsp?requestName=glprocessforma`
- **FI-Settlement** wt=transaction  ``
  - FI-Settlement  `/jsp/settlement/settlement/settlement/settlement-controller.jsp?requestName=settlement&callPage=main&action=ma`
- **FI-TaxTX** wt=transaction  ``
  - FI-TaxTX  `/jsp/taxtx/taxtx/taxtx/taxtx-controller.jsp?requestName=taxtx&callPage=main&action=main&callFromType=mainmenu&`
- **CO-Costcenter** wt=master  ``
  - CO-CostCenter  `/jsp/costcenter/costcenter/costcenter/costcenter-controller.jsp?requestName=costcenter&callPage=main&action=ma`
- **CO-CostCenterType** wt=master  ``
  - CO-CostCenterView  `/jsp/costcenterview/costcenterview/costcenterview/costcenterview-controller.jsp?requestName=costcenterview&cal`
- **CO-CostCenterKey** wt=master  ``
  - CO-CostCenterKey  `/jsp/costcenterkey/costcenterkey/costcenterkey/costcenterkey-controller.jsp?requestName=costcenterkey&callPage`
- **CO-CostCenterGroup** wt=master  ``
  - CO-CostCenterHierarchy  `/jsp/costcenterhierarchy/costcenterhierarchy/costcenterhierarchy/costcenterhierarchy-controller.jsp?requestNam`
- **SD-CustomerGroup** wt=master  ``
  - SD-CustomerGroup  `/jsp/customergroup/customergroup/customergroup/customergroup-controller.jsp?requestName=customergroup&callPage`
- **C-MovementTypeRule** wt=master  ``
  - C-MovementTypeRule  `/jsp/movementtyperule/movementtyperule/movementtyperule/movementtyperule-controller.jsp?requestName=movementty`
- **PRA** wt=transaction  ``
  - PC-เอกสารแนบใบขอซื้อ (PRA)  `/jsp/pra/pra/pra/pra-controller.jsp?requestName=pra&callPage=main&action=main&callFromType=mainmenu&pathinfo=h`
- **Businessplace** wt=master  ``
  - CR-Businessplace  `/jsp/businessplace/businessplace/businessplace/businessplace-controller.jsp?requestName=businessplace&callPage`
- **Documentcategory ** wt=master  ``
  - CR-documentcategory   `/jsp/documentcategory/documentcategory/documentcategory/documentcategory-controller.jsp?requestName=documentca`
- **Materialcategory** wt=master  ``
  - CR-materialcategory  `/jsp/materialcategory/materialcategory/materialcategory/materialcategory-controller.jsp?requestName=materialca`
- **CO-ProfitCenter** wt=master  ``
  - CO-ProfitCenter  `/jsp/profitcenter/profitcenter/profitcenter/profitcenter-controller.jsp?requestName=profitcenter&callPage=main`
- **CO-ProfitCenterView** wt=master  ``
  - CO-ProfitCenterView  `/jsp/profitcenterview/profitcenterview/profitcenterview/profitcenterview-controller.jsp?requestName=profitcent`
- **CO-ProfitCenterKey** wt=master  ``
  - CO-ProfitCenterKey  `/jsp/profitcenterkey/profitcenterkey/profitcenterkey/profitcenterkey-controller.jsp?requestName=profitcenterke`
- **CO-ProfitCenterHierarchy** wt=master  ``
  - CO-ProfitCenterHierarchy  `/jsp/profitcenterhierarchy/profitcenterhierarchy/profitcenterhierarchy/profitcenterhierarchy-controller.jsp?re`
- **CM-BusinessdocumentAttribute** wt=master  ``
  - CM-BusinessdocumentAttribute  `/jsp/businessdocumentattribute/businessdocumentattribute/businessdocumentattribute/businessdocumentattribute-c`
- **CM-AttributeName** wt=master  ``
  - CM-AttributeName  `/jsp/attributename/attributename/attributename/attributename-controller.jsp?requestName=attributename&callPage`
- **AC-SpecialLedger** wt=master  ``
  - AC-SpecialLedger  `/jsp/specialledger/specialledger/specialledger/specialledger-controller.jsp?requestName=specialledger&callPage`
- **AC-SpecialLedgerGroup** wt=master  ``
  - AC-SpecialLedgerGroup  `/jsp/specialledgergroup/specialledgergroup/specialledgergroup/specialledgergroup-controller.jsp?requestName=sp`
- **AC-GLSpecialLedger** wt=master  ``
  - AC-GLSpecialLedger  `/jsp/glspecialledger/glspecialledger/glspecialledger/glspecialledger-controller.jsp?requestName=glspecialledge`
- **AC-SpecialLedgerUpdate** wt=transaction  ``
  - AC-SpecialLedgerUpdate  `/jsp/specialledgerupdate/specialledgerupdate/specialledgerupdate/specialledgerupdate-controller.jsp?requestNam`
- **CO-GLTxCostCenter** wt=transaction  ``
  - CO-GLTxCostCenter  `/jsp/gltxcostcenter/gltxcostcenter/gltxcostcenter/gltxcostcenter-controller.jsp?requestName=gltxcostcenter&cal`
- **CO-GLTxProfitCenter** wt=transaction  ``
  - CO-GLTxProfitCenter  `/jsp/gltxprofitcenter/gltxprofitcenter/gltxprofitcenter/gltxprofitcenter-controller.jsp?requestName=gltxprofit`
- **การอนุมัติใบขอซื้อ** wt=dashboard  ``
  - การอนุมัติใบขอซื้อ  ``
- **ยืนยันใบขอซื้อ (PR)** wt=dashboard  ``
  - ยืนยัน 1  ``
- **CR-ประเภทผู้ติดต่อ(ContactAddressBookType)** wt=master  ``
  - CR-ประเภทผู้ติดต่อ(ContactAddressBookType)  `/jsp/contactaddressbooktype/contactaddressbooktype/contactaddressbooktype/contactaddressbooktype-controller.js`
- **CR-ผู้ติดต่อ(ContactAddressBook)** wt=master  ``
  - CR-ผู้ติดต่อ(ContactAddressBook)  `/jsp/contactaddressbook/contactaddressbook/contactaddressbook/contactaddressbook-controller.jsp?requestName=co`
- **CR-กลุ่มประเภทรายการพนักงาน(MovementTypeEmployee)** wt=master  ``
  - CR-กลุ่มประเภทรายการพนักงาน(MovementTypeEmployee)  `/jsp/movementtypeemployee/movementtypeemployee/movementtypeemployee/movementtypeemployee-controller.jsp?reques`
- **OrganizationChart** wt=master  ``
  - OrganizationChart  `/jsp/wfgui3/customizeinterface/center/departmentorg.jsp?departmentCode=BTNC`
- **โครงสร้าง CostCenter** wt=master  ``
  - โครงสร้าง CostCenter  `/jsp/wfgui3/customizeinterface/center/centerhierarchy.jsp?centerType=cost&hierarchyCode=BTNC`
- **โครงสร้าง ProfitCenter** wt=master  ``
  - โครงสร้าง ProfitCenter  `/jsp/wfgui3/customizeinterface/center/centerhierarchy.jsp?centerType=profit&hierarchyCode=BTNC`
- **CenterPlan** wt=master  ``
  - CenterPlan  `/jsp/centerplan/centerplan/centerplan/centerplan-controller.jsp?requestName=centerplan&callPage=main&action=ma`
- **FI-Chequebook** wt=master  ``
  - FI-สมุดเช็ค(Chequebook)  `/jsp/chequebook/chequebook/chequebook/chequebook-controller.jsp?requestName=chequebook&callPage=main&action=ma`
- **Arsubledgerupdate ** wt=transaction  ``
  - Arsubledgerupdate  `/jsp/arsubledgerupdate/arsubledgerupdate/arsubledgerupdate/arsubledgerupdate-controller.jsp?requestName=arsubl`
- **Apsubledgerupdate ** wt=transaction  ``
  - Apsubledgerupdate   `/jsp/apsubledgerupdate/apsubledgerupdate/apsubledgerupdate/apsubledgerupdate-controller.jsp?requestName=apsubl`
- **Specialledgerupdate** wt=transaction  ``
  - Specialledgerupdate  `/jsp/specialledgerupdate/specialledgerupdate/specialledgerupdate/specialledgerupdate-controller.jsp?requestNam`
- **Gltxcostcenter** wt=transaction  ``
  - Gltxcostcenter  `/jsp/gltxcostcenter/gltxcostcenter/gltxcostcenter/gltxcostcenter-controller.jsp?requestName=gltxcostcenter&cal`
- **Gltxprofitcenter** wt=transaction  ``
  - Gltxprofitcenter  `/jsp/gltxprofitcenter/gltxprofitcenter/gltxprofitcenter/gltxprofitcenter-controller.jsp?requestName=gltxprofit`
- **QP** wt=transaction  ``
  - QP  `/jsp/qp/qp/qp/qp-controller.jsp?requestName=qp&callPage=main&action=main&callFromType=mainmenu&pathinfo=href%3`
- **QR** wt=transaction  ``
  - QR  `/jsp/qr/qr/qr/qr-controller.jsp?requestName=qr&callPage=main&action=main&callFromType=mainmenu&pathinfo=href%3`
- **BankreconcileConfig** wt=master  ``
  - BankreconcileConfig  `/jsp/bankreconcileconfig/bankreconcileconfig/bankreconcileconfig/bankreconcileconfig-controller.jsp?requestNam`
- **CR-PricingCondition** wt=master  ``
  - CustomizePage  `/jsp/wfgui3/customizeinterface/customize1/mainmenucustomize1.jsp`
- **HR-Position** wt=master  ``
  - HR-Position  `/jsp/position/position/position/position-controller.jsp?requestName=position&callPage=main&action=main&callFro`
- **PC-ประเภทผู้ขาย** wt=master  ``
  - PC-ประเภทผู้ขาย  `/jsp/vendortype/vendortype/vendortype/vendortype-controller.jsp?requestName=vendortype&callPage=main&action=ma`
- **SD-ประเภทลูกค้า** wt=master  ``
  - SD-ประเภทลูกค้า  `/jsp/customertype/customertype/customertype/customertype-controller.jsp?requestName=customertype&callPage=main`
- **AR** wt=transaction  ``
  - AR1  `/jsp/ar/ar/ar/ar-controller.jsp?requestName=ar&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
  - AR7  `/jsp/ar/ar/ar/ar-controller.jsp?requestName=ar&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
  - AR3  `/jsp/ar/ar/ar/ar-controller.jsp?requestName=ar&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
  - AR5  `/jsp/ar/ar/ar/ar-controller.jsp?requestName=ar&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
  - AR4  `/jsp/ar/ar/ar/ar-controller.jsp?requestName=ar&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
  - AR2  `/jsp/ar/ar/ar/ar-controller.jsp?requestName=ar&callPage=main&action=find&bp_dataAccessName=&pageNo=1&filter_nu`
- **APMedium** wt=transaction  ``
  - APMedium  `/jsp/apmedium/apmedium/apmedium/apmedium-controller.jsp?requestName=apmedium&callPage=main&action=find&bp_data`
- **Settlement** wt=transaction  ``
  - Settlement  `/jsp/settlement/settlement/settlement/settlement-controller.jsp?requestName=settlement&callPage=main&action=ma`
- **SpecialCondition** wt=master  ``
  - SpecialCondition  `/jsp/specialcondition/specialcondition/specialcondition/specialcondition-controller.jsp?requestName=specialcon`
- **serialnumber** wt=master  ``
  - serialnumber  `/jsp/serialnumber/serialnumber/serialnumber/serialnumber-controller.jsp?requestName=serialnumber&callPage=main`
- **GLType** wt=master  ``
  - GLType  `/jsp/gltype/gltype/gltype/gltype-controller.jsp?requestName=gltype&callPage=main&action=main&callFromType=main`
- **SalesHierachy** wt=master  ``
  - โครงสร้างหน่วยงานขาย  `/jsp/saleorghierarchy/saleorghierarchy/saleorghierarchy/saleorghierarchy-controller.jsp?requestName=saleorghie`
- **arsubledger** wt=master  ``
  - กำหนดบัญชีที่คุมลูกหนี้รายตัว  `/jsp/arsubledger/arsubledger/arsubledger/arsubledger-controller.jsp?requestName=arsubledger&callPage=main&acti`
- **apsubledger** wt=master  ``
  - บัญชีคุมเจ้าหนี้รายตัว  `/jsp/apsubledger/apsubledger/apsubledger/apsubledger-controller.jsp?requestName=apsubledger&callPage=main&acti`
- **Datamigration** wt=master  ``
  - Datamigration  `/jsp/datamigration/datamigration/datamigration/datamigration-controller.jsp?requestName=datamigration&callPage`
  - DownloadData  `/jsp/wfgui3/customizeinterface/customize1/datamigration/download_data_excel.jsp`
  - UploadData  `/jsp/wfgui3/customizeinterface/customize1/datamigration/upload_excel.jsp`
- **CreditCard** wt=master  ``
  - CreditCard  `/jsp/creditcard/creditcard/creditcard/creditcard-controller.jsp?requestName=creditcard&callPage=main&action=ma`
- **Reportfilterconfig** wt=master  ``
  - Reportfilterconfig  `/jsp/reportfilterconfig/reportfilterconfig/reportfilterconfig/reportfilterconfig-controller.jsp?requestName=re`
- **businessunit** wt=master  ``
  - businessunit  `/jsp/businessunit/businessunit/businessunit/businessunit-controller.jsp?requestName=businessunit&callPage=main`
