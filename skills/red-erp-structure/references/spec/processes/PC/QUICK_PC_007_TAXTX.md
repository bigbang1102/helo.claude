# BP QUICK_PC_007_TAXTX

- ไฟล์ต้นทาง: `conf/red/workflow/businessprocess/QUICK_PC_007_TAXTX.xml`
- โมดูล: PC

## ขั้นตอน (flow)

```
== QUICK_PC_007_TAXTX [null]
  [1] ใบภาษีหัก ณ ที่จ่าย | act=newFrom | src=QWHT([INITIAL]) | scr=QWHT/create | ejb=TaxtxFacade.create
  [3] autoaction | act=confirm | src=QWHT(new) | scr=/ | ejb=TaxtxFacade.getWFDIReferenceList
  [4] นำส่งแล้ว | act=waitstate | src=QWHT(active) | scr=/ | ejb=WFControllerFacade.waitstate
  [5] ยกเลิกใบภาษีหัก ณ ที่จ่าย | act=confirm | src=QWHT(active) | scr=/ | ejb=TaxtxFacade.getWFDIReferenceList,WFControllerFacade.changeStateWFDIList
```

