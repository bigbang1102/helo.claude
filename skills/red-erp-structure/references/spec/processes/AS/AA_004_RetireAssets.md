# BP AA_004_RetireAssets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AA_004_RetireAssets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== AA_004_RetireAssets [null]
  [1] สร้างใบยกเลิกสินทรัพย์ | act=create | src=Retirementassets([INITIAL]) | scr=Retirementassets/create | ejb=RetirementassetsFacade.create
  [2] ยืนยันใบยกเลิกสินทรัพย์ | act=confirm | src=Retirementassets(new) | scr=/ | ejb=RetirementassetsFacade.getWFDIReferenceList,AssetsFacade.update
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AA_004_RetireAssets.xml`
- accept: roles `admin` → flow 1,2

