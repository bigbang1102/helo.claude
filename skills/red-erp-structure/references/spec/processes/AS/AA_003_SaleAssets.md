# BP AA_003_SaleAssets

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AA_003_SaleAssets.xml`
- โมดูล: AS

## ขั้นตอน (flow)

```
== AA_003_SaleAssets [Restaurant]
  [1] สร้างใบขายสินทรัพย์ | act=create | src=Giassets([INITIAL]) | scr=Giassets/create | ejb=GiassetsFacade.create,GiassetsFacade.update
  [2] ยืนยันใบขายสินทรัพย์ | act=confirm | src=Giassets(new) | scr=/ | ejb=GiassetsFacade.getWFDIReferenceList,AssetsFacade.update
```

## มุมมองเอกสารใน BP (bpbdview)

`AA_003_SaleAssets.xml`

```
bpbd-view
  businessprocess name=AA_003_SaleAssets
```


## สิทธิ์และสายอนุมัติ (conf/red/security, conf/red/util/approvebranchinfo)

### สิทธิ์ทำแต่ละขั้น (workflowsecurity) — `AA_003_SaleAssets.xml`
- accept: roles `admin` → flow 1,2

