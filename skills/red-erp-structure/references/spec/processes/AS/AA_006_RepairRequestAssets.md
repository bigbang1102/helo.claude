# BP AA_006_RepairRequestAssets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AA_006_RepairRequestAssets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== AA_006_RepairRequestAssets [GEN]
  [1] สร้างใบแจ้งซ่อมสินทรัพย์ | act=create | src=Repairrequestassets([INITIAL]) | scr=Repairrequestassets/create | ejb=RepairrequestassetsFacade.create
  [2] ยืนยันใบแจ้งซ่อมสินทรัพย์ | act=confirm | src=Repairrequestassets(new) | scr=/ | ejb=RepairrequestassetsFacade.getWFDIReferenceList
```

