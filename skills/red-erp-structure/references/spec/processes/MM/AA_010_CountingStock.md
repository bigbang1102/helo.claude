# BP AA_010_CountingStock

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/AA_010_CountingStock.xml`
- โมดูล: MM

## ขั้นตอน (flow)

```
== AA_010_CountingStock [SIIT]
  [1] สร้างใบตรวจนับสต็อก | act=create | src=Countingstock([INITIAL]) | scr=Countingstock/create | ejb=CountingstockFacade.create,CountingstockFacade.update
  [2] ยืนยันการตรวจนับสต็อก | act=confirm | src=Countingstock(new) | scr=/ | ejb=CountingstockFacade.getWFDIReferenceList
```

