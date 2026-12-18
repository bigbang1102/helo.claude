# BP AA_009_CountingAssets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AA_009_CountingAssets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== AA_009_CountingAssets [SIIT]
  [1] สร้างใบตรวจนับสินทรัพย์ | act=create | src=Countingassets([INITIAL]) | scr=Countingassets/create | ejb=CountingassetsFacade.create,CountingassetsFacade.update
  [1001] Edit Job | act=edit | src=Countingassets(new) | scr=Countingassets/create | ejb=CountingassetsFacade.update
  [2] ยืนยันการตรวจนับ | act=confirm | src=Countingassets(new) | scr=/ | ejb=CountingassetsFacade.getWFDIReferenceList
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AA_009_CountingAssets.xml`
- accept: roles `admin` → flow 1,1001,2

