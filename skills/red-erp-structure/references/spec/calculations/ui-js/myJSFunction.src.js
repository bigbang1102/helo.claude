function myJSFunctionConsoleError (aMessage) {
	//console.error( aMessage );
}

function myJSFunctionConsoleTime( key ) {
//	console.time( key );
}

function myJSFunctionConsoleTimeEnd( key ) {
//	console.timeEnd( key );
}


function myJSFunctionConsoleLog( aMessage ) {
	//console.log( "myJSFunctionConsoleLog:" +aMessage );
}

function cal_extra_discount_amount(extra_discount, sumAmount) {
		var cal = Math.round((extra_discount.indexOf("%"))<0?(extra_discount*1.0):((extra_discount.substr(0,extra_discount.indexOf("%"))*0.01)*sumAmount)) * 1.0;
		return cal;
}


function cal_netamount_before_vat(amount, extra_discount) {  
		var cal = Math.round((amount*1.0)-(extra_discount*1.0)) * 1.0;
		return cal;
}

function cal_netamount_after_vat(vat_type, netamount_before_vat, vat_amount) {
		var cal = Math.round(((vat_type*1.0)<2)?(netamount_before_vat*1.0):((netamount_before_vat*1.0)+(vat_amount*1.0)))* 1.0;
		return cal;
}

function cal_discount_amount_item(discount_value, quantity, price_per_unit) {
		var cal = Math.round(discount_value.indexOf("%")<0?(discount_value):((discount_value.substr(0,discount_value.indexOf("%"))*0.01)*(quantity*1.0)*(price_per_unit*1.0))) * 1.0;
		return cal;
}

function cal_amount_item(quantity, price_per_unit, discount_amount) {
		var cal = Math.round(((quantity*1.0)*(price_per_unit*1.0))-(discount_amount*1.0)) * 1.0;
		return cal;
}

function cal_netamount_before_vat_item(amount, extra_discount) {  
		var cal = Math.round((amount*1.0)-(extra_discount*1.0)) * 1.0;
		return cal;
}


function cal_vat_amount_item(getValueMAT, vat_value, netamount_before_vat) { //getValueMAT('updateMaster', 'vat_type')
		var cal = Math.round((getValueMAT*1.0)<1)?0:((vat_value.indexOf("%")<0)?(vat_value*1.0):((getValueMAT*1.0)>1)?(((vat_value.substr(0,vat_value.indexOf("%")))*0.01)*(netamount_before_vat*1.0)):((netamount_before_vat*1.0)*((vat_value.substr(0,vat_value.indexOf("%")))*1.0)/(100+(vat_value.substr(0,vat_value.indexOf("%"))*1.0)))) * 1.0;
		return cal;
}

function cal_netamount_after_vat_item(getValueMAT, netamount_before_vat, vat_amount) {
		var cal = Math.round(((getValueMAT*1.0)<2)?(netamount_before_vat*1.0):((netamount_before_vat*1.0)+(vat_amount*1.0))) * 1.0;
		return cal;
}

function MYDIVIDE( paramA, paramB) {
	  if(paramB == 0) {
         return (0.0);
	  }
      return (paramA/paramB);
}

function CALCULATE_DEFAULT_RECAL_ALL_ITEM() { 
	try {
		recal('all');
	} catch( calError ) {
		myJSFunctionConsoleLog( "CALCULATE_DEFAULT_RECAL_ALL_ITEM() ERROR." + calError);
	}
}

function CALCULATE_STANDARD_GETSUMVALUEITEM(fieldName, itemName, grid) {  
	  var sumValue = 0.0;
	  var countRow = parseInt(grid.getRowCount());////parseInt(grid.getDisplayedRowCount());	
	  for( var z=0; z < countRow; z++ ) {
		  sumValue += CALCULATE_STANDARD_GETVALUEITEM(fieldName, itemName, grid, z) * 1.0;		
      }
	  return sumValue;
}

function CALCULATE_STANDARD_GETVALUEITEM( afieldName, aitemName, aGrid, arow ) {  
	try
	{
	  return getItemNitobiCellValue( afieldName, aitemName, aGrid, arow );
}
	catch (error)
	{	
		console.log('CALCULATE_STANDARD_GETVALUEITEM Default 0');
		return '0';
	}
	 
}

function CALCULATE_STANDARD_ROUND( aValue ) {
	  return ( aValue ).toFixed(5);
}

function CALCULATE_STANDARD_NOT_ROUND( aValue ) {
	  return aValue;
}

function CALCULATE_STANDARD_SETVALUEITEM_NOTCAL(afieldName, aitemName, agrid, arow, avalue) {  
	try{
	  setItemNitobiCellValue( afieldName, aitemName, agrid, arow, avalue );
	}catch(error){
		console.error(aitemName+'[CALCULATE_STANDARD_SETVALUEITEM_NOTCAL]'+afieldName);
	}
}

function CALCULATE_STANDARD_FIELD_ITEM( aItemName, aP1, aP2, aP3, aP4 ) {
	 myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_ITEM() BEGIN.");
	 try {

	  var itemName = "DeleteItemForm"+aItemName;
	  var grid = nitobi.getComponent( itemName );
	  var row = grid.getSelectedRow();  
	   myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_ITEM() BEGIN."+row);
	  if( row < 0 ) {
		 return 0.00;
	  }
	  var $quantity$ = CALCULATE_STANDARD_GETVALUEITEM("quantity", itemName, grid, row)*1.0;
	  var $price_per_unit$ = CALCULATE_STANDARD_GETVALUEITEM("price_per_unit", itemName, grid, row)*1.0;
	  var $discount_value$ = CALCULATE_STANDARD_GETVALUEITEM("discount_value", itemName, grid, row);
	  var $vat_value$ = CALCULATE_STANDARD_GETVALUEITEM("vat_value", itemName, grid, row);
	  var $vat_type$ = getValueMAT('updateMaster', 'vat_type');
	  var init_type = getValueMAT('updateMaster', 'init_type');
	  var movementtypeCode = getValueMAT('updateMaster', 'movementtypeCode');
	   myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_ITEM() BEGIN."+row);

	  var check_vatbase = "Y";//Y=vat_baseตามbefore/after
	  var sum_old_before_after = 0;
	  var sum_old_vatbase = 0;

	  if($vat_type$=="1"){
		 sum_old_before_after = CALCULATE_STANDARD_GETVALUEITEM("netamount_after_vat", itemName, grid, row);
		 sum_old_vatbase = CALCULATE_STANDARD_GETVALUEITEM("vat_base", itemName, grid, row);
		 if(getRoundNumMAT("",sum_old_before_after,2) != getRoundNumMAT("",sum_old_vatbase,2)){
			check_vatbase = "N";
		 }
	  }else{
		 sum_old_before_after = CALCULATE_STANDARD_GETVALUEITEM("netamount_before_vat", itemName, grid, row);
		 sum_old_vatbase = CALCULATE_STANDARD_GETVALUEITEM("vat_base", itemName, grid, row);
		 if(getRoundNumMAT("",sum_old_before_after,2) != getRoundNumMAT("",sum_old_vatbase,2)){
			check_vatbase = "N";
		 }
	  }

	  var $previous_discount_value_per_unit$ = CALCULATE_STANDARD_GETVALUEITEM("previous_discount_value_per_unit", itemName, grid, row);
	  var $previous_discount_amount$ = $previous_discount_value_per_unit$ * $quantity$;
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("prevoius_discount_amount", itemName, grid, row, $previous_discount_amount$);
myJSFunctionConsoleLog("$previous_discount_amount$=" + $previous_discount_amount$);

	  var $adjust_before_vat$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_before_vat", itemName, grid, row)*1.0; 
	  var $adjust_vat$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_vat", itemName, grid, row)*1.0; 
	  var $adjust_after_vat$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_after_vat", itemName, grid, row)*1.0; 
myJSFunctionConsoleLog("$adjust_before_vat$=" + $adjust_before_vat$);
myJSFunctionConsoleLog("$adjust_vat$=" + $adjust_vat$);
myJSFunctionConsoleLog("$adjust_after_vat$=" + $adjust_after_vat$);

		 
	  var $amount$ = CALCULATE_STANDARD_NOT_ROUND(($quantity$*1.0)*($price_per_unit$*1.0));
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("amount", itemName, grid, row, $amount$);

  	  //var $discount_value_amount$ = CALCULATE_STANDARD_NOT_ROUND((($discount_value$).indexOf("%"))<0?($discount_value$*1.0):((($discount_value$).substr(0,($discount_value$).indexOf("%"))*0.01)*($quantity$*1.0)*(($price_per_unit$*1.0)-$previous_discount_value_per_unit$)));
	  var $discount_value_amount$ = CALCULATE_STANDARD_NOT_ROUND((($discount_value$).indexOf("%"))<0?($discount_value$*1.0):((($discount_value$).substr(0,($discount_value$).indexOf("%"))*0.01)*($quantity$*1.0)*(($price_per_unit$*1.0))));
myJSFunctionConsoleLog("$discount_value_amount$=" + $discount_value_amount$);

	  //Extend Field
	  var $discount_value_per_unit$ = 0;
	  if(($quantity$*1.0)>0) {
		  $discount_value_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_amount$*1.0)/($quantity$*1.0));
		  if((($discount_value$).indexOf("%"))<0 && (init_type=='Y'||(movementtypeCode=='OB-06-1' || movementtypeCode=='OB-07-1'))){
			  if(itemName != 'DeleteItemFormSkuItem'){
			  $discount_value_per_unit$ = CALCULATE_STANDARD_GETVALUEITEM("discount_value_per_unit", itemName, grid, row)*1.0;
		  }
	  }
	  }
		myJSFunctionConsoleLog('$discount_value_per_unit$'+$discount_value_per_unit$);

	  //var $total_discount_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_per_unit$*1.0)+($previous_discount_value_per_unit$*1.0));
	  var $total_discount_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_per_unit$*1.0));

	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("discount_value_per_unit", itemName, grid, row, $discount_value_per_unit$);
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("total_discount_per_unit", itemName, grid, row, $total_discount_per_unit$);

	  var $discount_amount$ = CALCULATE_STANDARD_NOT_ROUND(($total_discount_per_unit$*1.0)*($quantity$*1.0));
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("discount_amount", itemName, grid, row, $discount_amount$);

	  var $sum_amount$ = CALCULATE_STANDARD_GETSUMVALUEITEM("amount", itemName, grid);
	  var $sum_discount_amount$ = CALCULATE_STANDARD_GETSUMVALUEITEM("discount_amount", itemName, grid);
	  /*var $header_extra_discount_amount$ = (getValueMAT('updateMaster', 'extra_discount_amount')*1.0);
	  if ($header_extra_discount_amount$==0){
		CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("extra_discount_amount", itemName, grid, row, 0);
	  }*///ppm 09012020

	  var $header_extra_discount_value$ = (getValueMAT('updateMaster', 'extra_discount_value'));//ppm
	  var $header_extra_discount_amount$ = (getValueMAT('updateMaster', 'extra_discount_amount')*1.0);
	  myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_ITEM: $header_extra_discount_amount$=" + $header_extra_discount_amount$);
	  if ($header_extra_discount_value$=='0' || $header_extra_discount_value$==''){//$header_extra_discount_amount$==0
        setValueMAT('updateMaster', 'extra_discount_amount', (0));
		CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("extra_discount_amount", itemName, grid, row, 0);
	  }
	  
	  
	  var $extra_discount_amount$ = CALCULATE_STANDARD_GETVALUEITEM("extra_discount_amount", itemName, grid, row)*1.0;
myJSFunctionConsoleLog("$extra_discount_amount$=" + $extra_discount_amount$);

	  //Extend Field
	  var $extra_discount_per_unit$ = $extra_discount_amount$/$quantity$;
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("extra_discount_per_unit", itemName, grid, row, $extra_discount_per_unit$);
	  
	  var $init_type$ = getValueMAT('updateMaster', 'init_type');
	  var bus_partner = '';
	  var txType = getValueMAT('updateMaster', 'txType');
	  if(txType!='WIP' && txType!='QT'){
			bus_partner = getValueMAT('updateMaster', 'businesspartnerCode');
	  }
	  if((txType=='PR' && (bus_partner=='000-2'||bus_partner=='000-1')) || (txType=='WIP')){
			$vat_type$ = _custInf_GetValueItem( itemName, "vat_type", row);
	  }

		var vat_base = CALCULATE_STANDARD_GETVALUEITEM("vat_base", itemName, grid, row)*1.0;
		var redemption_base_price = CALCULATE_STANDARD_GETVALUEITEM("redemption_base_price", itemName, grid, row)*1.0;//price_per
myJSFunctionConsoleLog("get vat_base=" + vat_base);

			if (($vat_type$)=="2"){
				  var $netamount_before_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0));
				  var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

				  //IA Edit 20191218 commment condition set vat_base because standard screen vat_base will not change if it ha
				  //if(vat_base==0 || check_vatbase=='Y'){
					  //vat_base = $netamount_before_vat$; //prae comment20211021
				  //}

				  //Prae^^ Edit 20211021 cal vat_base from redemption_base_price
				   if(txType=='OB5' && vat_base==0 && redemption_base_price==0){
						  vat_base = 0;
					}else if(redemption_base_price>0 ){
						  vat_base = ($amount$*1.0) - ($discount_amount$*1.0) - ($extra_discount_amount$*1.0) - ($previous_discount_amount$*1.0) - (redemption_base_price*$quantity$);
						  //myJSFunctionConsoleLog("before check vat_base -> vat_base=" + vat_base);
						  //myJSFunctionConsoleLog("before check vat_rate -> redem=" + (redemption_base_price*$quantity$));
					}else{
						  vat_base = $netamount_before_vat$;
					}

				  if (vat_base < 0) vat_base = 0;

myJSFunctionConsoleLog("before check vat_rate -> vat_base=" + vat_base);
				  //IA Edit 20191218 Check vat_rate before set vat_base
				  vat_rate = 0;
				  if (($vat_value$)!="") {
						if (($vat_value$).indexOf("%")<0) {
							vat_rate = ($vat_value$*100)/$netamount_before_vat$;
						} else {
							vat_rate = (($vat_value$).substr(0,($vat_value$).indexOf("%")));
						}
				  }
				  if(myCompareDouble(vat_rate,0)==0){
						vat_base = 0;
				  } 
myJSFunctionConsoleLog("after check vat_rate=" + vat_rate + " -> vat_base=" + vat_base);

myJSFunctionConsoleLog("$vat_type$=" + $vat_type$);
myJSFunctionConsoleLog("$netamount_before_vat$=" + $netamount_before_vat$);
myJSFunctionConsoleLog("$discount_amount$=" + $discount_amount$);
myJSFunctionConsoleLog("$previous_discount_amount$=" + $previous_discount_amount$);
myJSFunctionConsoleLog("vat_base=" + vat_base);
				  if (!(txType=='WIP')){
					CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_base", itemName, grid, row, vat_base);
				  }


				  //Extend Field
				  var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_extra_discount", itemName, grid, row, $netamount_before_extra_discount$);

				  var $vat_amount$ = 0;
				  if (($vat_type$)!="0") {
					if (($vat_value$).indexOf("%")<0) {
						$vat_amount$ = ($vat_value$*1.0);
					} else {
							//$vat_amount$ = ((($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0))*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*0.01));
							$vat_amount$ = ((vat_base)*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*0.01));
						}
					}
				  var vat_amount_forset = $vat_amount$ + $adjust_vat$;
				  var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));
				  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
				  $netamount_after_vat$ = netamount_after_forset;

			 }else if (($vat_type$)=="1"){

				  var $netamount_after_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0));
				  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

				  //IA Edit 20191218 commment condition set vat_base because standard screen vat_base will not change if it ha
				  //if(vat_base==0 || check_vatbase=='Y') { 
					  //vat_base = $netamount_after_vat$; //prae comment 20211021
				  //}
myJSFunctionConsoleLog("before check vat_rate -> vat_base=" + vat_base);
				  //IA Edit 20191218 Check vat_rate before set vat_base
				  vat_rate = 0;
				  if (($vat_value$)!="") {
						if (($vat_value$).indexOf("%")<0) {
							vat_rate = ($vat_value$*100)/$netamount_before_vat$;
						} else {
							vat_rate = (($vat_value$).substr(0,($vat_value$).indexOf("%")));
						}
				  }
				  
				  //Prae^^ Edit 20211021 cal vat_base from redemption_base_price
					  if(txType=='OB5' && vat_base==0 && redemption_base_price==0){
						  vat_base = 0;
					  }else if(redemption_base_price>0 ){
						  vat_base = (($amount$*1.0) - ($discount_amount$*1.0) - ($extra_discount_amount$*1.0) - ($previous_discount_amount$*1.0) - (redemption_base_price*$quantity$));
						//myJSFunctionConsoleLog("before check vat_base -> vat_base=" + vat_base);
						//myJSFunctionConsoleLog("before check vat_rate -> redem=" + (redemption_base_price*$quantity$));
					  }else{
						  vat_base = $netamount_after_vat$;
					  }

				  if (vat_base < 0) vat_base = 0;

myJSFunctionConsoleLog("before check vat_rate -> vat_base=" + vat_base);
				  //IA Edit 20191218 Check vat_rate before set vat_base
				 
				  if(myCompareDouble(vat_rate,0)==0){
						vat_base = 0;
				  } 
myJSFunctionConsoleLog("after check vat_rate=" + vat_rate + " -> vat_base=" + vat_base);

				  if (!(txType=='WIP')){
					CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_base", itemName, grid, row, vat_base);
				  }

				  var $vat_amount$ = 0;
				  if (($vat_type$)!="0") {

					if (($vat_value$).indexOf("%")<0) {
							$vat_amount$ = ($vat_value$*1.0);
					} else {
							$vat_amount$ = ((vat_base)*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)/(100+((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)));
					}
				  }
				  var vat_amount_forset = $vat_amount$ + $adjust_vat$;
				  var $netamount_before_vat$ = $netamount_after_vat$ - $vat_amount$;
				  var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

				  //Extend Field
				  var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_extra_discount", itemName, grid, row, $netamount_before_extra_discount$);

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));

				  $netamount_after_vat$ = netamount_after_forset;

			 }else{
				
				   var $netamount_before_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0));
				   var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

				   vat_base = 0;
				   if (!(txType=='WIP')){
					CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_base", itemName, grid, row, vat_base);
				  }

				   	//Extend Field
				    var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0));
				    CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_extra_discount", itemName, grid, row, $netamount_before_extra_discount$);

				    var $vat_amount$ = 0;
					var vat_amount_forset = $vat_amount$ + $adjust_vat$;

					  var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));
					  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

					  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
					  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
					  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
						
					$netamount_after_vat$ = netamount_after_forset;
					  //return $netamount_after_vat$;
			  }
			  myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_ITEM() SUCCESS.");
			  return $netamount_after_vat$;
	 } catch( error ) {
		myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_ITEM() Final ERROR."+error);
	 }
	 return 0.00;
}


function CALCULATE_STANDARD_FIELD_ITEM2( aItemName, aP1, aP2, aP3, aP4 ) {  // For AP, AR
	myJSFunctionConsoleLog('CALCULATE_STANDARD_FIELD_ITEM2()');
	 try {
	  var itemName = "DeleteItemForm"+aItemName;
	  var grid = nitobi.getComponent( itemName );
	  var row = grid.getSelectedRow();  
	  var $quantity$ = CALCULATE_STANDARD_GETVALUEITEM("quantity", itemName, grid, row)*1.0;
	  var $price_per_unit$ = CALCULATE_STANDARD_GETVALUEITEM("price_per_unit", itemName, grid, row)*1.0;
	  var $discount_value$ = CALCULATE_STANDARD_GETVALUEITEM("discount_value", itemName, grid, row);
	  var $vat_value$ = CALCULATE_STANDARD_GETVALUEITEM("vat_value", itemName, grid, row); 
	  var $previous_discount_value_per_unit$ = CALCULATE_STANDARD_GETVALUEITEM("previous_discount_value_per_unit", itemName, grid, row);
	  var $previous_discount_amount$ = $previous_discount_value_per_unit$ * $quantity$;
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("prevoius_discount_amount", itemName, grid, row, $previous_discount_amount$);

	  var $positive_adjust$ = (getValueMAT('updateMaster', 'positive_adjust')*1.0);  
	  var $negative_adjust$ = (getValueMAT('updateMaster', 'negative_adjust')*1.0);  
	  var $positive_adjust_from_exchangerate$ = (getValueMAT('updateMaster', 'positive_adjust_from_exchangerate')*1.0);  
	  var $negative_adjust_from_exchangerate$ = (getValueMAT('updateMaster', 'negative_adjust_from_exchangerate')*1.0);  
	  var $positive_adjust_from_other$ = (getValueMAT('updateMaster', 'positive_adjust_from_other')*1.0);  
	  var $negative_adjust_from_other$ = (getValueMAT('updateMaster', 'negative_adjust_from_other')*1.0);  
      var $net_adjust$ = (($positive_adjust$*1.0) - ($negative_adjust$*1.0) + ($positive_adjust_from_exchangerate$*1.0) - ($negative_adjust_from_exchangerate$*1.0) + ($positive_adjust_from_other$*1.0) - ($negative_adjust_from_other$*1.0));
  	  //myJSFunctionConsoleLog("$net_adjust$=" + $net_adjust$);
	  var $init_type$ = getValueMAT('updateMaster', 'init_type');
	  var txType = getValueMAT('updateMaster', 'txType');

	  var $adjust_before_vat$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_before_vat", itemName, grid, row)*1.0; 
	  var $adjust_vat$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_vat", itemName, grid, row)*1.0; 
	  var $adjust_after_vat$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_after_vat", itemName, grid, row)*1.0;

myJSFunctionConsoleLog("$adjust_before_vat$=" + $adjust_before_vat$);
myJSFunctionConsoleLog("$adjust_vat$=" + $adjust_vat$);
myJSFunctionConsoleLog("$adjust_after_vat$=" + $adjust_after_vat$);

	  var check_vatbase = "Y";//Y=vat_baseตามbefore/after
	  var sum_old_before_after = 0;
	  var sum_old_vatbase = 0;
	  var $vat_type$ = getValueMAT('updateMaster', 'vat_type');

	  if($vat_type$=="1"){
		 sum_old_before_after = CALCULATE_STANDARD_GETVALUEITEM("netamount_after_vat", itemName, grid, row);
		 sum_old_vatbase = CALCULATE_STANDARD_GETVALUEITEM("vat_base", itemName, grid, row);
		 if(getRoundNumMAT("",sum_old_before_after,2) != getRoundNumMAT("",sum_old_vatbase,2)){
			check_vatbase = "N";
		 }
	  }else{
		 sum_old_before_after = CALCULATE_STANDARD_GETVALUEITEM("netamount_before_vat", itemName, grid, row);
		 sum_old_vatbase = CALCULATE_STANDARD_GETVALUEITEM("vat_base", itemName, grid, row);
		 if(getRoundNumMAT("",sum_old_before_after,2) != getRoundNumMAT("",sum_old_vatbase,2)){
			check_vatbase = "N";
		 }
	  }
		 
	  var $amount$ = CALCULATE_STANDARD_NOT_ROUND(($quantity$*1.0)*($price_per_unit$*1.0));
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("amount", itemName, grid, row, $amount$);

	  var $discount_value_amount$ = CALCULATE_STANDARD_NOT_ROUND((($discount_value$).indexOf("%"))<0?($discount_value$*1.0):((($discount_value$).substr(0,($discount_value$).indexOf("%"))*0.01)*($quantity$*1.0)*(($price_per_unit$*1.0))));

	  //Extend Field
	  var $discount_value_per_unit$ = 0;
	  if(($quantity$*1.0)>0) {
		  $discount_value_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_amount$*1.0)/($quantity$*1.0));
		  if((($discount_value$).indexOf("%"))<0 && $init_type$=='Y'){
			  $discount_value_per_unit$ = CALCULATE_STANDARD_GETVALUEITEM("discount_value_per_unit", itemName, grid, row)*1.0;
		  }
	  }

	  var $total_discount_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_per_unit$*1.0));
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("discount_value_per_unit", itemName, grid, row, $discount_value_per_unit$);
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("total_discount_per_unit", itemName, grid, row, $total_discount_per_unit$);

	  var $discount_amount$ = CALCULATE_STANDARD_NOT_ROUND(($total_discount_per_unit$*1.0)*($quantity$*1.0));
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("discount_amount", itemName, grid, row, $discount_amount$);

	  var $sum_amount$ = CALCULATE_STANDARD_GETSUMVALUEITEM("amount", itemName, grid);
	  var $sum_discount_amount$ = CALCULATE_STANDARD_GETSUMVALUEITEM("discount_amount", itemName, grid);
	  var $header_extra_discount_value$ = (getValueMAT('updateMaster', 'extra_discount_value'));//ppm
	  var $header_extra_discount_amount$ = (getValueMAT('updateMaster', 'extra_discount_amount')*1.0);
	  myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_ITEM2: $header_extra_discount_amount$=" + $header_extra_discount_amount$);
	  if ($header_extra_discount_value$=='0' || $header_extra_discount_value$==''){//$header_extra_discount_amount$==0
        setValueMAT('updateMaster', 'extra_discount_amount', (0));
		CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("extra_discount_amount", itemName, grid, row, 0);
	  }
	  
	  //Extend Field
      var $extra_discount_amount$ = CALCULATE_STANDARD_GETVALUEITEM("extra_discount_amount", itemName, grid, row)*1.0;
	  var $extra_discount_per_unit$ = $extra_discount_amount$/$quantity$;
	  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("extra_discount_per_unit", itemName, grid, row, $extra_discount_per_unit$);

	  var $adjust_amount$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_amount", itemName, grid, row);
	   var $adjust_manual_amount$ = 0;
	   if(txType.startsWith("AP3")){
			$adjust_manual_amount$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_manual_amount", itemName, grid, row)*1.0;
	   }
      //myJSFunctionConsoleLog("$adjust_amount$=" + $adjust_amount$);


	  //prae^^ 05102018
		myJSFunctionConsoleLog("$vat_type$=" + $vat_type$);
		var $vat_base$ = CALCULATE_STANDARD_GETVALUEITEM("vat_base", itemName, grid, row)*1.0; //add by prae support gold_NGG
		var vat_base_per_unit = 0;
		if(txType.startsWith("AR5")){//txType.startsWith("AP5") || 
			//var ref_orderkey = CALCULATE_STANDARD_GETVALUEITEM("ref_orderkey", itemName, grid, row);
			vat_base_per_unit = CALCULATE_STANDARD_GETVALUEITEM("vat_base_per_unit", itemName, grid, row)*1.0; //add by prae support gold_NGG
		}

			 if (($vat_type$)=="2"){

				 var $netamount_before_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0)+($adjust_amount$*1.0)+($adjust_manual_amount$*1.0));
				 var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

				 //$vat_base$ = $netamount_before_vat$;
				  // IA Edit 20200402 หน้าจอ Standard ไม่ Check vat_base กรณีที่เป็นทอง (vat_base <> netamount_before_vat) เนื่องจากปัจจุบันหน้าจอ standard ไม่ได้ดึงราคารับซื้อคืน มาคำนวณฐานภาษี 
				 if( (txType.startsWith("AR5")) && $init_type$=='N' ){//txType.startsWith("AP5") || 
					 $vat_base$ = vat_base_per_unit * $quantity$;
				 }else{
					 //if($vat_base$==0 || check_vatbase=='Y'){ //prae edit 20211025
					 if(check_vatbase=='Y' || ($vat_base$==0 && $init_type$=='N')){
					  $vat_base$ = $netamount_before_vat$;
					 }
				 }

			
				  //Extend Field
				  var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0)-($adjust_amount$*1.0));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_extra_discount", itemName, grid, row, $netamount_before_extra_discount$);

				  var $netamount_before_adjust$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)-($adjust_amount$*1.0));
 			      CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_adjust", itemName, grid, row, $netamount_before_adjust$);

				  var $vat_amount$ = 0;
				  if (($vat_type$)!="0") {

					if (($vat_value$).indexOf("%")<0) {
						$vat_amount$ = ($vat_value$*1.0);
					} else {
						$vat_amount$ = (($vat_base$)*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*0.01));
					}
				  }

				  if($vat_amount$ == 0) {
						$vat_base$=0;
				  }

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_base", itemName, grid, row, $vat_base$);

				  var vat_amount_forset = $vat_amount$ + $adjust_vat$;
				  var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));
				  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
				  $netamount_after_vat$ = netamount_after_forset;

			 }else if (($vat_type$)=="1"){

				  var $netamount_after_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0)+($adjust_amount$*1.0)+($adjust_manual_amount$*1.0));
				  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

				  // IA Edit 20200402 หน้าจอ Standard ไม่ Check vat_base กรณีที่เป็นทอง (vat_base <> netamount_after_vat) เนื่องจากปัจจุบันหน้าจอ standard ไม่ได้ดึงราคารับซื้อคืน มาคำนวณฐานภาษี 
					//myJSFunctionConsoleLog("$vat_base$=" + $vat_base$);
					//myJSFunctionConsoleLog("check_vatbase=" + check_vatbase);				

				 if( (txType.startsWith("AR5")) && $init_type$=='N' ){//txType.startsWith("AP5") || 
					 $vat_base$ = vat_base_per_unit * $quantity$;
				 }else{
					 //if($vat_base$==0 || check_vatbase=='Y'){ //prae edit 20211025
					 if(check_vatbase=='Y' || ($vat_base$==0 && $init_type$=='N')){
					  $vat_base$ = $netamount_after_vat$;
					 }
				 }

					//myJSFunctionConsoleLog("$vat_base$ after=" + $vat_base$);

				  var $vat_amount$ = 0;
				  if (($vat_type$)!="0") {

					  if (($vat_value$).indexOf("%")<0) {
							$vat_amount$ = ($vat_value$*1.0);
					  } else {
							$vat_amount$ = (($vat_base$)*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)/(100+((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)));

					  }
				  }

				  if($vat_amount$ == 0) {
						$vat_base$=0;
				  }
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_base", itemName, grid, row, $vat_base$);

				  var vat_amount_forset = $vat_amount$ + $adjust_vat$;
				  var $netamount_before_vat$ = $netamount_after_vat$ - $vat_amount$;
				  var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

				  //Extend Field
				  var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0)-($adjust_amount$*1.0));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_extra_discount", itemName, grid, row, $netamount_before_extra_discount$);

				  var $netamount_before_adjust$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)-($adjust_amount$*1.0));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_adjust", itemName, grid, row, $netamount_before_adjust$);

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
				  $netamount_after_vat$ = netamount_after_forset;

			 }else{
				
				   var $netamount_before_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0)+($adjust_amount$*1.0)+($adjust_manual_amount$*1.0));
				   var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

				    $vat_base$ = 0;
				    CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_base", itemName, grid, row, $vat_base$);

				   	//Extend Field
				    var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0)-($adjust_amount$*1.0));
				    CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_extra_discount", itemName, grid, row, $netamount_before_extra_discount$);

					var $netamount_before_adjust$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)-($adjust_amount$*1.0));
					CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_adjust", itemName, grid, row, $netamount_before_adjust$);

					var $vat_amount$ = 0;
					var vat_amount_forset = 0;

					var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));
					var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
				  $netamount_after_vat$ = netamount_after_forset;
			 }


		return $netamount_after_vat$;
	 } catch( error ) {
		 myJSFunctionConsoleError(error);
	 
	 }
	 return 0.00;
}

function CALCULATE_STANDARD_FIELD_REFERENCEITEM( aItemName,row ) {  // For AP, AR RefItem
	 try {

		var itemName = aItemName;
		var y = row;
myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_REFERENCEITEM row: "+row);

		var $init_type$ = getValueMAT('updateMaster', 'init_type');
		var $vat_type$ = getValueMAT('updateMaster', 'vat_type');

	  if( y > 0 ) {
		  //(_custInf_GetValueItem( itemName, "quantity", y)*1.0)
		  var $quantity$ = (_custInf_GetValueItem( itemName, "quantity", y)*1.0)
		  var $price_per_unit$ = (_custInf_GetValueItem( itemName, "price_per_unit", y)*1.0);
		  var $discount_value$ = (_custInf_GetValueItem( itemName, "discount_value", y));
		  var $vat_value$ = (_custInf_GetValueItem( itemName, "vat_value", y));
		  var $previous_discount_value_per_unit$ = (_custInf_GetValueItem( itemName, "previous_discount_value_per_unit", y)*1.0);
		  var $previous_discount_amount$ = $previous_discount_value_per_unit$ * $quantity$;
		  _custInf_SetValueItem_NotCal( itemName, "prevoius_discount_amount", y, $previous_discount_amount$ );

		  

		  var $adjust_before_vat$ = (_custInf_GetValueItem( itemName, "adjust_before_vat", y)*1.0);
		  var $adjust_vat$ = (_custInf_GetValueItem( itemName, "adjust_vat", y)*1.0); 
		  var $adjust_after_vat$ = (_custInf_GetValueItem( itemName, "adjust_after_vat", y)*1.0);

		  var check_vatbase = "Y";//Y=vat_baseตามbefore/after
		  var sum_old_before_after = 0;
		  var sum_old_vatbase = 0;

		  if($vat_type$=="1"){
			 sum_old_before_after = (_custInf_GetValueItem( itemName, "netamount_after_vat", y)*1.0);
			 sum_old_vatbase = (_custInf_GetValueItem( itemName, "vat_base", y)*1.0);
			 if(getRoundNumMAT("",sum_old_before_after,2) != getRoundNumMAT("",sum_old_vatbase,2)){
				check_vatbase = "N";
			 }
		  }else{
			 sum_old_before_after = (_custInf_GetValueItem( itemName, "netamount_before_vat", y)*1.0);
			 sum_old_vatbase = (_custInf_GetValueItem( itemName, "vat_base", y)*1.0);
			 if(getRoundNumMAT("",sum_old_before_after,2) != getRoundNumMAT("",sum_old_vatbase,2)){
				check_vatbase = "N";
			 }
		  }
			 
		  var $amount$ = CALCULATE_STANDARD_NOT_ROUND(($quantity$*1.0)*($price_per_unit$*1.0));
		  _custInf_SetValueItem_NotCal( itemName, "amount", y, $amount$ );

		  var $discount_value_amount$ = CALCULATE_STANDARD_NOT_ROUND((($discount_value$).indexOf("%"))<0?($discount_value$*1.0):((($discount_value$).substr(0,($discount_value$).indexOf("%"))*0.01)*($quantity$*1.0)*(($price_per_unit$*1.0))));

		  //Extend Field
		  var $discount_value_per_unit$ = 0;
		  if(($quantity$*1.0)>0) {
			  $discount_value_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_amount$*1.0)/($quantity$*1.0));
		  }

		  var $discount_value_per_unit$ = 0;
		  if(($quantity$*1.0)>0) {
			  $discount_value_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_amount$*1.0)/($quantity$*1.0));
			  if((($discount_value$).indexOf("%"))<0 && $init_type$=='Y'){
				  $discount_value_per_unit$ = (_custInf_GetValueItem( itemName, "discount_value_per_unit", y)*1.0);
			  }
		  }

		  var $total_discount_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_per_unit$*1.0));
		  _custInf_SetValueItem_NotCal( itemName, "discount_value_per_unit", y, $discount_value_per_unit$ );
		  _custInf_SetValueItem_NotCal( itemName, "total_discount_per_unit", y, $total_discount_per_unit$ );

		  var $discount_amount$ = CALCULATE_STANDARD_NOT_ROUND(($total_discount_per_unit$*1.0)*($quantity$*1.0));
		  _custInf_SetValueItem_NotCal( itemName, "discount_amount", y, $discount_amount$ );

		  var $sum_amount$ = 0;
		  var $sum_discount_amount$ = 0;
		   for( var z=0; z < row; z++ ) {
				$sum_amount$ += (_custInf_GetValueItem( itemName, "amount", z)*1.0);
				$sum_discount_amount$ += (_custInf_GetValueItem( itemName, "discount_amount", z)*1.0);
		   }


		  /*var $header_extra_discount_amount$ = (getValueMAT('updateMaster', 'extra_discount_amount')*1.0);
		  if ($header_extra_discount_amount$==0){
			   _custInf_SetValueItem_NotCal( itemName, "extra_discount_amount", y, 0);
		  }*/

		  var $header_extra_discount_value$ = (getValueMAT('updateMaster', 'extra_discount_value'));//ppm
		  var $header_extra_discount_amount$ = (getValueMAT('updateMaster', 'extra_discount_amount')*1.0);
myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_REFERENCEITEM: $header_extra_discount_amount$=" + $header_extra_discount_amount$);
		  if ($header_extra_discount_value$=='0' || $header_extra_discount_value$==''){//$header_extra_discount_amount$==0
			 _custInf_SetValueItem_NotCal( itemName, "extra_discount_amount", y, 0);
		  }
		  
		  
		  var $extra_discount_amount$ = (_custInf_GetValueItem( itemName, "extra_discount_amount", y)*1.0);//Extend Field
		  var $extra_discount_per_unit$ = $extra_discount_amount$/$quantity$;
		  _custInf_SetValueItem_NotCal( itemName, "extra_discount_per_unit", y, $extra_discount_per_unit$);

		  var $adjust_amount$ = (_custInf_GetValueItem( itemName, "adjust_amount", y)*1.0);
		  var $vat_base$ = (_custInf_GetValueItem( itemName, "vat_base", y)*1.0);//add by prae support gold_NGG

				 if (($vat_type$)=="2"){

					 var $netamount_before_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0)+($adjust_amount$*1.0));
					 var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;
myJSFunctionConsoleLog($adjust_before_vat$+"--netamount_before_forset:"+netamount_before_forset);

					 //if($vat_base$==0 || check_vatbase=='Y' || $adjust_amount$>0){
						  //$vat_base$ = $netamount_before_vat$; //prae comment 20211026
					  //}

					 //_custInf_SetValueItem_NotCal( itemName, "vat_base", y, $vat_base$);
					 if(check_vatbase=='Y' || ($vat_base$==0 && $init_type$=='N')){
						  $vat_base$ = $netamount_before_vat$;
					 }

					  //Extend Field
					  var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0)-($adjust_amount$*1.0));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_extra_discount", y, $netamount_before_extra_discount$);

					  var $netamount_before_adjust$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)-($adjust_amount$*1.0));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_adjust", y, $netamount_before_adjust$);


					  var $vat_amount$ = 0;
					  if (($vat_type$)!="0") {

						if (($vat_value$).indexOf("%")<0) {
							$vat_amount$ = ($vat_value$*1.0);
						} else {
							$vat_amount$ = (($vat_base$)*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*0.01));
						}
					  }

					  if($vat_amount$ == 0) {
							$vat_base$=0;
					  }
					  _custInf_SetValueItem_NotCal( itemName, "vat_base", y, $vat_base$);

					  var vat_amount_forset = $vat_amount$ + $adjust_vat$;
					  var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));
					  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

					  _custInf_SetValueItem_NotCal( itemName, "vat_amount", y, getRoundNumMAT("",vat_amount_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_vat", y, getRoundNumMAT("",netamount_before_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_after_vat", y, getRoundNumMAT("",netamount_after_forset,5));

				 }else if (($vat_type$)=="1"){

					  var $netamount_after_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0)+($adjust_amount$*1.0));
					  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

					  //if($vat_base$==0 || check_vatbase=='Y'|| $adjust_amount$>0){
						  //$vat_base$ = $netamount_after_vat$; //prae comment 20211026
					  //}
					  //_custInf_SetValueItem_NotCal( itemName, "vat_base", y, $vat_base$);
					  if(check_vatbase=='Y' || ($vat_base$==0 && $init_type$=='N')){
						  $vat_base$ = $netamount_after_vat$;
					 }

					  var $vat_amount$ = 0;
					  if (($vat_type$)!="0") {

						  if (($vat_value$).indexOf("%")<0) {
								$vat_amount$ = ($vat_value$*1.0);
						  } else {
								$vat_amount$ = (($vat_base$)*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)/(100+((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)));
myJSFunctionConsoleLog("--$vat_amount$:"+$vat_amount$+"  --  ");


						  }
					  }

					  if($vat_amount$ == 0) {
							$vat_base$=0;
					  }
					  //_custInf_SetValueItem_NotCal( itemName, "vat_base", y, $vat_base$);

					  var vat_amount_forset = $vat_amount$ + $adjust_vat$;
					  var $netamount_before_vat$ = $netamount_after_vat$ - $vat_amount$;
					  var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

					  //Extend Field
					  var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0)-($adjust_amount$*1.0));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_extra_discount", y, $netamount_before_extra_discount$);

					  var $netamount_before_adjust$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)-($adjust_amount$*1.0));
					   _custInf_SetValueItem_NotCal( itemName, "netamount_before_adjust", y, $netamount_before_adjust$);

myJSFunctionConsoleLog($netamount_before_vat$+"--$netamount_before_vat$:"+$adjust_before_vat$);
myJSFunctionConsoleLog($vat_amount$+"--$vat_amount$:"+$adjust_vat$);
myJSFunctionConsoleLog($netamount_after_vat$+"--$netamount_after_vat$:"+$adjust_after_vat$);


					  _custInf_SetValueItem_NotCal( itemName, "vat_amount", y, getRoundNumMAT("",vat_amount_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_vat", y, getRoundNumMAT("",netamount_before_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_after_vat", y, getRoundNumMAT("",netamount_after_forset,5));

				 }else{
					
					   var $netamount_before_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0)+($adjust_amount$*1.0));
					   var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

						$vat_base$ = 0;
						//_custInf_SetValueItem_NotCal( itemName, "vat_base", y, $vat_base$);

						//Extend Field
						var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0)-($adjust_amount$*1.0));
						_custInf_SetValueItem_NotCal( itemName, "netamount_before_extra_discount", y, $netamount_before_extra_discount$);


						var $netamount_before_adjust$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)-($adjust_amount$*1.0));
						_custInf_SetValueItem_NotCal( itemName, "netamount_before_adjust", y, $netamount_before_adjust$);

						var $vat_amount$ = 0;
						var vat_amount_forset = 0;

						var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));
						var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

					  _custInf_SetValueItem_NotCal( itemName, "vat_amount", y, getRoundNumMAT("",vat_amount_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_vat", y, getRoundNumMAT("",netamount_before_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_after_vat", y, getRoundNumMAT("",netamount_after_forset,5));
				 }
	  }

	 } catch( error ) {
		alert("error CALCULATE_STANDARD_FIELD_REFERENCEITEM2");
	 }

}

function CALCULATE_STANDARD_FIELD_REFERENCEITEM( aItemName ) {  // For AP, AR RefItem
	 try {

		var itemName = aItemName;
		var row = _custInf_GetRowCountItem( itemName );
myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_REFERENCEITEM row: "+row);

		var $init_type$ = getValueMAT('updateMaster', 'init_type');
		var $vat_type$ = getValueMAT('updateMaster', 'vat_type');

	  for( var y=0; y < row; y++ ) {
		  //(_custInf_GetValueItem( itemName, "quantity", y)*1.0)
		  var $quantity$ = (_custInf_GetValueItem( itemName, "quantity", y)*1.0)
		  var $price_per_unit$ = (_custInf_GetValueItem( itemName, "price_per_unit", y)*1.0);
		  var $discount_value$ = (_custInf_GetValueItem( itemName, "discount_value", y));
		  var $vat_value$ = (_custInf_GetValueItem( itemName, "vat_value", y));
		  var $previous_discount_value_per_unit$ = (_custInf_GetValueItem( itemName, "previous_discount_value_per_unit", y)*1.0);
		  var $previous_discount_amount$ = $previous_discount_value_per_unit$ * $quantity$;
		  _custInf_SetValueItem_NotCal( itemName, "prevoius_discount_amount", y, $previous_discount_amount$ );

		  

		  var $adjust_before_vat$ = (_custInf_GetValueItem( itemName, "adjust_before_vat", y)*1.0);
		  var $adjust_vat$ = (_custInf_GetValueItem( itemName, "adjust_vat", y)*1.0); 
		  var $adjust_after_vat$ = (_custInf_GetValueItem( itemName, "adjust_after_vat", y)*1.0);

		  var check_vatbase = "Y";//Y=vat_baseตามbefore/after
		  var sum_old_before_after = 0;
		  var sum_old_vatbase = 0;

		  if($vat_type$=="1"){
			 sum_old_before_after = (_custInf_GetValueItem( itemName, "netamount_after_vat", y)*1.0);
			 sum_old_vatbase = (_custInf_GetValueItem( itemName, "vat_base", y)*1.0);
			 if(getRoundNumMAT("",sum_old_before_after,2) != getRoundNumMAT("",sum_old_vatbase,2)){
				check_vatbase = "N";
			 }
		  }else{
			 sum_old_before_after = (_custInf_GetValueItem( itemName, "netamount_before_vat", y)*1.0);
			 sum_old_vatbase = (_custInf_GetValueItem( itemName, "vat_base", y)*1.0);
			 if(getRoundNumMAT("",sum_old_before_after,2) != getRoundNumMAT("",sum_old_vatbase,2)){
				check_vatbase = "N";
			 }
		  }
			 
		  var $amount$ = CALCULATE_STANDARD_NOT_ROUND(($quantity$*1.0)*($price_per_unit$*1.0));
		  _custInf_SetValueItem_NotCal( itemName, "amount", y, $amount$ );

		  var $discount_value_amount$ = CALCULATE_STANDARD_NOT_ROUND((($discount_value$).indexOf("%"))<0?($discount_value$*1.0):((($discount_value$).substr(0,($discount_value$).indexOf("%"))*0.01)*($quantity$*1.0)*(($price_per_unit$*1.0))));

		  //Extend Field
		  var $discount_value_per_unit$ = 0;
		  if(($quantity$*1.0)>0) {
			  $discount_value_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_amount$*1.0)/($quantity$*1.0));
		  }

		  var $discount_value_per_unit$ = 0;
		  if(($quantity$*1.0)>0) {
			  $discount_value_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_amount$*1.0)/($quantity$*1.0));
			  if((($discount_value$).indexOf("%"))<0 && $init_type$=='Y'){
				  $discount_value_per_unit$ = (_custInf_GetValueItem( itemName, "discount_value_per_unit", y)*1.0);
			  }
		  }

		  var $total_discount_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_per_unit$*1.0));
		  _custInf_SetValueItem_NotCal( itemName, "discount_value_per_unit", y, $discount_value_per_unit$ );
		  _custInf_SetValueItem_NotCal( itemName, "total_discount_per_unit", y, $total_discount_per_unit$ );

		  var $discount_amount$ = CALCULATE_STANDARD_NOT_ROUND(($total_discount_per_unit$*1.0)*($quantity$*1.0));
		  _custInf_SetValueItem_NotCal( itemName, "discount_amount", y, $discount_amount$ );

		  var $sum_amount$ = 0;
		  var $sum_discount_amount$ = 0;
		   for( var z=0; z < row; z++ ) {
				$sum_amount$ += (_custInf_GetValueItem( itemName, "amount", z)*1.0);
				$sum_discount_amount$ += (_custInf_GetValueItem( itemName, "discount_amount", z)*1.0);
		   }


		  /*var $header_extra_discount_amount$ = (getValueMAT('updateMaster', 'extra_discount_amount')*1.0);
		  if ($header_extra_discount_amount$==0){
			   _custInf_SetValueItem_NotCal( itemName, "extra_discount_amount", y, 0);
		  }*/

		  var $header_extra_discount_value$ = (getValueMAT('updateMaster', 'extra_discount_value'));//ppm
		  var $header_extra_discount_amount$ = (getValueMAT('updateMaster', 'extra_discount_amount')*1.0);
myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_REFERENCEITEM: $header_extra_discount_amount$=" + $header_extra_discount_amount$);
		  if ($header_extra_discount_value$=='0' || $header_extra_discount_value$==''){//$header_extra_discount_amount$==0
			 _custInf_SetValueItem_NotCal( itemName, "extra_discount_amount", y, 0);
		  }
		  
		  
		  var $extra_discount_amount$ = (_custInf_GetValueItem( itemName, "extra_discount_amount", y)*1.0);//Extend Field
		  var $extra_discount_per_unit$ = $extra_discount_amount$/$quantity$;
		  _custInf_SetValueItem_NotCal( itemName, "extra_discount_per_unit", y, $extra_discount_per_unit$);

		  var $adjust_amount$ = (_custInf_GetValueItem( itemName, "adjust_amount", y)*1.0);
		  var $vat_base$ = (_custInf_GetValueItem( itemName, "vat_base", y)*1.0);//add by prae support gold_NGG
				 if (($vat_type$)=="2"){

					 var $netamount_before_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0)+($adjust_amount$*1.0));
					 var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;
myJSFunctionConsoleLog($adjust_before_vat$+"--netamount_before_forset:"+netamount_before_forset);

					 //if($vat_base$==0 || check_vatbase=='Y' || $adjust_amount$>0){
						  $vat_base$ = $netamount_before_vat$;
					  //}

					 //_custInf_SetValueItem_NotCal( itemName, "vat_base", y, $vat_base$);

					  //Extend Field
					  var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0)-($adjust_amount$*1.0));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_extra_discount", y, $netamount_before_extra_discount$);

					  var $netamount_before_adjust$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)-($adjust_amount$*1.0));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_adjust", y, $netamount_before_adjust$);


					  var $vat_amount$ = 0;
					  if (($vat_type$)!="0") {

						if (($vat_value$).indexOf("%")<0) {
							$vat_amount$ = ($vat_value$*1.0);
						} else {
							$vat_amount$ = (($vat_base$)*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*0.01));
						}
					  }

					  if($vat_amount$ == 0) {
							$vat_base$=0;
					  }
					  _custInf_SetValueItem_NotCal( itemName, "vat_base", y, $vat_base$);

					  var vat_amount_forset = $vat_amount$ + $adjust_vat$;
					  var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));
					  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

					  _custInf_SetValueItem_NotCal( itemName, "vat_amount", y, getRoundNumMAT("",vat_amount_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_vat", y, getRoundNumMAT("",netamount_before_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_after_vat", y, getRoundNumMAT("",netamount_after_forset,5));

				 }else if (($vat_type$)=="1"){

					  var $netamount_after_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0)+($adjust_amount$*1.0));
					  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

					  //if($vat_base$==0 || check_vatbase=='Y'|| $adjust_amount$>0){
						  $vat_base$ = $netamount_after_vat$;
					  //}
					  //_custInf_SetValueItem_NotCal( itemName, "vat_base", y, $vat_base$);

					  var $vat_amount$ = 0;
					  if (($vat_type$)!="0") {

						  if (($vat_value$).indexOf("%")<0) {
								$vat_amount$ = ($vat_value$*1.0);
						  } else {
								$vat_amount$ = (($vat_base$)*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)/(100+((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)));
myJSFunctionConsoleLog("--$vat_amount$:"+$vat_amount$+"  --  ");


						  }
					  }

					  if($vat_amount$ == 0) {
							$vat_base$=0;
					  }
					  _custInf_SetValueItem_NotCal( itemName, "vat_base", y, $vat_base$);

					  var vat_amount_forset = $vat_amount$ + $adjust_vat$;
					  var $netamount_before_vat$ = $netamount_after_vat$ - $vat_amount$;
					  var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

					  //Extend Field
					  var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0)-($adjust_amount$*1.0));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_extra_discount", y, $netamount_before_extra_discount$);

					  var $netamount_before_adjust$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)-($adjust_amount$*1.0));
					   _custInf_SetValueItem_NotCal( itemName, "netamount_before_adjust", y, $netamount_before_adjust$);

myJSFunctionConsoleLog($netamount_before_vat$+"--$netamount_before_vat$:"+$adjust_before_vat$);
myJSFunctionConsoleLog($vat_amount$+"--$vat_amount$:"+$adjust_vat$);
myJSFunctionConsoleLog($netamount_after_vat$+"--$netamount_after_vat$:"+$adjust_after_vat$);


					  _custInf_SetValueItem_NotCal( itemName, "vat_amount", y, getRoundNumMAT("",vat_amount_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_vat", y, getRoundNumMAT("",netamount_before_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_after_vat", y, getRoundNumMAT("",netamount_after_forset,5));

				 }else{
					
					   var $netamount_before_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0)+($adjust_amount$*1.0));
					   var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

						$vat_base$ = 0;
						_custInf_SetValueItem_NotCal( itemName, "vat_base", y, $vat_base$);

						//Extend Field
						var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0)-($adjust_amount$*1.0));
						_custInf_SetValueItem_NotCal( itemName, "netamount_before_extra_discount", y, $netamount_before_extra_discount$);


						var $netamount_before_adjust$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)-($adjust_amount$*1.0));
						_custInf_SetValueItem_NotCal( itemName, "netamount_before_adjust", y, $netamount_before_adjust$);

						var $vat_amount$ = 0;
						var vat_amount_forset = 0;

						var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));
						var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

					  _custInf_SetValueItem_NotCal( itemName, "vat_amount", y, getRoundNumMAT("",vat_amount_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_before_vat", y, getRoundNumMAT("",netamount_before_forset,5));
					  _custInf_SetValueItem_NotCal( itemName, "netamount_after_vat", y, getRoundNumMAT("",netamount_after_forset,5));
				 }
	  }

	 } catch( error ) {
		alert("error CALCULATE_STANDARD_FIELD_REFERENCEITEM");
	 }

}


//====== add function by prae04062019 --for cal itemPV add vat_type to MatItem =====//
function CALCULATE_STANDARD_FIELD_ITEM_PV( aItemName, aP1, aP2 ) {
	 try {

	  var itemName = "DeleteItemForm"+aItemName;
	  var grid = nitobi.getComponent( itemName );
	  var row = grid.getSelectedRow();
	  var $init_type$ = getValueMAT('updateMaster', 'init_type');

	
	  var $vat_type$ = CALCULATE_STANDARD_GETVALUEITEM("vat_type", itemName, grid, row);
	  var $vat_value$ = CALCULATE_STANDARD_GETVALUEITEM("vat_value", itemName, grid, row);
	  var $netamount_after_vat$ = CALCULATE_STANDARD_GETVALUEITEM("netamount_after_vat", itemName, grid, row);
	  var $amount$ = CALCULATE_STANDARD_GETVALUEITEM("amount", itemName, grid, row);
	  var flow_refdocno = CALCULATE_STANDARD_GETVALUEITEM("flow_refdocno", itemName, grid, row);

		if($init_type$=='N' || flow_refdocno==''){
			if ( $vat_type$=="2" ){
				  var $netamount_before_vat$ = CALCULATE_STANDARD_GETVALUEITEM("amount", itemName, grid, row);

				  var $vat_amount$ = 0;
				  if (($vat_type$)!="0") {
					if (($vat_value$).indexOf("%")<0) {
						$vat_amount$ = ($vat_value$*1.0);
					} else {
							$vat_amount$ = (($netamount_before_vat$)*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*0.01));
						}
					}

				  $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",$vat_amount$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",$netamount_before_vat$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",$netamount_after_vat$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("unpaid_amount", itemName, grid, row, getRoundNumMAT("",$netamount_after_vat$,5));

			 }else if ( $vat_type$ =="1" ){
				  $netamount_after_vat$ = CALCULATE_STANDARD_GETVALUEITEM("amount", itemName, grid, row);

				  var $vat_amount$ = 0;
				  if (($vat_type$)!="0") {
						if (($vat_value$).indexOf("%")<0) {
							$vat_amount$ = ($vat_value$*1.0);
						} else {
							$vat_amount$ = (($netamount_after_vat$)*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)/(100+((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)));
						}
				  }

				  var $netamount_before_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_after_vat$*1.0)-($vat_amount$*1.0));

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",$vat_amount$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",$netamount_before_vat$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",$netamount_after_vat$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("unpaid_amount", itemName, grid, row, getRoundNumMAT("",$netamount_after_vat$,5));

			 }else{
				
				   var $netamount_before_vat$ = CALCULATE_STANDARD_GETVALUEITEM("amount", itemName, grid, row);
				   var $vat_amount$ = 0;
				    $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));

					CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",$vat_amount$,5));
					CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",$netamount_before_vat$,5));
					CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",$netamount_after_vat$,5));
					 CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("unpaid_amount", itemName, grid, row, getRoundNumMAT("",$netamount_after_vat$,5));

			  }
		}
		setValueMAT('updateMaster', 'deposit_before_vat', (getValueMAT('updateMaster', 'deposit_before_vat')*1.0));
		setValueMAT('updateMaster', 'deposit_vat', (getValueMAT('updateMaster', 'deposit_vat')*1.0));
		setValueMAT('updateMaster', 'deposit_after_vat', (getValueMAT('updateMaster', 'deposit_after_vat')*1.0));
		return $netamount_after_vat$;
	 } catch( error ) {
	 
	 }
	 return 0.00;
}

function CALCULATE_STANDARD_FIELD_ITEM_3( aItemName, aP1, aP2, aP3, aP4 ) {//for PTX,STX
	myJSFunctionConsoleLog('CALCULATE_STANDARD_FIELD_ITEM_3()');
	 try {
			  var txType = getValueMAT('updateMaster', 'txType');
			  var itemName = "DeleteItemForm"+aItemName;
			  var grid = nitobi.getComponent( itemName );
			  var row = grid.getSelectedRow();
			  if( row < 0 ) {
				 return 0.00;
			  }

			  var $quantity$ = CALCULATE_STANDARD_GETVALUEITEM("quantity", itemName, grid, row)*1.0;
			  var $price_per_unit$ = CALCULATE_STANDARD_GETVALUEITEM("price_per_unit", itemName, grid, row)*1.0;
			  var $discount_value$ = CALCULATE_STANDARD_GETVALUEITEM("discount_value", itemName, grid, row);
			  var $vat_value$ = CALCULATE_STANDARD_GETVALUEITEM("vat_value", itemName, grid, row);
			  var $vat_type$ = getValueMAT('updateMaster', 'vat_type');
			  var init_type = getValueMAT('updateMaster', 'init_type');

			  var check_vatbase = "Y";//Y=vat_baseตามbefore/after
			  var sum_old_before_after = 0;
			  var sum_old_vatbase = 0;

			  if($vat_type$=="1"){
				 sum_old_before_after = CALCULATE_STANDARD_GETVALUEITEM("netamount_after_vat", itemName, grid, row);
				 sum_old_vatbase = CALCULATE_STANDARD_GETVALUEITEM("vat_base", itemName, grid, row);
				 if(getRoundNumMAT("",sum_old_before_after,2) != getRoundNumMAT("",sum_old_vatbase,2)){
					check_vatbase = "N";
				 }
			  }else{
				 sum_old_before_after = CALCULATE_STANDARD_GETVALUEITEM("netamount_before_vat", itemName, grid, row);
				 sum_old_vatbase = CALCULATE_STANDARD_GETVALUEITEM("vat_base", itemName, grid, row);
				 if(getRoundNumMAT("",sum_old_before_after,2) != getRoundNumMAT("",sum_old_vatbase,2)){
					check_vatbase = "N";
				 }
			  }

			  var $previous_discount_value_per_unit$ = CALCULATE_STANDARD_GETVALUEITEM("previous_discount_value_per_unit", itemName, grid, row);
			  var $previous_discount_amount$ = $previous_discount_value_per_unit$ * $quantity$;
			  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("prevoius_discount_amount", itemName, grid, row, $previous_discount_amount$);

			  var $adjust_before_vat$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_before_vat", itemName, grid, row)*1.0; 
			  var $adjust_vat$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_vat", itemName, grid, row)*1.0; 
			  var $adjust_after_vat$ = CALCULATE_STANDARD_GETVALUEITEM("adjust_after_vat", itemName, grid, row)*1.0; 
		myJSFunctionConsoleLog("$adjust_before_vat$=" + $adjust_before_vat$);
		myJSFunctionConsoleLog("$adjust_vat$=" + $adjust_vat$);
		myJSFunctionConsoleLog("$adjust_after_vat$=" + $adjust_after_vat$);
				 
			  var $amount$ = CALCULATE_STANDARD_NOT_ROUND(($quantity$*1.0)*($price_per_unit$*1.0));
			  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("amount", itemName, grid, row, $amount$);
		myJSFunctionConsoleLog("amount=" + $amount$);

			  var $discount_value_amount$ = CALCULATE_STANDARD_NOT_ROUND((($discount_value$).indexOf("%"))<0?($discount_value$*1.0):((($discount_value$).substr(0,($discount_value$).indexOf("%"))*0.01)*($quantity$*1.0)*(($price_per_unit$*1.0))));
myJSFunctionConsoleLog("$discount_value_amount$=" + $discount_value_amount$);

			  //Extend Field
			  var $discount_value_per_unit$ = 0;
			  if(($quantity$*1.0)>0) {
				  $discount_value_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_amount$*1.0)/($quantity$*1.0));
				  if((($discount_value$).indexOf("%"))<0 && init_type=='Y'){
					$discount_value_per_unit$ = CALCULATE_STANDARD_GETVALUEITEM("discount_value_per_unit", itemName, grid, row)*1.0;
				  }
			  }

			  var $total_discount_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($discount_value_per_unit$*1.0));
			  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("discount_value_per_unit", itemName, grid, row, $discount_value_per_unit$);
			  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("total_discount_per_unit", itemName, grid, row, $total_discount_per_unit$);

			  var $discount_amount$ = CALCULATE_STANDARD_NOT_ROUND(($total_discount_per_unit$*1.0)*($quantity$*1.0));
			  //myJSFunctionConsoleLog("$total_discount_per_unit$=" + $total_discount_per_unit$);
			  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("discount_amount", itemName, grid, row, $discount_amount$);
myJSFunctionConsoleLog("$discount_amount$=" + $discount_amount$);

			  var $sum_amount$ = CALCULATE_STANDARD_GETSUMVALUEITEM("amount", itemName, grid);
			  //myJSFunctionConsoleLog("$sum_amount$=" + $sum_amount$);
			  var $sum_discount_amount$ = CALCULATE_STANDARD_GETSUMVALUEITEM("discount_amount", itemName, grid);
			  //myJSFunctionConsoleLog("$sum_discount_amount$=" + $sum_discount_amount$);

			  var $header_extra_discount_value$ = (getValueMAT('updateMaster', 'extra_discount_value'));//ppm
			  var $header_extra_discount_amount$ = (getValueMAT('updateMaster', 'extra_discount_amount')*1.0);
			  myJSFunctionConsoleLog("CALCULATE_STANDARD_FIELD_ITEM2: $header_extra_discount_amount$=" + $header_extra_discount_amount$);
			  if ($header_extra_discount_value$=='0' || $header_extra_discount_value$==''){//$header_extra_discount_amount$==0
				setValueMAT('updateMaster', 'extra_discount_amount', (0));
				CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("extra_discount_amount", itemName, grid, row, 0);
			  }


			  //myJSFunctionConsoleLog("$header_extra_discount_amount$=" + $header_extra_discount_amount$);
myJSFunctionConsoleLog("$sum_discount_amount$$sum_discount_amount$=" + $sum_discount_amount$);

			   var $extra_discount_amount$ = CALCULATE_STANDARD_GETVALUEITEM("extra_discount_amount", itemName, grid, row)*1.0;
			  //Extend Field
			  var $extra_discount_per_unit$ = $extra_discount_amount$/$quantity$;
			  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("extra_discount_per_unit", itemName, grid, row, $extra_discount_per_unit$);
			  /*if(($quantity$*1.0)>0 && (($sum_amount$*1.0)-($sum_discount_amount$*1.0))>0) {
				  $extra_discount_per_unit$ = CALCULATE_STANDARD_NOT_ROUND(($header_extra_discount_amount$*1.0)*(((($amount$*1.0)-($discount_amount$*1.0))/(($sum_amount$*1.0)-($sum_discount_amount$*1.0)))/($quantity$*1.0)));
			  }*/
			  
			  //var $extra_discount_amount$ = CALCULATE_STANDARD_NOT_ROUND(($extra_discount_per_unit$*1.0)*($quantity$*1.0));
//myJSFunctionConsoleLog("$extra_discount_amount$=" + $extra_discount_amount$);
			  //CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("extra_discount_amount", itemName, grid, row, $extra_discount_amount$);
			  
			  var vat_base = CALCULATE_STANDARD_GETVALUEITEM("vat_base", itemName, grid, row)*1.0;
myJSFunctionConsoleLog("$vat_type$=" + $vat_type$);

			 if (($vat_type$)=="2"){
				 var $netamount_before_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0));
				 var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

				 vat_base = $netamount_before_vat$;

				  //Extend Field
				  var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0));
				  //CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_extra_discount", itemName, grid, row, $netamount_before_extra_discount$);

				  var $vat_amount$ = 0;
				  if (($vat_type$)!="0") {
					if (($vat_value$).indexOf("%")<0) {
						$vat_amount$ = ($vat_value$*1.0);
					} else {
						$vat_amount$ = ((($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0))*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*0.01));
					}
				  }
				  if($vat_amount$==0){
					vat_base = 0;
				  }

				  var vat_amount_forset = $vat_amount$ + $adjust_vat$;
				  var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));
				  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
					
				  if (txType=='PTX'){

					  //check
					   var checkAll = false;
					   var getnumber_check =  getRoundNumMAT("",CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_after_vat", itemName, grid, row)*1.0,5);
					   var pos = String(getnumber_check).indexOf(".");
					   var t_getnumber_check = (getnumber_check+"").substring(pos+3);

					   if(Number(t_getnumber_check)*1==0 || pos<0) {
							 getnumber_check = getRoundNumMAT("",CALCULATE_STANDARD_GETVALUEITEM("tax_vat_amount", itemName, grid, row)*1.0,5);
							 pos = String(getnumber_check).indexOf(".");
							 t_getnumber_check = (getnumber_check+"").substring(pos+3);
							 if(Number(t_getnumber_check)*1==0 || pos<0) {
								getnumber_check = getRoundNumMAT("",CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_before_vat", itemName, grid, row)*1.0,5);
								pos = String(getnumber_check).indexOf(".");
								t_getnumber_check = (getnumber_check+"").substring(pos+3);
								if(Number(t_getnumber_check)*1==0 || pos<0) {
									//do not thing
								}else{
									checkAll = true;
								}
						     }else{
								 checkAll = true;
							 }
					   }else{
						   checkAll = true;
					   }
					   //end check

//console.log('checkAll: '+checkAll);

					  var get_tax_netamount_after_vat = CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_after_vat", itemName, grid, row)*1.0;
					  var get_tax_netamount_bf_vat = CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_before_vat", itemName, grid, row)*1.0;
					  var get_amount = CALCULATE_STANDARD_GETVALUEITEM("netamount_before_vat", itemName, grid, row)*1.0;
					  var diffamount = get_tax_netamount_bf_vat-get_amount;
					  if(diffamount<0){
						  diffamount = diffamount* -1;
					  }
					  
//console.log('get_tax_netamount_after_vat: '+get_tax_netamount_after_vat);

					  if(get_tax_netamount_after_vat==0 || get_tax_netamount_after_vat=='NaN' || checkAll || diffamount>5){
 myJSFunctionConsoleLog("cal group tax");
						  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
						  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
						  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
					  }

				  }else{
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
				  }

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("pay_amount", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("pay_status", itemName, grid, row, 0);
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_base", itemName, grid, row, vat_base);

				  $netamount_after_vat$ = netamount_after_forset;

			 }else if (($vat_type$)=="1"){

				  var $netamount_after_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0)-($previous_discount_amount$*1.0));
				  var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;
				  vat_base = $netamount_after_vat$; 

				  var $vat_amount$ = 0;
				  if (($vat_type$)!="0") {

					if (($vat_value$).indexOf("%")<0) {
						$vat_amount$ = ($vat_value$*1.0);
					} else {
						$vat_amount$ = ((($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0))*((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)/(100+((($vat_value$).substr(0,($vat_value$).indexOf("%")))*1.0)));
					}
				  }

				  if($vat_amount$==0){
					vat_base = 0;
				  }

				  var vat_amount_forset = $vat_amount$ + $adjust_vat$;
				  var $netamount_before_vat$ = $netamount_after_vat$ - $vat_amount$;
				  var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

				  //Extend Field
				  var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0));
				  //CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_extra_discount", itemName, grid, row, $netamount_before_extra_discount$);

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));

				  if (txType=='PTX'){

					  //check
					   var checkAll = false;
					   var getnumber_check =  getRoundNumMAT("",CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_after_vat", itemName, grid, row)*1.0,5);
					   var pos = String(getnumber_check).indexOf(".");
					   var t_getnumber_check = (getnumber_check+"").substring(pos+3);

					   if(Number(t_getnumber_check)*1==0 || pos<0) {
							 getnumber_check = getRoundNumMAT("",CALCULATE_STANDARD_GETVALUEITEM("tax_vat_amount", itemName, grid, row)*1.0,5);
							 pos = String(getnumber_check).indexOf(".");
							 t_getnumber_check = (getnumber_check+"").substring(pos+3);
							 if(Number(t_getnumber_check)*1==0 || pos<0) {
								getnumber_check = getRoundNumMAT("",CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_before_vat", itemName, grid, row)*1.0,5);
								pos = String(getnumber_check).indexOf(".");
								t_getnumber_check = (getnumber_check+"").substring(pos+3);
								if(Number(t_getnumber_check)*1==0 || pos<0) {
									//do not thing
								}else{
									checkAll = true;
								}
						     }else{
								 checkAll = true;
							 }
					   }else{
						   checkAll = true;
					   }
					   //end check

					  var get_tax_netamount_after_vat = CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_after_vat", itemName, grid, row)*1.0;
					  var get_tax_netamount_bf_vat = CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_before_vat", itemName, grid, row)*1.0;
					  var get_amount = CALCULATE_STANDARD_GETVALUEITEM("netamount_after_vat", itemName, grid, row)*1.0;
					  var diffamount = get_tax_netamount_after_vat-get_amount;
					  if(diffamount<0){
						  diffamount = diffamount* -1;
					  }

					  
					 //if(get_tax_netamount_after_vat==0 || get_tax_netamount_after_vat==get_netamount_after_vat || get_tax_netamount_after_vat=='NaN' || diffamount>5){
					 if(get_tax_netamount_after_vat==0 || get_tax_netamount_after_vat=='NaN' || checkAll || diffamount>5){
						  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
						  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
						  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
					  }

				  }else{
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
				  }

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("pay_amount", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("pay_status", itemName, grid, row, 0);
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_base", itemName, grid, row, vat_base);
				  $netamount_after_vat$ = netamount_after_forset;

			 }else{
				
				   var $netamount_before_vat$ = (($amount$*1.0)-($discount_amount$*1.0)-($extra_discount_amount$*1.0));
				   var netamount_before_forset = $netamount_before_vat$ + $adjust_before_vat$;

				   	//Extend Field
				    var $netamount_before_extra_discount$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$)+($extra_discount_amount$*1.0));
				    //CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_extra_discount", itemName, grid, row, $netamount_before_extra_discount$);

				    var $vat_amount$ = 0;
					var vat_amount_forset = $vat_amount$ + $adjust_vat$;

					var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));
					var netamount_after_forset = $netamount_after_vat$ + $adjust_after_vat$;

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));

				  if (txType=='PTX'){

					  //check
					   var checkAll = false;
					   var getnumber_check =  getRoundNumMAT("",CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_after_vat", itemName, grid, row)*1.0,5);
					   var pos = String(getnumber_check).indexOf(".");
					   var t_getnumber_check = (getnumber_check+"").substring(pos+3);

					   if(Number(t_getnumber_check)*1==0 || pos<0) {
							 getnumber_check = getRoundNumMAT("",CALCULATE_STANDARD_GETVALUEITEM("tax_vat_amount", itemName, grid, row)*1.0,5);
							 pos = String(getnumber_check).indexOf(".");
							 t_getnumber_check = (getnumber_check+"").substring(pos+3);
							 if(Number(t_getnumber_check)*1==0 || pos<0) {
								getnumber_check = getRoundNumMAT("",CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_before_vat", itemName, grid, row)*1.0,5);
								pos = String(getnumber_check).indexOf(".");
								t_getnumber_check = (getnumber_check+"").substring(pos+3);
								if(Number(t_getnumber_check)*1==0 || pos<0) {
									//do not thing
								}else{
									checkAll = true;
								}
						     }else{
								 checkAll = true;
							 }
					   }else{
						   checkAll = true;
					   }
					   //end check

					  var get_tax_netamount_after_vat = CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_after_vat", itemName, grid, row)*1.0;
					  var get_tax_netamount_bf_vat = CALCULATE_STANDARD_GETVALUEITEM("tax_netamount_before_vat", itemName, grid, row)*1.0;
					  var get_amount = CALCULATE_STANDARD_GETVALUEITEM("netamount_before_vat", itemName, grid, row)*1.0;
					  var diffamount = get_tax_netamount_bf_vat-get_amount;
					  if(diffamount<0){
						  diffamount = diffamount* -1;
					  }
					  if(get_tax_netamount_after_vat==0 || get_tax_netamount_after_vat=='NaN' || checkAll || diffamount>5){
						  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
						  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
					      CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
					  }

				  }else{
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_vat_amount", itemName, grid, row, getRoundNumMAT("",vat_amount_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_before_vat", itemName, grid, row, getRoundNumMAT("",netamount_before_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("tax_netamount_after_vat", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
				  }

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("pay_amount", itemName, grid, row, getRoundNumMAT("",netamount_after_forset,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("pay_status", itemName, grid, row, 0);
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_base", itemName, grid, row, 0);
				  $netamount_after_vat$ = netamount_after_forset;
			}

	  return $netamount_after_vat$;
	 } catch( error ) {
		myJSFunctionConsoleError(error);
	 }
	 return 0.00;
}


function CALCULATE_STANDARD_FIELD_ITEM_PVPayment( aItemName ) {
	//alert('CALCULATE_STANDARD_FIELD_ITEM_PVPayment_1()');
	 try {
			  var itemName = "DeleteItemForm"+aItemName;
			  var grid = nitobi.getComponent( itemName );
			  var row = grid.getSelectedRow();
			  var h_currencyCode = getValueMAT('updateMaster', 'currencyCode');
			  
			  var exchange_rate = 0;
			  var currencyCode = CALCULATE_STANDARD_GETVALUEITEM("currencyCode", itemName, grid, row);
			  var amount = CALCULATE_STANDARD_GETVALUEITEM("amount", itemName, grid, row)*1.0;

			  if( h_currencyCode==currencyCode ) {
				  exchange_rate = 1;
				  var o_medium_amount = CALCULATE_STANDARD_GETVALUEITEM("medium_amount", itemName, grid, row)*1.0;
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("exchange_rate", itemName, grid, row, getRoundNumMAT("",exchange_rate,5));
				  //CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("amount", itemName, grid, row, getRoundNumMAT("",o_medium_amount,5));
			  }else{
				  exchange_rate = CALCULATE_STANDARD_GETVALUEITEM("exchange_rate", itemName, grid, row)*1.0;
			  }

			  var medium_amount = CALCULATE_STANDARD_NOT_ROUND((exchange_rate*1.0)*(amount*1.0));
			  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("medium_amount", itemName, grid, row, getRoundNumMAT("",medium_amount,5));

	 } catch( error ) {
		myJSFunctionConsoleError(error);
	 }
}

function CALCULATE_STANDARD_FIELD_ITEM_RVPayment( aItemName ) {
	//alert('CALCULATE_STANDARD_FIELD_ITEM_RVPayment()');
	 try {
			  var itemName = "DeleteItemForm"+aItemName;
			  var grid = nitobi.getComponent( itemName );
			  var row = grid.getSelectedRow();
			  var h_currencyCode = getValueMAT('updateMaster', 'currencyCode');
			  
			  var exchange_rate = 0;
			  var currencyCode = CALCULATE_STANDARD_GETVALUEITEM("currencyCode", itemName, grid, row);
			  var amount = CALCULATE_STANDARD_GETVALUEITEM("amount", itemName, grid, row)*1.0;

			  if( h_currencyCode==currencyCode ) {
				  exchange_rate = 1;
				  var o_medium_amount = CALCULATE_STANDARD_GETVALUEITEM("medium_amount", itemName, grid, row)*1.0;
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("exchange_rate", itemName, grid, row, getRoundNumMAT("",exchange_rate,5));
				  //CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("amount", itemName, grid, row, getRoundNumMAT("",o_medium_amount,5));
			  }else{
				  exchange_rate = CALCULATE_STANDARD_GETVALUEITEM("exchange_rate", itemName, grid, row)*1.0;
			  }

			  var medium_amount = CALCULATE_STANDARD_NOT_ROUND((exchange_rate*1.0)*(amount*1.0));
			  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("medium_amount", itemName, grid, row, getRoundNumMAT("",medium_amount,5));

	 } catch( error ) {
		myJSFunctionConsoleError(error);
	 }
}

//prae edit 12/10/2018

function CALCULATE_STANDARD_FIELD_EXPENDITEM( aItemName, aP1, aP2, aP3 ) {
	myJSFunctionConsoleLog('CALCULATE_STANDARD_FIELD_EXPENDITEM()');
	 try {
	  if(true){
			  var itemName = "DeleteItemForm"+aItemName;
			  var grid = nitobi.getComponent( itemName );
			  var row = grid.getSelectedRow();  

			  var $amount$ = CALCULATE_STANDARD_GETVALUEITEM("amount", itemName, grid, row); 
		myJSFunctionConsoleLog("amount=" + $amount$);
			  
			  var $vat_type$ = _custInf_GetValueItem( itemName, "vat_type", row);
			  var $vat_rate$ = _custInf_GetValueItem( itemName, "vat_rate", row);
			  $vat_rate$ = $vat_rate$+".00%";
		myJSFunctionConsoleLog("$vat_type$=" + $vat_type$);

			 if (($vat_type$)=="2"){
				 var $netamount_before_vat$ = ($amount$*1.0);

				  var $vat_amount$ = 0;
				  if (($vat_type$)!="0") {

					if (($vat_rate$).indexOf("%")<0) {
						$vat_amount$ = ($vat_rate$*1.0);
					} else {
						$vat_amount$ = (($amount$*1.0)*((($vat_rate$).substr(0,($vat_rate$).indexOf("%")))*0.01));
					}
				  }

				  var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",$vat_amount$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",$netamount_before_vat$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",$netamount_after_vat$,5));

			 }else if (($vat_type$)=="1"){

				  var $netamount_after_vat$ = ($amount$*1.0);

				  var $vat_amount$ = 0;
				  if (($vat_type$)!="0") {

					if (($vat_rate$).indexOf("%")<0) {
						$vat_amount$ = ($vat_rate$*1.0);
					} else {
							$vat_amount$ = (($amount$*1.0)*((($vat_rate$).substr(0,($vat_rate$).indexOf("%")))*1.0)/(100+((($vat_rate$).substr(0,($vat_rate$).indexOf("%")))*1.0)));
					}
				  }

				  var $netamount_before_vat$ = $netamount_after_vat$ - $vat_amount$;

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",$vat_amount$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",$netamount_before_vat$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",$netamount_after_vat$,5));

			 }else{
				
				   var $netamount_before_vat$ = ($amount$*1.0);
				   var $vat_amount$ = 0;
				   var $netamount_after_vat$ = CALCULATE_STANDARD_NOT_ROUND(($netamount_before_vat$*1.0)+($vat_amount$*1.0));

				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("vat_amount", itemName, grid, row, getRoundNumMAT("",$vat_amount$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_before_vat", itemName, grid, row, getRoundNumMAT("",$netamount_before_vat$,5));
				  CALCULATE_STANDARD_SETVALUEITEM_NOTCAL("netamount_after_vat", itemName, grid, row, getRoundNumMAT("",$netamount_after_vat$,5));
			 }

			  return $netamount_after_vat$;
	  }
	 } catch( error ) {
		myJSFunctionConsoleError(error);
	 }
	 return 0.00;
}

//alert number >2digit

function ALERT_STANDARD_NUMBER_DIGIT() {
	myJSFunctionConsoleLog('ALERT_STANDARD_NUMBER_DIGIT()');
	 try {
			 var init_type = getValueMAT('updateMaster', 'init_type');
			 var itemName = "DeleteItemFormMaterialItem";
			 var grid = nitobi.getComponent( itemName );
			 var row = grid.getSelectedRow();  
			 var $price_per$ = CALCULATE_STANDARD_GETVALUEITEM("price_per_unit", itemName, grid, row);
myJSFunctionConsoleLog("$price_per$: "+$price_per$);
			 if($price_per$>0 && init_type=='N'){
				 $price_per$ = getRoundNumMAT("",$price_per$,5);
				 var f_2digit = $price_per$ * 100;
				 f_2digit = getRoundNumMAT("",f_2digit,5);

				 var f_2digit_str = f_2digit.toString();
				 if(f_2digit_str.indexOf(".")==(-1)){ f_2digit_str = f_2digit_str+".00000"; }
				 var str_after = f_2digit_str.substring((f_2digit_str.indexOf("."))+1);
				 var dou_after = str_after*1.0;

				 if(dou_after>0){
					showErrorMessagePage( "/*nt-all-check-digits*/" );
				 }

				 /*f_2digit = getRoundNumMAT("",f_2digit,2);
				 var f_upper_2digit = Math.floor(f_2digit);

				 if((f_2digit/f_upper_2digit)>1){
					 myJSFunctionConsoleLog("pppppp: "+(f_2digit/f_upper_2digit));
					showErrorMessagePage( "/*nt-all-check-digits" );
				 }*/
			 }
	 } catch( error ) {
			myJSFunctionConsoleError(error);
			alert("error ALERT_STANDARD_NUMBER_DIGIT");
	 }
	 return 0.00;
}

function CLEAR_ADJUST_VAT() {
	myJSFunctionConsoleLog("CLEAR_ADJUST_VAT Begin");
	CLEAR_ADJUST_VAT_STANDARD("DeleteItemFormMaterialItem");
	myJSFunctionConsoleLog("CLEAR_ADJUST_VAT End");
}

function CLEAR_ADJUST_VAT_FI() {
	myJSFunctionConsoleLog("CLEAR_ADJUST_VAT_FI Begin");
	CLEAR_ADJUST_VAT_STANDARD("DeleteItemFormMaterialItem");
	CLEAR_ADJUST_VAT_STANDARD("DeleteItemFormReferenceItem");
	myJSFunctionConsoleLog("CLEAR_ADJUST_VAT_FI End");
}

function CALCULATE_ADJUST_VAT() {
	var itemName = "DeleteItemFormMaterialItem";
	myJSFunctionConsoleLog("CALCULATE_ADJUST_VAT Begin");
	CALCULATE_ADJUST_VAT_STANDARD(itemName);
	myJSFunctionConsoleLog("CALCULATE_ADJUST_VAT success");
}

function CALCULATE_ADJUST_VAT_FI() {
	var itemName = "DeleteItemFormMaterialItem";
	console.log("CALCULATE_ADJUST_VAT_FI Begin");
	CALCULATE_ADJUST_VAT_STANDARD(itemName);
	console.log("CALCULATE_ADJUST_VAT_FI success");
}

function CALCULATE_ADJUST_VAT_FI_REFERENCEITEM() {
	var ref_itemName = "DeleteItemFormReferenceItem";
	console.log("CALCULATE_ADJUST_VAT_REFERENCEITEM Begin");
	CALCULATE_ADJUST_VAT_STANDARD(ref_itemName);
	console.log("CALCULATE_ADJUST_VAT_REFERENCEITEM success");
}

/*
//prae edit 20/07/2018
function CALCULATE_ADJUST_VAT() {
	myJSFunctionConsoleLog('CALCULATE_ADJUST_VAT()');
	 try {
			//var vat_type = getValueMAT('updateMaster', 'vat_type');
			var $vat_type$ = getValueMAT('updateMaster', 'vat_type');
			var $amount$ = getValueMAT('updateMaster', 'amount')*1.0;
			var $init_type$ = getValueMAT('updateMaster', 'init_type');
			var $status$ = getValueMAT('updateMaster', 'status');
			var $txType$ = getValueMAT('updateMaster', 'txType');

			if($amount$>0){

				  var  new_net_before_vat = 0;
				  var  vat_base_amount_exclude = 0;
				  var  vat_base_amount_include = 0;
				  var  vat_rate = 7.00;
				  var  new_vat_amount = 0;
				  var  new_net_after_vat = 0;

				  var  diff_net_before_vat = 0;
				  var  diff_vat = 0;
				  var  diff_net_after_vat = 0;

				  var itemName = "DeleteItemFormMaterialItem";
				  var countRow = _custInf_GetRowCountItem( itemName );

				  if ($init_type$=='N'){
					  for( var z=0; z < countRow; z++ ) {
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (z), ((_custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0) - (_custInf_GetValueItem( itemName, "adjust_before_vat", z)*1.0)));
						  _custInf_SetValueItem_NotCal( itemName, 'vat_amount', (z), ((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0) - (_custInf_GetValueItem( itemName, "adjust_vat", z)*1.0)));
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (z), ((_custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0) - (_custInf_GetValueItem( itemName, "adjust_after_vat", z)*1.0)));

						  _custInf_SetValueItem_NotCal( itemName, 'adjust_before_vat', (z), 0 );
						  _custInf_SetValueItem_NotCal( itemName, 'adjust_vat', (z), 0 );
						  _custInf_SetValueItem_NotCal( itemName, 'adjust_after_vat', (z), 0 );

					  }
				  }


				  //get old header
				  var netamount_before_vat = 0;
				  var vat_amount = 0;
				  var netamount_after_vat = 0;

				  for( var z=0; z < countRow; z++ ) {
						  netamount_before_vat += _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
						  vat_amount += _custInf_GetValueItem( itemName, "vat_amount", z)*1.0;
						  netamount_after_vat += _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;

				  }


				  netamount_before_vat = getRoundNumMAT("",netamount_before_vat,5);
				  vat_amount = getRoundNumMAT("",vat_amount,5);
				  netamount_after_vat = getRoundNumMAT("",netamount_after_vat,5);

				  setValueMAT('updateMaster', 'vat_base_amount_exclude', 0);
				  setValueMAT('updateMaster', 'vat_base_amount_include', 0);


				  var vat_base_amount = 0.0;
				  var check_round_vat = 0;
				  if ($vat_type$=='2'){
					  
					  for( var z=0; z < countRow; z++ ) {
						  check_round_vat += _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
						  if ((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)!=0){

								try {
								   vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z)*1.0;	
								} catch( calError ) {
								   vat_base_amount += _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
								}
						  }
					  }

					  vat_base_amount_exclude = vat_base_amount;
					  if(check_round_vat==vat_base_amount){
						 vat_base_amount_exclude = getRoundNumMAT("",vat_base_amount,2);
					  }

	myJSFunctionConsoleLog("(vat_base_amount_exclude)= "+vat_base_amount_exclude);

					  setValueMAT('updateMaster', 'vat_base_amount_exclude', getRoundNumMAT("",vat_base_amount_exclude,2));

					  new_net_before_vat = getRoundNumMAT("",netamount_before_vat,2);
					  new_vat_amount = vat_base_amount_exclude * (vat_rate/100);
					  new_vat_amount = getRoundNumMAT("",new_vat_amount,2);
					  new_net_after_vat = new_net_before_vat + new_vat_amount;

				  }else{

					  for( var z=0; z < countRow; z++ ) {
						  check_round_vat += _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;
						  if ((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)!=0){
							  
								try {
								   vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z)*1.0;	
								} catch( calError ) {
								   vat_base_amount += _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;
								}
						  }
					  }

					  vat_base_amount_include = vat_base_amount;
					  if(check_round_vat==vat_base_amount){
						 vat_base_amount_include = getRoundNumMAT("",vat_base_amount,2);
					  }

myJSFunctionConsoleLog("(vat_base_amount_include)= "+vat_base_amount_include);

					  setValueMAT('updateMaster', 'vat_base_amount_include', getRoundNumMAT("",vat_base_amount_include,2));
					  
					  new_net_after_vat = getRoundNumMAT("",netamount_after_vat,2);
					  new_vat_amount = (vat_base_amount_include * vat_rate)/(100+vat_rate);
					  new_vat_amount = getRoundNumMAT("",new_vat_amount,2);
					  new_net_before_vat = new_net_after_vat - new_vat_amount;

				  }
myJSFunctionConsoleLog("(new_vat_amount ppppppp)= "+new_vat_amount);


				  setValueMAT('updateMaster', 'netamount_before_vat', new_net_before_vat);
				  setValueMAT('updateMaster', 'vat_amount', new_vat_amount);
				  setValueMAT('updateMaster', 'netamount_after_vat', new_net_after_vat);

				  diff_net_before_vat = getRoundNumMAT("",(new_net_before_vat - netamount_before_vat),5);
				  diff_vat = getRoundNumMAT("",(new_vat_amount - vat_amount),5);
				  diff_net_after_vat = getRoundNumMAT("",(new_net_after_vat - netamount_after_vat),5);


				  var count_forSet = 0;
				  for( var z=countRow-1; z>=0; z-- ) {
					if( (_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)>0 ){
						count_forSet = z;
						break;
					}	 
				  }
myJSFunctionConsoleLog("(count_forSet ppppppp)= "+count_forSet);

				  count_forSet = count_forSet;

				  if (diff_net_before_vat!=0 || diff_vat!=0 || diff_net_after_vat!=0){
					  //set Item countRow-1 ต้องเป็นแถวที่มีภาษีด้วยจ้า

					  if ($vat_type$=='2'){
						  var getBefore = (_custInf_GetValueItem( itemName, "netamount_before_vat", (count_forSet))*1.0) + diff_net_before_vat;
						  var getAfter = (_custInf_GetValueItem( itemName, "netamount_after_vat", (count_forSet))*1.0) + diff_net_after_vat;
						  var setVat = (_custInf_GetValueItem( itemName, "vat_amount", (count_forSet))*1.0) + diff_vat;
myJSFunctionConsoleLog("(getAfter ppppppp)= "+getAfter);
myJSFunctionConsoleLog("(setVat ppppppp)= "+setVat);

						  _custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (count_forSet), getBefore );
						  _custInf_SetValueItem_NotCal( itemName, 'vat_amount', (count_forSet), setVat );
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (count_forSet), (getAfter) );

					  }else{
						  var getAfter = (_custInf_GetValueItem( itemName, "netamount_after_vat", (count_forSet))*1.0) + diff_net_after_vat;
						  var getBefore = (_custInf_GetValueItem( itemName, "netamount_before_vat", (count_forSet))*1.0) + diff_net_before_vat;
						  var setVat = (_custInf_GetValueItem( itemName, "vat_amount", (count_forSet))*1.0) + diff_vat;
myJSFunctionConsoleLog("(getBefore ppppppp)= "+getBefore);
myJSFunctionConsoleLog("(setVat ppppppp)= "+setVat);

						  _custInf_SetValueItem_NotCal( itemName, 'vat_amount', (count_forSet), setVat );
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (count_forSet), getBefore );
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (count_forSet), (getAfter) );

					  }
					 
					var setdiff_before = 0;
					var setDiff_vat = 0;
					var setDiff_after = 0;
myJSFunctionConsoleLog("(diff_net_before_vat)= "+diff_net_before_vat);
myJSFunctionConsoleLog("(diff_vat)= "+diff_vat);
myJSFunctionConsoleLog("(diff_net_after_vat)= "+diff_net_after_vat);

						setdiff_before = (_custInf_GetValueItem( itemName, "adjust_before_vat", (count_forSet))*1.0) + diff_net_before_vat;
						setDiff_vat = (_custInf_GetValueItem( itemName, "adjust_vat", (count_forSet))*1.0) + diff_vat;
					    setDiff_after = (_custInf_GetValueItem( itemName, "adjust_after_vat", (count_forSet))*1.0) + diff_net_after_vat;
					 
					_custInf_SetValueItem_NotCal( itemName, 'adjust_before_vat', (count_forSet), setdiff_before );
					_custInf_SetValueItem_NotCal( itemName, 'adjust_vat', (count_forSet), setDiff_vat );
					_custInf_SetValueItem_NotCal( itemName, 'adjust_after_vat', (count_forSet), setDiff_after );

				  }

myJSFunctionConsoleLog("(adjust_vat)= "+diff_vat);

			}


	 }catch( error ) {
			myJSFunctionConsoleError(error);
			 alert( "error CALCULATE_ADJUST_VAT myJS");
	 }
	 return 0.00;

}
*/

function CALCULATE_SUM_MATERIALITEM_TO_HEADER_STANDARD() {
	myJSFunctionConsoleLog('CALCULATE_SUM_MATERIALITEM_TO_HEADER_STANDARD()');
	 try {
			var itemName = "DeleteItemFormMaterialItem";			
			var sum_mat_amount = 0.0;
			var sum_mat_discount_amount = 0.0;
			var sum_mat_vat_amount = 0.0;
			var sum_mat_netamount_before_vat = 0.0;
			var sum_mat_netamount_after_vat = 0.0;
			
			var countRow = _custInf_GetRowCountItem( itemName );

			for( var z=0; z < countRow; z++ ) {				
				sum_mat_amount = sum_mat_amount + (_custInf_GetValueItem( itemName, "amount", z)*1.0);
				sum_mat_discount_amount = sum_mat_discount_amount + (_custInf_GetValueItem( itemName, "discount_amount", z)*1.0);
				sum_mat_vat_amount = sum_mat_vat_amount + (_custInf_GetValueItem( itemName, "vat_amount", z)*1.0);
				sum_mat_netamount_before_vat = sum_mat_netamount_before_vat + (_custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0);
				sum_mat_netamount_after_vat = sum_mat_netamount_after_vat + (_custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0);
			}		
			setValueMAT('updateMaster', 'amount', sum_mat_amount);	
			setValueMAT('updateMaster', 'discount_amount', sum_mat_discount_amount);
			setValueMAT('updateMaster', 'vat_amount', sum_mat_vat_amount);
			setValueMAT('updateMaster', 'netamount_before_vat', sum_mat_netamount_before_vat);
			setValueMAT('updateMaster', 'netamount_after_vat', sum_mat_netamount_after_vat);
			flushAllField('updateMaster');
	 } catch( error ) {
		 myJSFunctionConsoleError(error);
		 alert("Error");
	 }
}

/*
function CALCULATE_ADJUST_VAT_FI() {
	myJSFunctionConsoleLog('CALCULATE_ADJUST_VAT_FI()');
	 try {
			//var vat_type = (getValueMAT('updateMaster', 'vat_type'));
			var $vat_type$ = getValueMAT('updateMaster', 'vat_type');
			var $amount$ = (getValueMAT('updateMaster', 'amount'))*1.0;
			var txtype = getValueMAT('updateMaster', 'txType');
			var init_type = getValueMAT('updateMaster', 'init_type');

			var itemName = "DeleteItemFormMaterialItem";
			var countRow = _custInf_GetRowCountItem( itemName );

			//var ref_itemName = "DeleteItemFormReferenceItem";
			//var ref_countRow = _custInf_GetRowCountItem( ref_itemName );

			if (init_type=='N'){

					  for( var z=0; z < countRow; z++ ) {
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (z), ((_custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0) - (_custInf_GetValueItem( itemName, "adjust_before_vat", z)*1.0)));
						  _custInf_SetValueItem_NotCal( itemName, 'vat_amount', (z), ((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0) - (_custInf_GetValueItem( itemName, "adjust_vat", z)*1.0)));
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (z), ((_custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0) - (_custInf_GetValueItem( itemName, "adjust_after_vat", z)*1.0)));

						  _custInf_SetValueItem_NotCal( itemName, 'adjust_before_vat', (z), 0 );
						  _custInf_SetValueItem_NotCal( itemName, 'adjust_vat', (z), 0 );
						  _custInf_SetValueItem_NotCal( itemName, 'adjust_after_vat', (z), 0 );

					  }
			}

			if($amount$>0){

				  var  new_net_before_vat = 0;
				  var  vat_base_amount_exclude = 0;
				  var  vat_base_amount_include = 0;
				  var  vat_rate = 7.00;
				  var  new_vat_amount = 0;
				  var  new_net_after_vat = 0;

				  var  diff_net_before_vat = 0;
				  var  diff_vat = 0;
				  var  diff_net_after_vat = 0;

				  var adjust_before_vat = 0;
				  var adjust_vat = 0;
				  var adjust_after_vat = 0;

				  //var countRef_forSet = 0;

				  if(txtype.startsWith("AP3") || txtype.startsWith("AP4") || txtype.startsWith("AP5") || txtype.startsWith("AP6") || txtype.startsWith("AP7")){
					  adjust_before_vat = (getValueMAT('updateMaster', 'adjust_before_vat'))*1.0;
					  adjust_vat = (getValueMAT('updateMaster', 'adjust_vat'))*1.0;
					  adjust_after_vat = (getValueMAT('updateMaster', 'adjust_after_vat'))*1.0;
				  }
myJSFunctionConsoleLog("(--pppppppppppppp)= "+adjust_before_vat+"===="+adjust_vat+"==="+adjust_after_vat);



				  var inv_itemName = "DeleteItemFormInvoiceItem";
				  var inv_countRow = _custInf_GetRowCountItem( inv_itemName );

				  //get old header
				  var netamount_before_vat = 0;
				  var vat_amount = 0;
				  var netamount_after_vat = 0;

				   for( var z=0; z < countRow; z++ ) {
						  netamount_before_vat += _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
						  vat_amount += _custInf_GetValueItem( itemName, "vat_amount", z)*1.0;
						  netamount_after_vat += _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;

				  }

				  netamount_before_vat = getRoundNumMAT("",netamount_before_vat,5);
				  vat_amount = getRoundNumMAT("",vat_amount,5);
				  netamount_after_vat = getRoundNumMAT("",netamount_after_vat,5);

myJSFunctionConsoleLog("(--netamount_before_vat)= "+netamount_before_vat);
myJSFunctionConsoleLog("(--vat_amount)= "+vat_amount);
myJSFunctionConsoleLog("(--netamount_after_vat)= "+netamount_after_vat);
				  setValueMAT('updateMaster', 'vat_base_amount_exclude', 0);
				  setValueMAT('updateMaster', 'vat_base_amount_include', 0);

				  var vat_base_amount = 0.0;
				  var check_round_vat = 0;
				  if ($vat_type$=='2'){

					  for( var z=0; z < countRow; z++ ) {
						  check_round_vat += _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
						  if ((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)!=0){
							   //vat_base_amount += _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
							   vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z)*1.0;
						  }
					  }

					  vat_base_amount_exclude = vat_base_amount;
					  if(check_round_vat==vat_base_amount){
						 vat_base_amount_exclude = getRoundNumMAT("",vat_base_amount,2);
					  }

	myJSFunctionConsoleLog("(vat_base_amount_exclude)= "+vat_base_amount_exclude);

					  setValueMAT('updateMaster', 'vat_base_amount_exclude', getRoundNumMAT("",vat_base_amount_exclude,2));

					  new_net_before_vat = getRoundNumMAT("",netamount_before_vat,2);
					  new_vat_amount = vat_base_amount_exclude * (vat_rate/100);
					  new_vat_amount = getRoundNumMAT("",new_vat_amount,2);
					  new_net_after_vat = new_net_before_vat + new_vat_amount;
myJSFunctionConsoleLog("(--new_vat_amount)= "+new_vat_amount);

				  }else{

					  for( var z=0; z < countRow; z++ ) {
						  check_round_vat += _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;
						  if ((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)!=0){
							   //vat_base_amount += _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;
							   vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z)*1.0;

						  }
					  }

					  vat_base_amount_include = vat_base_amount;
					  if(check_round_vat==vat_base_amount){
						 vat_base_amount_include = getRoundNumMAT("",vat_base_amount,2);
					  }

myJSFunctionConsoleLog("(vat_base_amount_include)= "+vat_base_amount_include);

					  setValueMAT('updateMaster', 'vat_base_amount_include', getRoundNumMAT("",vat_base_amount_include,2));

					  new_net_after_vat = getRoundNumMAT("",netamount_after_vat,2);
					  new_vat_amount = (vat_base_amount_include * vat_rate)/(100+vat_rate);
					  new_vat_amount = getRoundNumMAT("",new_vat_amount,2);
					  new_net_before_vat = new_net_after_vat - new_vat_amount;
myJSFunctionConsoleLog("(--new_vat_amount)= "+new_vat_amount);

				  }

				  setValueMAT('updateMaster', 'arap_netamount_before_vat', new_net_before_vat);
				  setValueMAT('updateMaster', 'arap_vat', new_vat_amount);
				  setValueMAT('updateMaster', 'arap_netamount_after_vat', new_net_after_vat);

				  if (inv_countRow>0 && (adjust_before_vat!=0 || adjust_vat!=0 || adjust_after_vat!=0)) {
					  diff_net_before_vat = adjust_before_vat;
					  diff_vat = adjust_vat;
					  diff_net_after_vat = adjust_after_vat;
				  }else{
					  diff_net_before_vat = getRoundNumMAT("",(new_net_before_vat - netamount_before_vat ),5);
					  diff_vat = getRoundNumMAT("",(new_vat_amount - vat_amount ),5);
					  diff_net_after_vat = getRoundNumMAT("",(new_net_after_vat - netamount_after_vat ),5);
				  }

myJSFunctionConsoleLog("(--diff_net_before_vat)= "+diff_net_before_vat);
myJSFunctionConsoleLog("(--diff_vat)= "+diff_vat);
myJSFunctionConsoleLog("(--diff_net_after_vat)= "+diff_net_after_vat);

				  var count_forSet = 0;
				  for( var z=countRow-1; z>=0; z-- ) {
					if( (_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)>0 ){
						count_forSet = z;
						break;
					}	 
				  }

				  count_forSet = count_forSet;
myJSFunctionConsoleLog("(count_forSet)= "+count_forSet);

				  if (inv_countRow>0 && (adjust_before_vat!=0 || adjust_vat!=0 || adjust_after_vat!=0 || diff_net_before_vat!=0 || diff_vat!=0 || diff_net_after_vat!=0)) {
	myJSFunctionConsoleLog("(inv>0 และมีผลต่าง)= ");


						   if ($vat_type$=='2'){
							 var getBefore = (_custInf_GetValueItem( itemName, "netamount_before_vat", (count_forSet))*1.0) + diff_net_before_vat;
							  var getAfter = (_custInf_GetValueItem( itemName, "netamount_after_vat", (count_forSet))*1.0) + diff_net_after_vat;
							  var setVat = (_custInf_GetValueItem( itemName, "vat_amount", (count_forSet))*1.0) + diff_vat;

							  getAfter = getRoundNumMAT("",getAfter,5);
							  setVat= getRoundNumMAT("",setVat,5);
							  getBefore = getRoundNumMAT("",getBefore,5);
							  
							  _custInf_SetValueItem_NotCal( itemName, 'vat_amount', (count_forSet), setVat );
							  _custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (count_forSet), (getAfter) );
							  _custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (count_forSet), getBefore );

	myJSFunctionConsoleLog("(getAfter)= "+getAfter);
	myJSFunctionConsoleLog("(setVat)= "+setVat);


						  }else{
							  var getAfter = (_custInf_GetValueItem( itemName, "netamount_after_vat", (count_forSet))*1.0) + diff_net_after_vat;
							  var getBefore = (_custInf_GetValueItem( itemName, "netamount_before_vat", (count_forSet))*1.0) + diff_net_before_vat;
							  var setVat = (_custInf_GetValueItem( itemName, "vat_amount", (count_forSet))*1.0) + diff_vat;

							  getBefore = getRoundNumMAT("",getBefore,5);
							  setVat= getRoundNumMAT("",setVat,5);
							  getAfter = getRoundNumMAT("",getAfter,5);

							  _custInf_SetValueItem_NotCal( itemName, 'vat_amount', (count_forSet), setVat );
							  _custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (count_forSet), getBefore );
							  _custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (count_forSet), (getAfter) );

	myJSFunctionConsoleLog("(getBefore)= "+getBefore);
	myJSFunctionConsoleLog("(setVat)= "+setVat);

						  }
											 
						var	setdiff_before = (_custInf_GetValueItem( itemName, "adjust_before_vat", (count_forSet))*1.0) + diff_net_before_vat;
						var	setDiff_vat = (_custInf_GetValueItem( itemName, "adjust_vat", (count_forSet))*1.0) + diff_vat;
						var	setDiff_after = (_custInf_GetValueItem( itemName, "adjust_after_vat", (count_forSet))*1.0) + diff_net_after_vat;

						_custInf_SetValueItem_NotCal( itemName, 'adjust_before_vat', (count_forSet), setdiff_before );
						_custInf_SetValueItem_NotCal( itemName, 'adjust_vat', (count_forSet), setDiff_vat );
						_custInf_SetValueItem_NotCal( itemName, 'adjust_after_vat', (count_forSet), setDiff_after );

				  }else if (inv_countRow==0 && (diff_net_before_vat!=0 || diff_vat!=0 || diff_net_after_vat!=0)){
					  //set Item countRow-1 ต้องเป็นแถวที่มีภาษีด้วยจ้า
myJSFunctionConsoleLog("(inv==0 และมีผลต่าง)= ");


					  if ($vat_type$=='2'){
						  var getAfter = (_custInf_GetValueItem( itemName, "netamount_after_vat", (count_forSet))*1.0) + diff_net_after_vat;
						  var setVat = (_custInf_GetValueItem( itemName, "vat_amount", (count_forSet))*1.0) + diff_vat;
						  var getBefore = (_custInf_GetValueItem( itemName, "netamount_before_vat", (count_forSet))*1.0) + diff_net_before_vat;

						  getAfter = getRoundNumMAT("",getAfter,5);
						  setVat= getRoundNumMAT("",setVat,5);
						  getBefore = getRoundNumMAT("",getBefore,5);

						  _custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (count_forSet), getBefore );
						  _custInf_SetValueItem_NotCal( itemName, 'vat_amount', (count_forSet), setVat );
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (count_forSet), (getAfter) );
myJSFunctionConsoleLog("(getAfter)= "+getAfter);
myJSFunctionConsoleLog("(setVat)= "+setVat);


					  }else{
						  var getAfter = (_custInf_GetValueItem( itemName, "netamount_after_vat", (count_forSet))*1.0) + diff_net_after_vat;
						  var getBefore = (_custInf_GetValueItem( itemName, "netamount_before_vat", (count_forSet))*1.0) + diff_net_before_vat;
						  var setVat = (_custInf_GetValueItem( itemName, "vat_amount", (count_forSet))*1.0) + diff_vat;

						  getBefore = getRoundNumMAT("",getBefore,5);
						  setVat= getRoundNumMAT("",setVat,5);
						  getAfter = getRoundNumMAT("",getAfter,5);
						  

						  _custInf_SetValueItem_NotCal( itemName, 'vat_amount', (count_forSet), setVat );
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (count_forSet), getBefore );
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (count_forSet), (getAfter) );

myJSFunctionConsoleLog("(getBefore)= "+getBefore);
myJSFunctionConsoleLog("(setVat)= "+setVat);

					  }
					 
					 
					var setdiff_before = (_custInf_GetValueItem( itemName, "adjust_before_vat", (count_forSet))*1.0) + diff_net_before_vat;
					var setDiff_vat = (_custInf_GetValueItem( itemName, "adjust_vat", (count_forSet))*1.0) + diff_vat;
					var setDiff_after = (_custInf_GetValueItem( itemName, "adjust_after_vat", (count_forSet))*1.0) + diff_net_after_vat;
					 
					_custInf_SetValueItem_NotCal( itemName, 'adjust_before_vat', (count_forSet), setdiff_before );
					_custInf_SetValueItem_NotCal( itemName, 'adjust_vat', (count_forSet), setDiff_vat );
					_custInf_SetValueItem_NotCal( itemName, 'adjust_after_vat', (count_forSet), setDiff_after );

				 }


				//DEPOSIT_BEFORE_VAT,DEPOSIT_VAT,DEPOSIT_AFTER_VAT 
				var deposit_before = (getValueMAT('updateMaster', 'deposit_before_vat'))*1.0;
				var deposit_vat = (getValueMAT('updateMaster', 'deposit_vat'))*1.0;
				var deposit_after = (getValueMAT('updateMaster', 'deposit_after_vat'))*1.0;
				deposit_before = getRoundNumMAT("",deposit_before,2);
				deposit_vat = getRoundNumMAT("",deposit_vat,2);
				deposit_after = getRoundNumMAT("",deposit_after,2);

				var set_before1 = new_net_before_vat - deposit_before;
				var set_vat1 = new_vat_amount - deposit_vat;
				var set_after1 = new_net_after_vat-deposit_after;

				if(deposit_after==(getRoundNumMAT("",new_net_after_vat,2)) && (set_vat1>0)){
					set_before1 = 0;
					set_vat1 = 0;
					set_after1 = 0;

				}

				setValueMAT('updateMaster', 'deposit_before_vat', (deposit_before));
				setValueMAT('updateMaster', 'deposit_vat', (deposit_vat));
				setValueMAT('updateMaster', 'deposit_after_vat', (deposit_after));

				setValueMAT('updateMaster', 'netamount_before_vat', (set_before1));
				setValueMAT('updateMaster', 'vat_amount', (set_vat1));
				setValueMAT('updateMaster', 'netamount_after_vat', (set_after1));
myJSFunctionConsoleLog("(netamount_before_vat)= "+(set_before1));
myJSFunctionConsoleLog("(vat_amount)= "+(set_vat1));
myJSFunctionConsoleLog("(netamount_after_vat)= "+(set_after1));

			}


	 }catch( error ) {
			myJSFunctionConsoleError(error);
			 alert( "error CALCULATE_ADJUST_VAT myJS");
	 }
	 return 0.00;

}
*/

/*
function CALCULATE_ADJUST_VAT_FI_REFERENCEITEM() {
	 try {

			var $vat_type$ = getValueMAT('updateMaster', 'vat_type');
			var txtype = getValueMAT('updateMaster', 'txType');
			var extra_discount_amount = (getValueMAT('updateMaster', 'extra_discount_amount'))*1.0;
			var h_after = (getValueMAT('updateMaster', 'netamount_after_vat'))*1.0;
myJSFunctionConsoleLog( "CALCULATE_ADJUST_VAT_FI_REFERENCEITEM h_after:"+h_after);

			var ref_itemName = "DeleteItemFormReferenceItem";
			var ref_countRow = _custInf_GetRowCountItem( ref_itemName );

		    var grid = nitobi.getComponent( ref_itemName );
			var ref_sum_after = CALCULATE_STANDARD_GETSUMVALUEITEM("netamount_after_vat", ref_itemName, grid);
myJSFunctionConsoleLog( "CALCULATE_ADJUST_VAT_FI_REFERENCEITEM ref_sum_after:"+ref_sum_after);

			if(ref_countRow>0 && (extra_discount_amount>0 || (ref_sum_after*1.0)!=h_after)){
				
				  var  new_net_before_vat = (getValueMAT('updateMaster', 'netamount_before_vat'))*1.0;
				  var  new_vat_amount = (getValueMAT('updateMaster', 'vat_amount'))*1.0;
				  var  new_net_after_vat = (getValueMAT('updateMaster', 'netamount_after_vat'))*1.0;
myJSFunctionConsoleLog( "CALCULATE_ADJUST_VAT_FI_REFERENCEITEM new_net_after_vat:"+new_net_after_vat);

				  //get old header
				  var ref_netamount_before_vat = CALCULATE_STANDARD_GETSUMVALUEITEM("netamount_before_vat", ref_itemName, grid);
				  var ref_vat_amount = CALCULATE_STANDARD_GETSUMVALUEITEM("vat_amount", ref_itemName, grid);
				  var ref_netamount_after_vat = CALCULATE_STANDARD_GETSUMVALUEITEM("netamount_after_vat", ref_itemName, grid);

				  var  diff_net_before_vat = new_net_before_vat - (ref_netamount_before_vat*1.0);
				  var  diff_vat = new_vat_amount - (ref_vat_amount*1.0);
				  var  diff_net_after_vat = new_net_after_vat - (ref_netamount_after_vat*1.0);

				  var countRef_forSet = 0;
				  for( var z=ref_countRow-1; z>=0; z-- ) {
					if( (_custInf_GetValueItem( ref_itemName, "vat_amount", z)*1.0)>0 ){
						countRef_forSet = z;
						break;
					}	 
				  }
myJSFunctionConsoleLog( "CALCULATE_ADJUST_VAT_FI_REFERENCEITEM countRef_forSet:"+countRef_forSet);

				  if(diff_net_before_vat!=0 || diff_vat!=0 || diff_net_after_vat!=0){
myJSFunctionConsoleLog( "CALCULATE_ADJUST_VAT_FI_REFERENCEITEM diff_net_after_vat:"+diff_net_after_vat);

					  var getAfter = (_custInf_GetValueItem( ref_itemName, "netamount_after_vat", (countRef_forSet))*1.0) + diff_net_after_vat;
					  var getBefore = (_custInf_GetValueItem( ref_itemName, "netamount_before_vat", (countRef_forSet))*1.0) + diff_net_before_vat;
					  var setVat = (_custInf_GetValueItem( ref_itemName, "vat_amount", (countRef_forSet))*1.0) + diff_vat;

					  getBefore = getRoundNumMAT("",getBefore,5);
				      setVat= getRoundNumMAT("",setVat,5);
					  getAfter = getRoundNumMAT("",getAfter,5);
						  

					  _custInf_SetValueItem_NotCal( ref_itemName, 'vat_amount', (countRef_forSet), setVat );
					  _custInf_SetValueItem_NotCal( ref_itemName, 'netamount_before_vat', (countRef_forSet), getBefore );
					  _custInf_SetValueItem_NotCal( ref_itemName, 'netamount_after_vat', (countRef_forSet), (getAfter) );

					var setdiff_before  = (_custInf_GetValueItem( ref_itemName, "adjust_before_vat", (countRef_forSet))*1.0) + diff_net_before_vat;
					var setDiff_vat = (_custInf_GetValueItem( ref_itemName, "adjust_vat", (countRef_forSet))*1.0) + diff_vat;
					var setDiff_after = (_custInf_GetValueItem( ref_itemName, "adjust_after_vat", (countRef_forSet))*1.0) + diff_net_after_vat;
					 
					_custInf_SetValueItem_NotCal( ref_itemName, 'adjust_before_vat', (countRef_forSet), setdiff_before );
					_custInf_SetValueItem_NotCal( ref_itemName, 'adjust_vat', (countRef_forSet), setDiff_vat );
					_custInf_SetValueItem_NotCal( ref_itemName, 'adjust_after_vat', (countRef_forSet), setDiff_after );

				  }

			}

	 }catch( error ) {
			 alert( "error CALCULATE_ADJUST_VAT_ref myJS");
	 }
	 return 0.00;
}
*/

function CALCULATE_ADJUST_VAT_PTX() {
	myJSFunctionConsoleLog('CALCULATE_ADJUST_VAT_PTX()');
	try{
		var txtype = getValueMAT('updateMaster', 'txType');
		var init = getValueMAT('updateMaster', 'init_type');
		var itemName = "DeleteItemFormMaterialItem";
		var countRow1 = _custInf_GetRowCountItem( itemName );

		if (init=='N' && txtype=='PTX' && countRow1==1){
			CALCULATE_ADJUST_VAT_STANDARD_TAXINVOICE(itemName);
			recal('all');
			//setValueMAT('updateMaster', 'tax_netamount_after_vat', getValueMAT('updateMaster', 'tax_netamount_after_vat')*1.0);
			//setValueMAT('updateMaster', 'pay_amount', getValueMAT('updateMaster', 'tax_netamount_after_vat')*1.0);
			//recal('all');
			//CALCULATE_ADJUST_VAT_STANDARD(itemName);
		}else{
		    CALCULATE_ADJUST_VAT_STANDARD(itemName);
		}

		//CALCULATE_ADJUST_VAT_STANDARD_TAXINVOICE(itemName);
		//set for PTX/STX
		//var countRow1 = _custInf_GetRowCountItem( itemName );
		if(txtype=='STX'){
		var get_bf = getValueMAT('updateMaster', 'netamount_before_vat')*1.0;
		var get_vat = getValueMAT('updateMaster', 'vat_amount')*1.0;
		var get_af = getValueMAT('updateMaster', 'netamount_after_vat')*1.0;
		 
		setValueMAT('updateMaster', 'tax_netamount_before_vat', get_bf);
		setValueMAT('updateMaster', 'tax_vat_amount', get_vat);
		setValueMAT('updateMaster', 'tax_netamount_after_vat', get_af);
		}

		var set_payamount = getValueMAT('updateMaster', 'tax_netamount_after_vat')*1.0;

		if(init=='N'){
			setValueMAT('updateMaster', 'pay_amount', set_payamount);
		}
		if(txtype=='STX'){
		 for( var z=0; z < countRow1; z++ ) {
			var item_bf = _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
			var item_vat = _custInf_GetValueItem( itemName, "vat_amount", z)*1.0;
			var item_after = _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;

			_custInf_SetValueItem_NotCal( itemName, 'tax_netamount_before_vat', (z), item_bf );
			_custInf_SetValueItem_NotCal( itemName, 'tax_vat_amount', (z), item_vat );
			_custInf_SetValueItem_NotCal( itemName, 'tax_netamount_after_vat', (z), (item_after) );
			_custInf_SetValueItem_NotCal( itemName, 'pay_amount', (z), (item_after) );
		 }
	    }

	}catch( error ) {
		alert( "error CALCULATE_ADJUST_VAT_PTX myJS");
	 }
		
}

/*function CALCULATE_ADJUST_VAT_PTX() {
		myJSFunctionConsoleLog('CALCULATE_ADJUST_VAT_PTX()');
	 try {
			//var vat_type = getValueMAT('updateMaster', 'vat_type');
			var $vat_type$ = getValueMAT('updateMaster', 'vat_type');
			var $amount$ = getValueMAT('updateMaster', 'tax_netamount_before_vat')*1.0;
			var init = getValueMAT('updateMaster', 'init_type');

			if($amount$>0){

				  var  new_net_before_vat = 0;
				  var  vat_base_amount_exclude = 0;
				  var  vat_base_amount_include = 0;
				  var  vat_rate = 7.00;
				  var  new_vat_amount = 0;
				  var  new_net_after_vat = 0;

				  var  diff_net_before_vat = 0;
				  var  diff_vat = 0;
				  var  diff_net_after_vat = 0;

				  var itemName = "DeleteItemFormMaterialItem";
				  var countRow = _custInf_GetRowCountItem( itemName );

				  //get old header
				  var netamount_before_vat = 0;
				  var vat_amount = 0;
				  var netamount_after_vat = 0;

				  for( var z=0; z < countRow; z++ ) {
						  netamount_before_vat += _custInf_GetValueItem( itemName, "tax_netamount_before_vat", z)*1.0;
						  vat_amount += _custInf_GetValueItem( itemName, "tax_vat_amount", z)*1.0;
						  netamount_after_vat += _custInf_GetValueItem( itemName, "tax_netamount_after_vat", z)*1.0;

				  }

				  netamount_before_vat = getRoundNumMAT("",netamount_before_vat,5);
				  vat_amount = getRoundNumMAT("",vat_amount,5);
				  netamount_after_vat = getRoundNumMAT("",netamount_after_vat,5);

				  //new_net_before_vat = getRoundNumMAT("",netamount_before_vat,2);

				  var vat_base_amount = 0.0;
				  if ($vat_type$=='2'){

					  for( var z=0; z < countRow; z++ ) {
						  if ((_custInf_GetValueItem( itemName, "tax_vat_amount", z)*1.0)!=0){
							   vat_base_amount += _custInf_GetValueItem( itemName, "tax_netamount_before_vat", z)*1.0;
						  }
					  }

					  vat_base_amount_exclude = getRoundNumMAT("",vat_base_amount,2);
myJSFunctionConsoleLog("(vat_base_amount_exclude)= "+vat_base_amount_exclude);
					  setValueMAT('updateMaster', 'vat_base_amount_exclude', vat_base_amount_exclude);

					  new_net_before_vat = getRoundNumMAT("",netamount_before_vat,2);
					  new_vat_amount = vat_base_amount_exclude * (vat_rate/100);
					  new_vat_amount = getRoundNumMAT("",new_vat_amount,2);
					  new_net_after_vat = new_net_before_vat + new_vat_amount;

				  }else{

					  for( var z=0; z < countRow; z++ ) {
						  if ((_custInf_GetValueItem( itemName, "tax_vat_amount", z)*1.0)!=0){
							   vat_base_amount += _custInf_GetValueItem( itemName, "tax_netamount_after_vat", z)*1.0;
						  }
					  }

					  vat_base_amount_include = getRoundNumMAT("",vat_base_amount,2);
myJSFunctionConsoleLog("(vat_base_amount_include)= "+vat_base_amount_include);
					  setValueMAT('updateMaster', 'vat_base_amount_include', vat_base_amount_include);

					  new_net_after_vat = getRoundNumMAT("",netamount_after_vat,2);
					  new_vat_amount = (vat_base_amount_include * vat_rate)/(100+vat_rate);
					  new_vat_amount = getRoundNumMAT("",new_vat_amount,2);
					  new_net_before_vat = new_net_after_vat - new_vat_amount;

				  }
myJSFunctionConsoleLog("(new_vat_amount ppppppp)= "+new_vat_amount);

				  //new_net_after_vat = new_net_before_vat + new_vat_amount;

				  setValueMAT('updateMaster', 'tax_netamount_before_vat', new_net_before_vat);
				  setValueMAT('updateMaster', 'tax_vat_amount', new_vat_amount);
				  setValueMAT('updateMaster', 'tax_netamount_after_vat', new_net_after_vat);
				  if(init=='N'){
					setValueMAT('updateMaster', 'pay_amount', new_net_after_vat);
				  }

				  diff_net_before_vat = getRoundNumMAT("",(new_net_before_vat - netamount_before_vat),5);
				  diff_vat = getRoundNumMAT("",(new_vat_amount - vat_amount),5);
				  diff_net_after_vat = getRoundNumMAT("",(new_net_after_vat - netamount_after_vat),5);

				  var count_forSet = 0;
				  for( var z=countRow-1; z>=0; z-- ) {
					if( (_custInf_GetValueItem( itemName, "tax_vat_amount", z)*1.0)>0 ){
						count_forSet = z;
						break;
					}	 
				  }
myJSFunctionConsoleLog("(count_forSet ppppppp)= "+count_forSet);

				  count_forSet = count_forSet;
myJSFunctionConsoleLog("(diff_vat ppppppp)= "+diff_vat);
				  if (diff_net_before_vat!=0 || diff_vat!=0 || diff_net_after_vat!=0){
					  //set Item countRow-1 ต้องเป็นแถวที่มีภาษีด้วยจ้า

					  if ($vat_type$=='2'){
						  var getBefore = (_custInf_GetValueItem( itemName, "tax_netamount_before_vat", (count_forSet))*1.0) + diff_net_before_vat;
						  var getAfter = (_custInf_GetValueItem( itemName, "tax_netamount_after_vat", (count_forSet))*1.0) + diff_net_after_vat;
						  var setVat = (_custInf_GetValueItem( itemName, "tax_vat_amount", (count_forSet))*1.0) + diff_vat;

						  _custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (count_forSet), getBefore );
						  _custInf_SetValueItem_NotCal( itemName, 'tax_netamount_before_vat', (count_forSet), getBefore );
						  _custInf_SetValueItem_NotCal( itemName, 'vat_amount', (count_forSet), setVat );
						  _custInf_SetValueItem_NotCal( itemName, 'tax_vat_amount', (count_forSet), setVat );
						  _custInf_SetValueItem_NotCal( itemName, 'tax_netamount_after_vat', (count_forSet), (getAfter) );
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (count_forSet), (getAfter) );
						  _custInf_SetValueItem_NotCal( itemName, 'pay_amount', (count_forSet), (getAfter) );

					  }else{

						  var getBefore = (_custInf_GetValueItem( itemName, "tax_netamount_before_vat", (count_forSet))*1.0) + diff_net_before_vat;
						  var setVat = (_custInf_GetValueItem( itemName, "tax_vat_amount", (count_forSet))*1.0) + diff_vat;
						  var getAfter = (_custInf_GetValueItem( itemName, "tax_netamount_after_vat", (count_forSet))*1.0) + diff_net_after_vat;

						  _custInf_SetValueItem_NotCal( itemName, 'tax_vat_amount', (count_forSet), setVat );
						  _custInf_SetValueItem_NotCal( itemName, 'tax_netamount_before_vat', (count_forSet), getBefore );
						  _custInf_SetValueItem_NotCal( itemName, 'tax_netamount_after_vat', (count_forSet), (getAfter) );
						  _custInf_SetValueItem_NotCal( itemName, 'vat_amount', (count_forSet), setVat );
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (count_forSet), getBefore );
						  _custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (count_forSet), (getAfter) );
						  _custInf_SetValueItem_NotCal( itemName, 'pay_amount', (count_forSet), (getAfter) );

					  }
					 
					_custInf_SetValueItem_NotCal( itemName, 'adjust_before_vat', (count_forSet), diff_net_before_vat );
					_custInf_SetValueItem_NotCal( itemName, 'adjust_vat', (count_forSet), diff_vat );
					_custInf_SetValueItem_NotCal( itemName, 'adjust_after_vat', (count_forSet), diff_net_after_vat );
				  }
myJSFunctionConsoleLog("(adjust_vat)= "+diff_vat);

			}

	 }catch( error ) {
				myJSFunctionConsoleError(error);
			 alert( "error CALCULATE_ADJUST_VAT myJS");
	 }
	 return 0.00;

}*/

function CALCULATE_STANDARD_EXTRA_DISCOUNT(){
	var itemName = "DeleteItemFormMaterialItem";
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT Begin");
	CALCULATE_STANDARD_EXTRA_DISCOUNT_STANDARD(itemName);
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT success");
}

function CALCULATE_STANDARD_EXTRA_DISCOUNT_MM(){
	var itemName = "DeleteItemFormMaterialItem";
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT_MM Begin");
	CALCULATE_STANDARD_EXTRA_DISCOUNT_STANDARD(itemName);
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT_MM success");
}

//prae19052020
function CHECKANDSET_ADDREFITEM(){
	myJSFunctionConsoleLog("myJSFunction checkandset_AddRefItem Begin");

	var txtype = getValueMAT('updateMaster', 'txType');
	var init_type = getValueMAT('updateMaster', 'init_type');
	var itemName = "DeleteItemFormMaterialItem";
	var countRow = _custInf_GetRowCountItem( itemName );
	var ref_itemName = "DeleteItemFormReferenceItem";

	//clear reference Add
	var ref_countRow2 = _custInf_GetRowCountItem( ref_itemName );
	if(ref_countRow2>0 && init_type=='Y'){
		
		var colidx = getItemCellColumnIndex( ref_itemName, "flow_refdocno" );
		for( var y=ref_countRow2; y>=0; y-- ){
			if(_custInf_GetValueItemByColIdx(ref_itemName, colidx, y) =='' ){
				myJSFunctionConsoleLog("clear ref: "+y);
				deleteRowByIndex(ref_itemName, y);
			}
		}
		/*for( var y=ref_countRow2; y>=0; y-- ){
			if(_custInf_GetValueItem( ref_itemName, "flow_refdocno", y)==''){
				myJSFunctionConsoleLog("clear ref: "+y);
				deleteRowByIndex(ref_itemName, y);
			}
		}*/


		var ref_countRow = _custInf_GetRowCountItem( ref_itemName );
		for( var y=0; y<ref_countRow; y++ ){
			_custInf_SetValueItem_NotCal( ref_itemName, "extra_discount_amount", y, 0);
			_custInf_SetValueItem_NotCal( ref_itemName, "extra_discount_per_unit", y, 0);
			_custInf_SetValueItem_NotCal( ref_itemName, "adjust_amount", y, 0);
		}
		//CALCULATE_STANDARD_FIELD_REFERENCEITEM(ref_itemName);
		//end clear reference Add

		var row_set = ref_countRow;
		var colidx1 = getItemCellColumnIndex( itemName, "flow_refdocno" );
		for( var y=0; y<countRow; y++ ){
			//if(_custInf_GetValueItem( itemName, "flow_refdocno", y)==''){
			if(_custInf_GetValueItemByColIdx(itemName, colidx1, y) =='' ){

				//add Ref and setvalue
				var get_qty = _custInf_GetValueItem( itemName, "quantity", y)*1.0;
				var get_price_per = _custInf_GetValueItem( itemName, "price_per_unit", y)*1.0;
				var get_discount_value = _custInf_GetValueItem( itemName, "discount_value", y);
				var get_vat_value = _custInf_GetValueItem( itemName, "vat_value", y);
				var get_status = _custInf_GetValueItem( itemName, "status", y);
				var get_pay_amount = _custInf_GetValueItem( itemName, "pay_amount", y)*1.0;
				var get_remark = _custInf_GetValueItem( itemName, "remark", y);
				var get_detailorderno = _custInf_GetValueItem( itemName, "detailOrderNo", y)*1.0;
				get_detailorderno = (y*100)+100;
				var get_materialCode = _custInf_GetValueItem( itemName, "materialCode", y);
				var get_order_unitCode = _custInf_GetValueItem( itemName, "order_unitCode", y);
				var get_itemcategoryCode = _custInf_GetValueItem( itemName, "itemcategoryCode", y);
				//var get_departmentCode = getValueMAT('updateMaster', 'departmentCode');
				var get_movementtypeCode = getValueMAT('updateMaster', 'movementtypeCode');
				var get_document_categoryCode = getValueMAT('updateMaster', 'document_categoryCode');
				//var get_branchCode = getValueMAT('updateMaster', 'branchCode');
				var get_purchasegroupCode = "";//getValueMAT('updateMaster', 'purchasegroupCode');
				var get_purchasepersonCode = "";//getValueMAT('updateMaster', 'purchasepersonCode');
				var get_vendorCode = "";//getValueMAT('updateMaster', 'vendorCode');
				var get_vendorgroupCode = "";//getValueMAT('updateMaster', 'vendorgroupCode');

				insert(DeleteItemFormReferenceItem);
				_custInf_SetValueItem_NotCal( ref_itemName, "quantity", row_set, get_qty);
				_custInf_SetValueItem_NotCal( ref_itemName, "price_per_unit", row_set, get_price_per);
				_custInf_SetValueItem_NotCal( ref_itemName, "discount_value", row_set, get_discount_value);
				_custInf_SetValueItem_NotCal( ref_itemName, "vat_value", row_set, get_vat_value);
				_custInf_SetValueItem_NotCal( ref_itemName, "status", row_set, get_status);
				_custInf_SetValueItem_NotCal( ref_itemName, "pay_amount", row_set, get_pay_amount);
				_custInf_SetValueItem_NotCal( ref_itemName, "remark", row_set, get_remark);
				_custInf_SetValueItem_NotCal( ref_itemName, "material_detailorderno", row_set, get_detailorderno);
				_custInf_SetValueItem_NotCal( ref_itemName, "materialCode", row_set, get_materialCode);
				_custInf_SetValueItem_NotCal( ref_itemName, "order_unitCode", row_set, get_order_unitCode);
				_custInf_SetValueItem_NotCal( ref_itemName, "itemcategoryCode", row_set, get_itemcategoryCode);
				//_custInf_SetValueItem_NotCal( ref_itemName, "departmentCode", row_set, get_departmentCode);
				_custInf_SetValueItem_NotCal( ref_itemName, "movementtypeCode", row_set, get_movementtypeCode);
				_custInf_SetValueItem_NotCal( ref_itemName, "document_categoryCode", row_set, get_document_categoryCode);
				//_custInf_SetValueItem_NotCal( ref_itemName, "branchCode", row_set, get_branchCode);
				//_custInf_SetValueItem_NotCal( ref_itemName, "purchasegroupCode", row_set, get_purchasegroupCode);
				//_custInf_SetValueItem_NotCal( ref_itemName, "purchasepersonCode", row_set, get_purchasepersonCode);
				//_custInf_SetValueItem_NotCal( ref_itemName, "vendorCode", row_set, get_vendorCode);
				//_custInf_SetValueItem_NotCal( ref_itemName, "vendorgroupCode", row_set, get_vendorgroupCode);

				if(txtype.startsWith("AP")){
					var get_departmentCode = getValueMAT('updateMaster', 'departmentCode');
					var get_branchCode = getValueMAT('updateMaster', 'branchCode');

					_custInf_SetValueItem_NotCal( ref_itemName, "departmentCode", row_set, get_departmentCode);
					_custInf_SetValueItem_NotCal( ref_itemName, "branchCode", row_set, get_branchCode);
				}


				row_set++;

				try{
					//CALCULATE_STANDARD_FIELD_REFERENCEITEM(ref_itemName,row_set);
				} catch ( err ) {
					alert("error CHECKANDSET_ADDREFITEM");
					return false;
				}

			}
		}//end forloop
	}
	
	myJSFunctionConsoleLog("myJSFunction checkandset_AddRefItem End.");
}


/*
function CALCULATE_STANDARD_EXTRA_DISCOUNT(){
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() begin"); 
	//var $sum_amount$ = (getValueMAT('updateMaster', 'amount')*1.0);
	//var $sum_discount_amount$ =(getValueMAT('updateMaster', 'discount_amount')*1.0);


	var itemName = "DeleteItemFormMaterialItem";
	var countRow = _custInf_GetRowCountItem( itemName );

	var $sum_netamount_before_extra_discount_amount$ = 0;

	for( var y=0; y < countRow; y++ ) {			
			//IA Edit 20191202
			//$sum_netamount_before_extra_discount_amount$ = $sum_netamount_before_extra_discount_amount$ + (_custInf_GetValueItem( itemName, "amount", y)*1.0) - (_custInf_GetValueItem( itemName, "discount_amount", y)*1.0);
			$sum_netamount_before_extra_discount_amount$ = $sum_netamount_before_extra_discount_amount$ + (_custInf_GetValueItem( itemName, "amount", y)*1.0) - (_custInf_GetValueItem( itemName, "discount_amount", y)*1.0) - (_custInf_GetValueItem( itemName, "prevoius_discount_amount", y)*1.0);

	}
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() $sum_netamount_before_extra_discount_amount$ = " + $sum_netamount_before_extra_discount_amount$); 
	var $extra_discount_value$ = getValueMAT('updateMaster', 'extra_discount_value');
	var $extra_discount_amount$ = CALCULATE_STANDARD_NOT_ROUND((($extra_discount_value$).indexOf("%"))<0?($extra_discount_value$*1.0):((($extra_discount_value$).substr(0,($extra_discount_value$).indexOf("%"))*0.01)*($sum_netamount_before_extra_discount_amount$)));
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() $extra_discount_value$ = " + $extra_discount_value$); 
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() $extra_discount_amount$ = " + $extra_discount_amount$); 
	setValueMAT('updateMaster', 'extra_discount_amount', $extra_discount_amount$);
	
	var sumValue = ($sum_netamount_before_extra_discount_amount$*1.0);
	//myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() sumValue = " + sumValue); 
	var sumDiv = 0.0;
	//var extra_discount = document.getElementById( "extra_discount_amount" ).value*1.0;

	
	if (($extra_discount_amount$>0 || pre_extra_discount>0) && sumValue>0){

			var fieldName = "extra_discount_amount";
			var fieldName2 = "extra_discount_per_unit";
			myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() countRow = " + countRow); 
			for( var z=0; z < countRow; z++ ) {
				//if((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)>0){//delete after test
					myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() z = " + z); 
					
					//IA Edit 20191202
					//var amount = (_custInf_GetValueItem( itemName, "amount", z)*1.0) - (_custInf_GetValueItem( itemName, "discount_amount", z)*1.0);
					myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() z = " + _custInf_GetValueItem( itemName, "prevoius_discount_amount", z)); 
					var amount = (_custInf_GetValueItem( itemName, "amount", z)*1.0) - (_custInf_GetValueItem( itemName, "discount_amount", z)*1.0) - (_custInf_GetValueItem( itemName, "prevoius_discount_amount", z)*1.0); 
					
					var quantity = (_custInf_GetValueItem( itemName, "quantity", z)*1.0);
					//myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() quantity = " + quantity);
					var remainValue = ($extra_discount_amount$ - sumDiv) * 1.0;
					myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() remainValue = " + remainValue); 
					if( z < (countRow-1) ) {
						var divAmount = _custInf_Round( (amount/sumValue) * $extra_discount_amount$ )*1.0;
						//myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() amount = " + amount); 
						//myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() sumValue = " + sumValue); 
						myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() divAmount = " + divAmount); 
						_custInf_SetValueItem_NotCal( itemName, fieldName, z, divAmount );
						sumDiv += divAmount*1.0;
					    var extra_discount_per_unit = quantity==0?0:CALCULATE_STANDARD_NOT_ROUND(divAmount/quantity);
						myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() extra_discount_per_unit = " + extra_discount_per_unit); 
						_custInf_SetValueItem_NotCal( itemName, fieldName2, z, extra_discount_per_unit );
					} else {
						myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() divAmount = " + remainValue); 
						_custInf_SetValueItem_NotCal( itemName, fieldName, z, _custInf_Round( remainValue ) );
					    var extra_discount_per_unit = quantity==0?0:CALCULATE_STANDARD_NOT_ROUND(remainValue/quantity);
						myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() extra_discount_per_unit = " + extra_discount_per_unit); 
						_custInf_SetValueItem_NotCal( itemName, fieldName2, z, extra_discount_per_unit );
					}
				//}
			}
			 var grid = nitobi.getComponent( itemName );		
			 var colidx = eval("fieldarr"+itemName+"[\""+fieldName+"\"]");		
			for( var z=0; z < countRow; z++ ) {
				try{
					grid.setActiveCell(grid.getCellElement(z,colidx),false);
					recal('all');			
				} catch ( err ) {
					myJSFunctionConsoleError(err);
					return false;
				}
			}
	}
	pre_extra_discount = $extra_discount_amount$;
	try{
		recal('all');			
	} catch ( errRecal ) {
		myJSFunctionConsoleError(errRecal);
	}	
}
*/

//prae 05/11/2018
/*
function CALCULATE_STANDARD_EXTRA_DISCOUNT_MM(){
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT_MM() begin"); 

	var itemName = "DeleteItemFormMaterialItem";
	var countRow = _custInf_GetRowCountItem( itemName );

	var $sum_netamount_before_extra_discount_amount$ = 0;
	for( var y=0; y < countRow; y++ ) {			
			//IA Edit 20191202
			//$sum_netamount_before_extra_discount_amount$ = $sum_netamount_before_extra_discount_amount$ + (_custInf_GetValueItem( itemName, "amount", y)*1.0) - (_custInf_GetValueItem( itemName, "discount_amount", y)*1.0);
			$sum_netamount_before_extra_discount_amount$ = $sum_netamount_before_extra_discount_amount$ + (_custInf_GetValueItem( itemName, "amount", y)*1.0) - (_custInf_GetValueItem( itemName, "discount_amount", y)*1.0) - (_custInf_GetValueItem( itemName, "prevoius_discount_amount", y)*1.0);
	}
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() $sum_netamount_before_extra_discount_amount$ = " + $sum_netamount_before_extra_discount_amount$); 
	var $extra_discount_value$ = getValueMAT('updateMaster', 'extra_discount_value');
	var $extra_discount_amount$ = CALCULATE_STANDARD_NOT_ROUND((($extra_discount_value$).indexOf("%"))<0?($extra_discount_value$*1.0):((($extra_discount_value$).substr(0,($extra_discount_value$).indexOf("%"))*0.01)*($sum_netamount_before_extra_discount_amount$)));
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() $extra_discount_value$ = " + $extra_discount_value$); 
	myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() $extra_discount_amount$ = " + $extra_discount_amount$); 
	setValueMAT('updateMaster', 'extra_discount_amount', $extra_discount_amount$);
	
	var sumValue = ($sum_netamount_before_extra_discount_amount$*1.0);
	//myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() sumValue = " + sumValue); 
	var sumDiv = 0.0;
	//var extra_discount = document.getElementById( "extra_discount_amount" ).value*1.0;

	
	if (($extra_discount_amount$>0 || pre_extra_discount>0) && sumValue>0){

			var fieldName = "extra_discount_amount";
			myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() countRow = " + countRow); 
			for( var z=0; z < countRow; z++ ) {
				myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() z = " + z); 
				
				//IA Edit 20191202 
				//var amount = (_custInf_GetValueItem( itemName, "amount", z)*1.0) - (_custInf_GetValueItem( itemName, "discount_amount", z)*1.0);
				var amount = (_custInf_GetValueItem( itemName, "amount", z)*1.0) - (_custInf_GetValueItem( itemName, "discount_amount", z)*1.0) - (_custInf_GetValueItem( itemName, "prevoius_discount_amount", z)*1.0); 

				var quantity = (_custInf_GetValueItem( itemName, "quantity", z)*1.0);
				//myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() quantity = " + quantity); 
				var remainValue = ($extra_discount_amount$ - sumDiv) * 1.0;
				myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() remainValue = " + remainValue); 
				if( z < (countRow-1) ) {
					var divAmount = _custInf_Round( (amount/sumValue) * $extra_discount_amount$ )*1.0;
					myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() divAmount = " + divAmount); 
					_custInf_SetValueItem_NotCal( itemName, fieldName, z, divAmount );
					sumDiv += divAmount*1.0;
				} else {
					myJSFunctionConsoleLog("CALCULATE_STANDARD_EXTRA_DISCOUNT() divAmount = " + remainValue); 
					_custInf_SetValueItem_NotCal( itemName, fieldName, z, _custInf_Round( remainValue ) );
				}
			}
			 var grid = nitobi.getComponent( itemName );		
			 var colidx = eval("fieldarr"+itemName+"[\""+fieldName+"\"]");		
			for( var z=0; z < countRow; z++ ) {
				try{
					grid.setActiveCell(grid.getCellElement(z,colidx),false);
					recal('all');			
				} catch ( err ) {
					myJSFunctionConsoleError(err);
					return false;
				}
			}
	}
	pre_extra_discount = $extra_discount_amount$;
	try{
		recal('all');			
	} catch ( errRecal ) {
		myJSFunctionConsoleError(errRecal);
	}	
}
*/

function myCompareDouble( d1, d2) {
	var d1_org = d1;
	var d2_org = d2;
	d1 = getRoundNumMAT("",d1,2);
	d2 = getRoundNumMAT("",d2,2);
	if( d1 === d2 ) {
		return 0;
	}
	return myCompareDoubleStep2( d1_org, d2_org);
}

function myCompareDoubleStep2( d1, d2) {
	for(var i=4; i>=2; i--) {
		d1 = getRoundNumMAT("",d1,i);
		d2 = getRoundNumMAT("",d2,i);
	}
	if( d1 === d2 ) {
		return 0;
	}
	if( d1 < d2 ) {
		return -1;
	}
	if( d1 > d2 ) {
		return 1;
	}
	return -1;
}

function mysql_real_escape_string (str) {
    return str.replace(/[\0\x08\x09\x1a\n\r"'\\\%]/g, function (char) {
        switch (char) {
            case "\0":
                return "\\0";
            case "\x08":
                return "\\b";
            case "\x09":
                return "\\t";
            case "\x1a":
                return "\\z";
            case "\n":
                return "\\n";
            case "\r":
                return "\\r";
            case "\"":
            case "'":
            case "\\":
            case "%":
                return "\\"+char; // prepends a backslash to backslash, percent,
                                  // and double/single quotes
        }
    });
}

var page_array = new Array();

function addToPageArray(order, pageName) {
	page_array[order] = pageName;
}

function GetUnNumFmt(valueData) {
	var nf = new NumberFormat(valueData);
	nf.setPlaces(2);
	nf.setSeparators(false);
	return nf.toFormatted();
}

function GetNumFmt(valueData) {
		return new NumberFormat(valueData).toFormatted();
}

function checkNumberOrPercent(obj){
	var tmp = trim(obj.value);
	
	if(endsWith(tmp,'%')){
		tmp = trim(tmp.substring(0,tmp.length-1));
		if(IsNumeric(GetUnNumFmt(tmp))){
			obj.value = GetUnNumFmt(tmp)+'%';
		}else{
			obj.value = 0;
		}
	}else{
		if(IsNumeric(GetUnNumFmt(tmp))){
			obj.value = GetUNumFmt(tmp);
		}else{
			obj.value = 0;
		}
	}

}

function IsNumeric(n) {
  return !isNaN(parseFloat(n)) && isFinite(n);
}

function endsWith(str, suffix) {
	return str.indexOf(suffix, str.length - suffix.length) !== -1;
}

function getParameterListLookupM(parameterList){			
	var returnParam = "";
	if(parameterList.indexOf(",")>-1) {
		var a = parameterList.split(",");
		for (var i = 0; i < a.length; i++)	{
			var tmp = a[i];

			if(tmp != '' && tmp != ' '){
				if(tmp.indexOf(".")>-1){
					var formItem = "";
					var fielditemName = "";
					try{
						formItem = "DeleteItemForm"+tmp.substring(0,tmp.indexOf("."));
						fielditemName = tmp.substring(tmp.indexOf(".")+1);
						
						var grid = nitobi.getComponent(formItem);
					
						value = grid.getCellValue(grid.getSelectedRow(), eval("fieldarr"+formItem+"[\""+fielditemName+"\"]"));
						returnParam += "&param_"+tmp+"="+value;
					} catch (err) {
						myJSFunctionConsoleError(err);
						alert( "getParameterListLookupM(1) Not found field : " + fielditemName + ", Error : " + err+"\n----------------------\n1. Check Table wfreferencesvcfilter, wfreferencesvcfilterexpression Ref.");
					}				
				}else{
					try{
						returnParam += "&param_"+tmp+"="+document.getElementById(tmp).value;
					} catch (err) {
						myJSFunctionConsoleError(err);
						alert( "getParameterListLookupM(2) Not found field : " + tmp + ", Error : "+err+"\n----------------------\n1. Check Table wfreferencesvcfilter, wfreferencesvcfilterexpression Ref.");
					}
				}
			}
		}
	} else {		
		if(parameterList != ''){
			var tmp = parameterList;
			if(tmp != '' && tmp != ' '){
				if(tmp.indexOf(".")>-1){
					var formItem = "";
					var fielditemName = "";
					try{
						formItem = "DeleteItemForm"+tmp.substring(0,tmp.indexOf("."));
						fielditemName = tmp.substring(tmp.indexOf(".")+1);
						
						var grid = nitobi.getComponent(formItem);
					
						value = grid.getCellValue(grid.getSelectedRow(), eval("fieldarr"+formItem+"[\""+fielditemName+"\"]"));
						returnParam += "&param_"+tmp+"="+value;
					} catch (err) {
						myJSFunctionConsoleError(err);
						alert( "getParameterListLookupM(3) Not found field : formItem="+formItem+", fielditemName="+ fielditemName + ", Error : " + err+"\n----------------------\n1. Check Table wfreferencesvcfilter, wfreferencesvcfilterexpression Ref.");
					}
				
				}else{
					try{
						returnParam += "&param_"+tmp+"="+document.getElementById(tmp).value;
					} catch (err) {
						myJSFunctionConsoleError(err);
						alert( "getParameterListLookupM(4) Not found field : " + tmp + ", Error : " + err+", parameterList="+parameterList+"\n----------------------\n1. Check Table wfreferencesvcfilter, wfreferencesvcfilterexpression Ref.");
					}
				}
			}
		}
	}
	
	return returnParam;
}

function actionClickMainRefConcatList( fieldName ) {
	  document.getElementById('concatDataAddText_'+fieldName).focus();
}

function expandRefConcatBoxList( ){
	/*  var obj = document.getElementById( "concatDataAddText" );
	  obj.size=obj.value.length;*/
}

function addRefConcatListManual( fieldName ) {
			////alert("addRefConcatListManual");
}

var glistConcatRef = new Array();

function getFinalValueReferenceConcat( fieldName ){
	if( glistConcatRef[ fieldName ] == undefined ) {
		glistConcatRef[ fieldName ] = new Array();
	}
	var listEmail = glistConcatRef[ fieldName ];
	var finalValueReferenceConcat = "";
	for (x in listEmail){
			if(listEmail[x]!=''){
				finalValueReferenceConcat = finalValueReferenceConcat + listEmail[x] + ",";
			}
	}
	return finalValueReferenceConcat;
}

function setBlockReferenceConcat(e, fieldName) {
	 if (e.keyCode == 13 || e.keyCode == 59) {				
			addRefConcatList( fieldName );
			return false;
	}
}

function writeRefConcatList( listEmail,  fieldName ) {
		for(var z in listEmail){
				if(listEmail[z] != ''){
						document.getElementById('div_refConcatList_'+fieldName).innerHTML +=  '<span id="'+z+'" contenteditable="false" class="referenceConcatBlockDiv" ><table border="0" cellpadding="0" cellspacing="0" align="left" class="referenceConcatBlockTable"><tr><td>'+listEmail[z] +'</td><td><img src="'+myJSFunction_js_context+'/jsp/scheme/'+myJSFunction_js_theme_type+'/icon/delconcatref.gif" width="12" height="12" onClick="removeRefConcatData(\''+z+'\',\''+fieldName+'\')" onMouseOver="this.style.cursor=\'hand\'"></td></tr></table></span>' ;
				}
		}
}

function setRefConcatListByStrList( fieldName, strList ) {
		if( glistConcatRef[ fieldName ] == undefined ) {
				glistConcatRef[ fieldName ] = new Array();
		}
		var listEmail = glistConcatRef[ fieldName ];
		var a = strList.split(",");
		var count = 0;
		for (var i = 0; i < a.length; i++)	{
			if( a[i] != "" ) {
				listEmail['list_'+count] = a[i];
				count++;
			}
		}
		document.getElementById('refConcatCounter_'+fieldName).value = count;
		writeRefConcatList( listEmail, fieldName );
}

function addRefConcatList( fieldName ) {
			if( glistConcatRef[ fieldName ] == undefined ) {
				glistConcatRef[ fieldName ] = new Array();
			}
			var listEmail = glistConcatRef[ fieldName ];
			var index = document.getElementById('refConcatCounter_'+fieldName).value*1.0;			
			var addList = "";
			addList =  document.getElementById('concatDataAddText_'+fieldName).value;//document.getElementById('div_detailRefConcatList').innerHTML;	
			if(addList!='' ) {
				listEmail['list_'+index] = addList;
				document.getElementById('refConcatCounter_'+fieldName).value = index+1;
				document.getElementById('div_mainRefConcatList_'+fieldName).style.height = 'auto';						
				document.getElementById('concatDataAddText_'+fieldName).value = "";//document.getElementById('div_detailRefConcatList').innerHTML = "";
				document.getElementById('div_refConcatList_'+fieldName).innerHTML = "";
				writeRefConcatList( listEmail, fieldName );
			}				
}

function removeRefConcatData(id, fieldName) {	
			if( glistConcatRef[ fieldName ] == undefined ) {
				glistConcatRef[ fieldName ] = new Array();
			}
			var listEmail = glistConcatRef[ fieldName ];
			listEmail[id] =  '';
			document.getElementById('concatDataAddText_'+fieldName).value = "";//document.getElementById('div_detailRefConcatList').innerHTML = "";
			document.getElementById('div_refConcatList_'+fieldName).innerHTML = "";
			writeRefConcatList( listEmail, fieldName );
}

function hasDataDispInputAutocomplete( dispName, bdName,  fieldName, viewType, lookupParamList, infoName, nameOfRef ) {
	var fieldValue = document.getElementById(fieldName).value;
	var urlAuto = myJSFunction_js_context+"/jsp/util/display/lookupM.jsp?bdName="+bdName+"&viewType="+viewType+"&fieldName="+fieldName+"&viewKey="+getParameterListLookupM( lookupParamList )+"&dataName=name&dataValue=code&lookupActionType=CHECK_DATA_NOT_FOUND&keyWord="+fieldValue;
	var returnData = "";
	var tempDate = new Date();
	var tempMilliseconds = tempDate.getTime(); 
	$.ajax({
		type: "POST",
		url: urlAuto,
		data: "actionType=saveDraft&tempMilliseconds="+tempMilliseconds,
		dataType: "text",
		success: function(rData) {
			returnData = $.trim(rData);
		},
		async: false
	});	
	if( returnData != "FALSE" ) {
		return true;
	} else {		
		myJSFunctionConsoleLog( "myJSFunction.js hasDataDispInputAutocomplete() return FALSE urlAuto="+urlAuto );
		return false;
	}
	return false;
}

function setDispInputAutocomplete( dispName, bdName,  fieldName, viewType, lookupParamList, infoName, nameOfRef ) {
	//myJSFunctionConsoleLog("myJSFunction.js setDispInputAutocomplete() bdName="+bdName+",fieldName="+fieldName);
	var urlAuto = myJSFunction_js_context+"/jsp/util/display/lookupM.jsp?bdName="+bdName+"&viewType="+viewType+"&fieldName="+fieldName+"&viewKey="+getParameterListLookupM( lookupParamList )+"&dataName=name&dataValue=code";
	$("#"+dispName+"").autocomplete( urlAuto, {minChars: 0,max:100000,scrollHeight:120,width:300}, "INPUT_AUTOCOMPLETE_MASTER");
	$("#"+dispName+"").result(
			  function(event, data, formatted) {  
					////myJSFunctionConsoleLog("setDispInputAutocomplete data[0]="+data[0]+", data[1]="+data[1]+", data[2]="+data[2]);
					////data[0]=DO_NOT_SELECT, data[1]=PR-, data[2]=PR-01
					if( data[0] == "DO_NOT_SELECT" ) {
						 var lookup_this_current_value = data[1];
						 var lookup_this_old_value = data[2];		
						 if( data[1] == "" ) {
								$("#"+fieldName+"").val("");  
								$("#"+dispName+"").val("");
								document.getElementById( infoName ).innerHTML="";
								document.getElementById( nameOfRef ).value="";
						 } else {
								$("#"+fieldName+"").val( lookup_this_old_value );
								$("#"+dispName+"").val( lookup_this_old_value );
								if( lookup_this_current_value != lookup_this_old_value ) {
									$("#"+dispName+"").focus();
								}
						 }
						 ////if focus input loop////$("#"+dispName+"").focus();
					} else {
						 if(data[0].indexOf("DATA_NOT_FOUND")== -1) { 
							 if(data[0].indexOf("     ")>-1){
								 $("#"+dispName+"").val(data[0].substring(0,data[0].indexOf("     ")));
								 document.getElementById( infoName ).innerHTML=data[1];
								 document.getElementById( nameOfRef ).value=data[1];
							  } 
						 } else { 
							 $("#"+fieldName+"").val("");
							 $("#"+dispName+"").val("");  
							 try {
								notifyValueRefDataNotFoundField( "", fieldName );
							 } catch ( err ) {
								 myJSFunctionConsoleError(err);
								 ////alert( err );
							 }
						 }  
					}
				}
	); 	
}

function  addInputAutocompleteReferenceConcat( textbox_finderlistbox_id, select_nitobi_facadeName, fieldName,  lookupDataType, lookupDataValue) { 
	$("#"+textbox_finderlistbox_id).autocomplete(myJSFunction_js_context+"/jsp/util/display/lookupM.jsp?viewType="+select_nitobi_facadeName+"&viewKey=&dataName=name&dataValue=code&lookupDataType="+lookupDataType+"&lookupDataValue="+lookupDataValue, {minChars: 0,max:100000,scrollHeight:120,width:300}, "INPUT_AUTOCOMPLETE_MASTER");
	$("#"+textbox_finderlistbox_id).result(
				function(event, data, formatted) {  
					if(data[0].indexOf("DATA_NOT_FOUND")== -1) { 
						if(data[0].indexOf("     ")>-1) {
							var codeValue = data[0].substring(0,data[0].indexOf("     "));
							//this_CellTempObj.setValue( codeValue );
							//this_Control.focus();
							//thisObj.deactivateMy( codeValue, codeValue );
							document.getElementById( textbox_finderlistbox_id ).value = codeValue;
							document.getElementById( textbox_finderlistbox_id ).focus();
							addRefConcatList( fieldName );
							document.getElementById( fieldName ).value = getFinalValueReferenceConcat( fieldName );
							document.getElementById( "disp_"+fieldName ).value = document.getElementById( fieldName ).value;
							//lookup_this_isselect = true;
						}  
					} else { 
							document.getElementById( textbox_finderlistbox_id ).value = "";
					}  
				}
	); 
}

function  setInputAutocompleteLookupAutoFill( textbox_finderlistbox_id, lookupAutoFillName, numArr, sectionx,  sendData) { 
	var urlAuto = myJSFunction_js_context+"/jsp/util/display/lookup.jsp?numArr="+numArr+"&fieldname="+lookupAutoFillName+"&sectionx="+sectionx+"&sendData="+sendData+"&autocompleteFormat=true";

	$("#"+textbox_finderlistbox_id).autocomplete( urlAuto, {minChars: 0,max:100000,scrollHeight:120,width:300}, "INPUT_AUTOCOMPLETE_MASTER");
	$("#"+textbox_finderlistbox_id).result(
				function(event, data, formatted) {  
					if(data[0].indexOf("DATA_NOT_FOUND")== -1) { 
						if(data[0].indexOf("     ")>-1) {
							var codeValue = data[0].substring(0,data[0].indexOf("     "));
							document.getElementById( textbox_finderlistbox_id ).value = codeValue;
							document.getElementById( textbox_finderlistbox_id ).focus();
							document.getElementById( "disp_"+fieldName ).value = document.getElementById( fieldName ).value;
							//lookup_this_isselect = true;
						}  
					} else { 
							document.getElementById( textbox_finderlistbox_id ).value = "";
					}  
				}
	); 
}

function submitToDetailFrame(formName, targetName) {
	if(parent.opener.window.parent.detailFrame.name !=null) {
		var  temp = parent.opener.window.parent.detailFrame.name;
        parent.opener.window.parent.detailFrame.name="tempMainFrameName";
    	document.getElementById(formName).target = window.opener.name;
		document.getElementById(formName).submit();
		parent.opener.window.parent.detailFrame.name = temp;
	} else {
		document.formName.target = window.opener.name
		document.formName.submit();
	}
	self.close();
}

function readOnlyFieldMAT(form, Hfield) {
	var field = myJSFunction_js_field_disp_prefix + Hfield ;
	eval( "var x = document.getElementById('"+form+"')."+field+";");
	x.setAttribute("readOnly",true);
}

function notReadOnlyFieldMAT(form, Hfield) {
	var field = myJSFunction_js_field_disp_prefix + Hfield ;
	eval( "var x = document.getElementById('"+form+"')."+field+";");
	x.setAttribute("readOnly",false);
}

function setShowFieldMAT(form,hField,tabName) {		
	var field = myJSFunction_js_field_hidden_prefix + hField ;
	var fieldCap = "<%=field_hidden_caption_prefix%>"+hField ;
	eval( "document.getElementById('"+field+"').style.visibility = 'visible';");
	eval( "document.getElementById('"+fieldCap+"').style.visibility = 'visible';");		
}

function setHiddenFieldMAT(form,hField) {		
	var field = myJSFunction_js_field_hidden_prefix + hField ;
	var fieldCap = myJSFunction_js_field_hidden_caption_prefix + hField ;
	eval( "document.getElementById('"+field+"').style.visibility = 'hidden'; ");
	eval( "document.getElementById('"+fieldCap+"').style.visibility = 'hidden'; ");
}

function showSavePic() {
	document.getElementById("save_alert").innerHTML = "<div onMouseOver=this.style.cursor='hand';>" +
			"<img src='"+myJSFunction_js_context+"/jsp/scheme/"+myJSFunction_js_theme_type+"/icon/caution.gif' border=0 width=20 onClick='gotoChgTab();'>" +
			"<font size=-1 color=crimson><sup><b>&nbsp;&nbsp;data change !</b></sup></font></div>";
}

function gotoChgTab() {
		// alert(tab_chg_idx);
		/*if (tab_chg_idx >= 0) {
			displayTabs("ALL");
			// tabAlert(tab_chg_idx*1+1);
			var elem = document.getElementById(formnames[tab_chg_idx]).item(fdata[field_chg_idx]);
			// alert(elem);
			elem.focus() = true;
		}*/
}

function getRoundNum(num,digit){
	//console.log("getRoundNum( " + num + " , " + digit + ")");
	var value = getRoundNumMAT("",num,digit).toFixed(digit);
	return parseFloat(value);
}

function getRoundStr( aValue, digit ) {
	return (  getRoundNum(aValue,digit) ).toFixed(digit);
}

function getRoundNumMAT(form,num,digit){
	try {
		var rlength = 5;
		var fieldNum =getRoundNumMAT.arguments;
		if(fieldNum.length <= 2){
			rlength = 5;
		}else{
			rlength = digit; // The number of decimal places to round to
		}
		var newnumber = Math.round(num*Math.pow(10,rlength))/Math.pow(10,rlength);
		return newnumber ;
	} catch( err ) {
		myJSFunctionConsoleError(err);
		alert( err );
	}
	return 0;
}

function getCeilingNumMAT(form,num){
		//var numberField = document.ceilingform.numberceiling.value; // Field where the number appears
	var tempNum=Math.floor(num);
	var newNum =0;
	if(num!=tempNum){
		newNum = tempNum+1;
	}else{
		newNum = num;
	}
	return newNum;
}

function getFloorNumMAT(form,num){
		//var numberField = document.floorform.numberFloor.value; // Field where the number appears
	if(num == ""){
		num= 0;
	}
	var newnumber = Math.floor(num);
	return newnumber;
}

var al = new Array();

function backupAllField(form){
	al = new Array();
	var lenBackup = document.getElementById(form).length;
	var obj = document.getElementById(form);
	for(i=0; i <  lenBackup ; i++) {
		al[i] = obj.elements(i).value;
	}
	 //   backupEba();
}

function rollbackAllField(form,field){
	for(i=0; i < document.getElementById(form).length; i++) {
		document.getElementById(form).elements(i).value =  al[i];
	}
	eval("document."+form+".disp_"+field+".focus();");
	  //eval("document.updateMaster.disp_discountAmount.focus();");
}

function DATEADD__( sTxtDate, iNum ) {

   var sInterval = "d";
	var millisecond=1;
	var second=millisecond*1000;
	var minute=second*60;
	var hour=minute*60;
	var day=hour*24;
	var year=day*365;
		
	var i = sTxtDate.indexOf("/", 0);
	var j = sTxtDate.indexOf("/", i+1);
	var dd = sTxtDate.substring(0,i);
	var mm = sTxtDate.substring(i+1, j)-1;
	var yy = sTxtDate.substring(j+1);
		
	var dVal = new Date(yy,mm,dd);
	switch (sInterval.toLowerCase()){
		case "ms":
			dVal.setMilliseconds(dVal.getMilliseconds() + iNum);
			break;
		case "s":
			dVal.setSeconds(dVal.getSeconds() + iNum);
			break;
		case "mi":
			dVal.setMinutes(dVal.getMinutes() + iNum);
			break;
		case "h":
			dVal.setHours(dVal.getHours() + iNum);
			break;
		case "d":
			dVal.setDate(dVal.getDate() + iNum);
			break;
		case "mo":
			dVal.setMonth(dVal.getMonth() + iNum);
			break;
		case "y":
			dVal.setFullYear(dVal.getFullYear() + iNum);
			break;
	}
	return(dVal.getDate() + "/" + (dVal.getMonth()+1) + "/" + (dVal.getYear()+1900) );		
}

function DATEADD( sTxtDate, iNum ) {
   
	var returnData = sTxtDate;
	var tempMilliseconds = sTxtDate;
	var dataURL = "txdate="+tempMilliseconds+"&credit_term="+iNum;
	var ch_data =false;

	$.ajax({
		type: "POST",
		data:dataURL,
		url: "/red/jsp/util/display/getDuedate.jsp",
		dataType: "text",
		success: function(rData) {
			if($.trim(rData)!="N"){
				returnDate = $.trim(rData);
				ch_data = true;
			}
		},
		async: false
	});
	if(ch_data){
		var i = returnDate.indexOf("-", 0);
		var j = returnDate.indexOf("-", i+1);
		var yy = returnDate.substring(0,i);
		var mm = returnDate.substring(i+1, j)-1;
		var dd = returnDate.substring(j+1);
		
		var dVal = new Date(yy,mm,dd);
		returnData = (dVal.getDate() + "/" + (dVal.getMonth()+1) + "/" + (dVal.getYear()+1900) );
		return returnData;
	}else{
		return DATEADD__( sTxtDate, iNum );
	}

}

function displayTabs(tabNos){
	if (tabNos == 'null' || tabNos == '') {
		return;
	} else if (tabNos == 'ALL') {
		for (i=0;i<page_array.length;i++){
			document.getElementById(page_array[i]).style.display = "";
		}
	} else {
		for (i=0;i<page_array.length;i++){
			document.getElementById(page_array[i]).style.display = "none";
		}
		tabNo = '';
		while (tabNos.length > 0) {
			try	{
				if (tabNos.indexOf("|") > 0) {
					tabNo = tabNos.substring(0, tabNos.indexOf("|"));
					tabNos = tabNos.substring(tabNos.indexOf("|")+1);
				} else {
					tabNo = tabNos;
					tabNos = '';
				}
				document.getElementById(tabNo).style.display = "";
			}	catch (Exception)		{		}
		}
	}
}

function setDateValue(field,obj){
	document.getElementById(field).value = formatDate(obj.value,'/','-');
}

function formatDate(val,fromSplit,toSplit){
	if(val.indexOf(fromSplit)>-1){
		var tmp='';var DD,MM,YYYY='';
		if(fromSplit=='/'){
			
			DD = val.substring(0,val.indexOf(fromSplit));
			tmp = val.substring(val.indexOf(fromSplit)+1);
			MM = tmp.substring(0,tmp.indexOf(fromSplit));
			YYYY = tmp.substring(tmp.indexOf(fromSplit)+1);
			
		}else if(fromSplit=='-'){
			YYYY = val.substring(0,val.indexOf(fromSplit));
			tmp = val.substring(val.indexOf(fromSplit)+1);
			MM = tmp.substring(0,tmp.indexOf(fromSplit));
			DD = tmp.substring(tmp.indexOf(fromSplit)+1);
			
		}
		if(toSplit=='/'){
			return DD+toSplit+MM+toSplit+YYYY;
		}else if(toSplit=='-'){
			return YYYY+toSplit+MM+toSplit+DD;

		}
	}else{
		return val;
	}
}

function formatDateHtml5(val,fromSplit,toSplit){
	if(val.indexOf(fromSplit)>-1){
		var tmp='';var DD,MM,YYYY='';
		if(fromSplit=='/'){
			
			DD = val.substring(0,val.indexOf(fromSplit));
			tmp = val.substring(val.indexOf(fromSplit)+1);
			MM = tmp.substring(0,tmp.indexOf(fromSplit));
			YYYY = tmp.substring(tmp.indexOf(fromSplit)+1);
			
		}else if(fromSplit=='-'){
			YYYY = val.substring(0,val.indexOf(fromSplit));
			tmp = val.substring(val.indexOf(fromSplit)+1);
			MM = tmp.substring(0,tmp.indexOf(fromSplit));
			DD = tmp.substring(tmp.indexOf(fromSplit)+1);
			
		}
		if(toSplit=='/'){
			return YYYY+toSplit+DD+toSplit+MM;
		}else if(toSplit=='-'){
			return YYYY+toSplit+MM+toSplit+DD;

		}
	}else{
		return val;
	}
}

var validateField = new Array();
function addToValidate(order, name, caption, type, format) {
	validateField[order] = new Array(name, caption, type, format);
}

function isCandoActionWF() {
	try {
		if( document.updateMaster.txNo != null ) {
				var txNo = document.updateMaster.txNo.value;
				var txType = document.updateMaster.txType.value;
				var returnData = "";
				var tempDate = new Date();
				var tempMilliseconds = tempDate.getTime(); 
				$.ajax({
					type: "POST",
					url: myJSFunction_js_context+"/jsp/wfgui3/wf-iscando-action.jsp?txType="+txType+"&txNo="+txNo,
					data: "actionType=saveDraft&tempMilliseconds="+tempMilliseconds,
					dataType: "text",
					success: function(rData) {
						returnData = $.trim(rData);
					},
					async: false
				});
				if( returnData == "true" ) {
					return true;
				} else {
					showErrorMessagePage(  "/*er-gen-004*/" );			
					return false;
				}
		} else {
			return true;
		}
	} catch( error ) {
		alert( "isCandoActionWF() error = " + error );
	}
	return false;
}

function isMatchWFBusinessProcessKey() {
	////Check useWorkFlow//
	try {
		if(document.getElementById("useWorkFlow") != null) {
			if( document.getElementById("useWorkFlow").value=="no" ) {
				return true;
			}
		} else {
			return true;
		}
	} catch(error) {
	}
	////Check checkBeforeSaveWFBusinessProcessKey//
	try {
		if( checkBeforeSaveWFBusinessProcessKey != null ) {
			var returnData = "";
			var tempDate = new Date();
			var tempMilliseconds = tempDate.getTime(); 
			$.ajax({
					type: "POST",
					url: "/red/jsp/wfgui3/wf-ismatch-wfbusiness-processkey.jsp?tempMilliseconds="+tempMilliseconds,
					data: "checkBeforeSaveWFBusinessProcessKey="+checkBeforeSaveWFBusinessProcessKey,
					dataType: "text",
					success: function(rData) {
						returnData = $.trim(rData);
					},
					async: false
			});
			if( returnData == "true" ) {
				return true;
			} else {
				showErrorMessagePage(  "/*er-wf-001*/" );//alert("isMatchWFBusinessProcessKey() Not Match");
				return false;
			}
		} else {
			return true;
		}
	} catch( error ) {
		alert( "isMatchWFBusinessProcessKey() error = " + error );
	}
	alert( "isMatchWFBusinessProcessKey() error" );
	return false;
}

var myJSFunctionCreateType = "DOCUMENT";

function perform_validate(fName) {	
	myJSFunctionConsoleLog('perform_validate('+fName+')');
	try {
		if( ! doFinalPerform_validate(fName) ) {
			return false;
		}
	} catch(error) {
		alert("perform_validate() error="+error);
		return false;
	}
	try {
		////if has implement doCustomizeConfirmBeforeSave() return false
		if( typeof doCustomizeConfirmBeforeSave != 'undefined') {
			doCustomizeConfirmBeforeSave();
			$("#show_wait_processing").hide();
			if( myJSFunctionCreateType == "DOCUMENT" ) {
				//do nothing //return false;
			} else if( myJSFunctionCreateType == "DRAFT" ) {
				//do nothing //return false;
			}
			return false;
		}
	} catch(error) {
		alert("perform_validate() doCustomizeConfirmBeforeSave error="+error);
		return false;
	}
	return true;
}

function doFinalActionSaveDocument() {
	if( myJSFunctionCreateType == "DOCUMENT" ) {
		$("#show_lock_processing").show();
		document.updateMaster.submit();
	} else if( myJSFunctionCreateType == "DRAFT" ) {
		doFinalActionSaveToDraft();
	}
}

var s_displayWFConstrain = '';

function checkWFConstrain(){
	myJSFunctionConsoleLog('checkWFConstrain()');
	try{
		s_displayWFConstrain = '';
		var itemName = "DeleteItemFormMaterialItem";
		var countRow = _custInf_GetRowCountItem( itemName );
		
		var materialList = "";
		var stockstatusList = "";
		var from_stockstatusList = "";
		var to_stockstatusList = "";

		for( var z=0; z < countRow; z++ ) {
			materialList += "&materialCode_"+z+"="+_custInf_GetValueItem( itemName, "materialCode", z);
			var stockstatusCodeValue = '';
			var from_stockstatusCodeValue = '';
			var to_stockstatusCodeValue = '';

			try{
				stockstatusCodeValue = _custInf_GetValueItem( itemName, "stockstatusCode", z);
			}catch(err){

			}

			try{
				from_stockstatusCodeValue = _custInf_GetValueItem( itemName, "from_stockstatusCode", z);
			}catch(err){

			}

			try{
				to_stockstatusCodeValue = _custInf_GetValueItem( itemName, "to_stockstatusCode", z);
			}catch(err){

			}
			stockstatusList += "&stockstatusCode_"+z+"="+ stockstatusCodeValue;
			from_stockstatusList += "&from_stockstatusCode_"+z+"="+ from_stockstatusCodeValue;
			to_stockstatusList += "&to_stockstatusCode_"+z+"="+ to_stockstatusCodeValue;
		}
		
		var movementtypeCode = document.getElementById('movementtypeCode').value;

		var currentTime = new Date().getTime();
		

		var param = "movementtypeCode="+movementtypeCode+materialList+stockstatusList+from_stockstatusList+to_stockstatusList+"&countitem="+countRow+"&currentTime="+currentTime;
		
		$.ajax({
			type: "POST",
			data:param,
			url: myJSFunction_js_context+"/jsp/wfgui3/customizeinterface/util/wf-wfcheckconstrain.jsp",
			dataType: "text",
			success: displayWFConstrain,
			async: false
		});
		
		if(s_displayWFConstrain != ''){
			showErrorMessageCustomizePageDescription (s_displayWFConstrain);
			return false;
		}

	}catch ( err ) {
	}
	return true;
}

function displayWFConstrain( txt ){	
	s_displayWFConstrain = txt.replace(/^\s*|\s*$/g,"");
}

function checkInputCheckValue(){
	myJSFunctionConsoleLog('checkInputCheckValue()');
	try{
		var errorCode = "";
		var itemName = "DeleteItemFormMaterialItem";
		var countRow = _custInf_GetRowCountItem( itemName );
		
		var netamount_before_vat = 0;
		var vat_amount = 0;
		var netamount_after_vat = 0;

		for( var z=0; z < countRow; z++ ) {

			try{
				netamount_before_vat = _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
				vat_amount = _custInf_GetValueItem( itemName, "vat_amount", z)*1.0;
				netamount_after_vat = _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;

				if(netamount_before_vat<0 || vat_amount<0 || netamount_after_vat<0){
					errorCode = "/*er-gen-032*/";
					s_displayWFConstrain = errorCode + "@@ERROR_INFO@@";
					showErrorMessageCustomizePageDescription (s_displayWFConstrain);
					return false;
				}
			}catch(err){

			}
		}

		/*if(netamount_before_vat<0 || vat_amount<0 || netamount_after_vat<0){
			errorCode = "/*er-gen-032";
			s_displayWFConstrain = errorCode + "@@ERROR_INFO@@";
			showErrorMessageCustomizePageDescription (s_displayWFConstrain);
			return false;
		}*/
					
	}catch ( err ) {
		console.log("error myJSFunction checkInputCheckValue()");
	}
	return true;
}

function doFinalPerform_validate(fName) {
		myJSFunctionConsoleLog('doFinalPerform_validate('+fName+')');
	//check open other page WF
	try {
		if( ! doCheckBeforeSaveInputValidation() ) {
			$("#show_wait_processing").hide(); 
			return false;
		}
	} catch ( err ) {
	}

	try {
		if( ! checkALLValidDataInputValidationDependOn() ) {			
			$("#show_wait_processing").hide(); 
			return false;
		}
	} catch ( err ) {
	}

	try {
		if( ! isMatchWFBusinessProcessKey() ) {			
			$("#show_wait_processing").hide(); 
			$("#show_lock_processing").show();
			return false;
		}
	} catch ( err ) {
	}

	try{	
		if( ! checkWFConstrain() ) {
			$("#show_wait_processing").hide(); 
			return false;
		}
	} catch ( err ) {
		$("#show_wait_processing").hide(); 
	}

	//add by prae17042020
	try{	
		if( ! checkInputCheckValue() ) {
			$("#show_wait_processing").hide(); 
			return false;
		}
	} catch ( err ) {
		$("#show_wait_processing").hide(); 
	}

	try{		
		if( ! checkBeforeSaveCustomizeInterface() ) {
			$("#show_wait_processing").hide(); 
			return false;
		}
	} catch ( err ) {
		//alert(err);
		$("#show_wait_processing").hide(); 
	}
	
	try{
		autoSetField('storagelocationCode');
	} catch ( err ) {
		$("#show_wait_processing").hide(); 
	}
	//return false;
	
	if( ! isCandoActionWF() ) {
		$("#show_wait_processing").hide(); 
		return false; 
	}
	var ivIndex = 0;
	var inValidField = new Array();
	for (var fIndex=0; fIndex<document.getElementById(fName).elements.length; fIndex++) { 
		for (var vIndex=0; vIndex<validateField.length; vIndex++)	{
			v = validateField[vIndex];
			if (v[0] == document.getElementById(fName).elements[fIndex].name) {
				sValidate =  v[2];
				sValidate1 = '';
				while (sValidate.length > 0) {
					if (sValidate.indexOf("|") > 0) {
						sValidate1 = sValidate.substring(0, sValidate.indexOf("|"));
						sValidate = sValidate.substring(sValidate.indexOf("|")+1);
					} else {
						sValidate1 = sValidate;
						sValidate = '';
					}
					if (sValidate1 == 'notnull') { 
						if (!checkNull(document.getElementById(fName).elements[fIndex].value)) {
							inValidField[ivIndex++] = new Array(v[1], 'notnull');
						}
					}
					if (sValidate1 == 'numeric') {
						if (!checkNumeric(document.getElementById(fName).elements[fIndex].value)) {
							inValidField[ivIndex++] = new Array(v[1], 'numeric');
						}
					}
					if (sValidate1 == 'date') {
						if (!checkDate(v[3],document.getElementById(fName).elements[fIndex].value)) {
							inValidField[ivIndex++] = new Array(v[1], 'date');
						}
					}
					if (sValidate1 == 'time') {
						if (!checkTime(v[3],document.getElementById(fName).elements[fIndex].value)) {
							inValidField[ivIndex++] = new Array(v[1], 'time');
						}
					}
				} 
			}
		}
	}
	if (ivIndex > 0) {
		url = myJSFunction_js_context+'/jsp/util/display/failure.jsp?count=' + ivIndex + '&info=';
		for (x=0; x<ivIndex; x++) { 
			v = inValidField[x];
			url += '&field' + x + '=' + v[0] + '&type' + x + '=' + v[1];
		}
		var winFailureForm = open(url);
	   if (winFailureForm != null) {
		  if (winFailureForm.opener == null) {
			 winFailureForm = self;
		  }
	   }
	   $("#show_wait_processing").hide(); 
	   return false;
	} else {
		if(redsavechangeeba2()==false) {
			alertSave();
			return false;
		} else {
			return true;
		}
	}
}

function isSpace(inp) {
	space=true;
	s=inp;
	for(ii=0;ii<s.length;ii++)
		   if(s.charAt(ii)!=" ")
			   space=false;
    return space;
}

function checkNull(s) {
	if (isSpace(s)) {
		return false;
	} else {
		return true;
	}
}

function checkNumeric(n) {
	if (checkNull(n))	{
		return !isNaN(n);
	} else {
		return false;
	}
}

function splitDateYY(dataValue) {
   var txtDate = dataValue;
   var i = 0, l = txtDate.indexOf("/", i);
   var _d, _m, _y, pass = true;
   try {
      _d = txtDate.substring(i, l);
      i = l+1; l = txtDate.indexOf("/", i);
      _m = txtDate.substring(i, l);
      i = l+1;
      _y = txtDate.substring(i);
	  _y = _y*1 + 2000;
      if (_y < 1900 || _y >3000) {
         pass = false;
      } else
      if (_m==2) {
         if (_y % 4 == 0) {
            if (_d < 1 || _d > 29) {
               pass = false;
            }
         } else {
            if (_d < 1 || _d > 28) {
               pass = false;
            }
         }
      } else if (_m==4 || _m==6 || _m==9 || _m==11) {
         if (_d < 1 || _d > 30) {
            pass = false;
         }
      } else if (_m==1 || _m==3 || _m==5 || _m==7 || _m==8 || _m==10 || _m==12) {
         if (_d < 1 || _d > 31) {
            pass = false;
         }
      } else {
         pass = false;
      }
   } catch (Exception) {
      return false;
   }
   if (pass) {
      return true;
   } else {
      return false;
   }
}

function splitDateYYYY(dataValue) {
   var txtDate = dataValue;
   var i = 0, l = txtDate.indexOf("/", i);
   var _d, _m, _y, pass = true;
   try {
      _d = txtDate.substring(i, l);
      i = l+1; l = txtDate.indexOf("/", i);
      _m = txtDate.substring(i, l);
      i = l+1;
      _y = txtDate.substring(i);
      if (_y < 1900 || _y >3000) {
         pass = false;
      } else
      if (_m==2) {
         if (_y % 4 == 0) {
            if (_d < 1 || _d > 29) {
               pass = false;
            }
         } else {
            if (_d < 1 || _d > 28) {
               pass = false;
            }
         }
      } else if (_m==4 || _m==6 || _m==9 || _m==11) {
         if (_d < 1 || _d > 30) {
            pass = false;
         }
      } else if (_m==1 || _m==3 || _m==5 || _m==7 || _m==8 || _m==10 || _m==12) {
         if (_d < 1 || _d > 31) {
            pass = false;
         }
      } else {
         pass = false;
      }
   } catch (Exception) {
      return false;
   }
   if (pass) {
      return true;
   } else {
      return false;
   }
}

function checkDate(formatType, dataValue) {
  if(formatTypeModel[formatType][1] == 'dd/mm/yyyy') {
		return splitDateYYYY(dataValue);
  }
  if(formatTypeModel[formatType][1] == 'dd/mm/yy') {
		return splitDateYY(dataValue);
  }
}

			//prae20201110
			function checkDateFormat(dataValue) {//yyyy-mm-dd
			   var txtDate = dataValue;
			   var i = 0, l = txtDate.indexOf("-", i);
			   var _d, _m, _y, pass = true;
			   try {

				   _y = txtDate.substring(i, l);
				   i = l+1; l = txtDate.indexOf("-", i);
				   _m = txtDate.substring(i, l);
				   i = l+1;
				   _d = txtDate.substring(i);

				  if (_y < 1900 || _y >3000) {
					 pass = false;
				  } else
				  if (_m==2) {
					 if (_y % 4 == 0) {
						if (_d < 1 || _d > 29) {
						   pass = false;
						}
					 } else {
						if (_d < 1 || _d > 28) {
						   pass = false;
						}
					 }
				  } else if (_m==4 || _m==6 || _m==9 || _m==11) {
					 if (_d < 1 || _d > 30) {
						pass = false;
					 }
				  } else if (_m==1 || _m==3 || _m==5 || _m==7 || _m==8 || _m==10 || _m==12) {
					 if (_d < 1 || _d > 31) {
						pass = false;
					 }
				  } else {
					 pass = false;
				  }
			   } catch (Exception) {
				  return false;
			   }
			   if (pass) {
				  return true;
			   } else {
				  return false;
			   }
			}
/*
function splitTimeHH_MM(tt) {
   
   var txTime = tt;
  if (txTime.indexOf(":", i) <= 0) return false;
		 t1 = txTime;
		while (t1.length > 0) {
			try	{
				if (t1.indexOf(":") > 0) {
				
				} catch (Exception) {
					return false;
				}
				
				
   var i = 0, l = txTime.indexOf(":", i);
   var _h, _m, pass = true;
   try {
      _h = txTime.substring(i, l);
      i = l+1;
      _m = txTime.substring(i);
     if ( _m > 60) {
            pass = false;
   	}
   } catch (Exception) {
      return false;
   }
   if (pass) {
      return true;
   } else {
      return false;
   }
}
*/
//BANK 30 August 2004   
function splitTimeHH_MM(tt) {
	var txTime = tt;
	var i = 0;
	if (txTime.indexOf(":", i) <= 0) return false;
	_h = txTime.substring(0,txTime.indexOf(":"));
	_m = txTime.substring((txTime.indexOf(":")+1));
  
	if(isNaN(_h) || isNaN(_m)) return false;
	if( _h < 0 || _m < 0 ) return false; 
	if(_h>=24 || _m>=60) return false;
	return true;
}

function splitTimeHH_MM_SS(tt) {
	var txTime = tt;
	var i = 0;
	if (txTime.indexOf(":", i) <= 0) return false;
	_h = txTime.substring(0,txTime.indexOf(":"));
	_mands = txTime.substring((txTime.indexOf(":")+1));
	_m = _mands.substring(0,_mands.indexOf(":"));
	_s = _mands.substring((_mands.indexOf(":")+1));
  
	if(isNaN(_h) || isNaN(_m) || isNaN(_s)) return false;
	if( _h < 0 || _m < 0 || _s < 0 ) return false; 
	if(_h >= 24 || _m >= 60 || _s >= 60 ) return false;
// alert(_h+":"+_m+":"+_s);
   return true;
}


function checkTime(formatType, tt) {
	if(formatTypeModel[formatType][1] == 'hh:mm') {
		return splitTimeHH_MM(tt); 
	}
	if(formatTypeModel[formatType][1] == 'hh:mm:ss') {
		return splitTimeHH_MM_SS(tt); 
	}
}

function trim(str){ 
   return str.replace(/^\s*|\s*$/g,"");
}

function getStringArray(data, separator) {
	var value = new Array();
    if (data != null){
		data = trim(data);
        var x = data.length+separator.length;
        var tmpData = new Array((x<1?1:x));
        var count = 0, num = data.indexOf(separator);
        var tempData,temp;

        if (num != -1) {
            tempData = data.substring(0,num);
            var xtempdata=trim(tempData);
            if(xtempData == "" ) {
               tmpData[count] = tempData;
            } else {
               tmpData[count] = xtempdata;
            }
            data = data.substring(num+separator.length, data.length);
            data = trim(data);
            count++;
            while (num != -1) {
				num = data.indexOf(separator);
				if (num == -1) {
					var xtempData = trim(data);
					if(xtempData == "" ) {
						tmpData[count] = data;
					} else {
						tmpData[count] = trim(xtempData);
					}
					count++;
				} else {
					tempData = data.substring(0,num);
					var x=trim(tempData);
					if(x == "") {
						tmpData[count] = tempData;
					} else {
						tmpData[count] = x;
					}
					data = data.substring(num+separator.length, data.length);
					count++;
				}
			}
		} else {
			tmpData[0] = data;
			count++;
		}
		value = new Array(count);
		for (var y = 0 ; y < count ; y++ ) {
			value[y] = tmpData[y];
		}
	}
	return value;
}

function utf8ToTis620(orgString) {
	/*
	if (window.DOMParser) { //////////Firefox, Chrome, Opera, Safari				
		var returnSt = "";
		for(var i=0; i<orgString.length ; i++) {
			var uniCode = orgString.charCodeAt(i);
			var chr =  orgString.charAt(i);
			if(  (uniCode>=3585)   &&  (uniCode<=3675) )  {
				chr = String.fromCharCode(uniCode - 3424);											
			}
			returnSt += chr;
		}
		return returnSt;
	} else {
								//////////Internet Explorer
		var returnSt = "";
		for(var i=0; i<orgString.length ; i++) {
			var uniCode = orgString.charCodeAt(i);
			var chr =  orgString.charAt(i);						
			if(  (uniCode>=3585)   &&  (uniCode<=3675) )  {
				chr = "%"+ (uniCode - 3424).toString(16) ;				
			}
			returnSt += chr;
		}
		return returnSt;				
	}*/
	return orgString;
}

function hideSavePic() {
	document.getElementById("save_alert").innerHTML = "";
}

var page_boundary = (document.all) ? 0 : 1;
var pointer;

function doDetectChange() {
	src = event.srcElement;
	pointer = src.parentElement.style;
	if (pointer) {
			/*pointer = event.srcElement.parentElement.style;
			X = event.offsetX;
			Y = event.offsetY;
			// document.disp.src.value = src.getAttribute("src").toString();
			document.getElementById("disp").item("xpos").value = X;
			document.getElementById("disp").item("ypos").value = Y;*/
			//
			// compareData();
	}
}

if (page_boundary) {
	document.captureEvents(Event.MOUSEDOWN | Event.MOUSEMOVE | Event.MOUSEUP);
		// document.captureEvents(Event.MOUSEMOVE);
}

	//..................................................................................................................................................................................... //
	//
	// PRE-DEFINE DATA TYPE : THIS SHOULD BE THE SAME AS DEFINE IN DisplayFormatterData.class !
	//..................................................................................................................................................................................... //

	var th_shortm = new Array("เ", "ิ", "ี",  "ม", "ก", "ม", "พ", "ส", "ต", "ธ","ค", "ย");
	var th_longm = new Array("ร", "ภ", "น", "ษ", "ฤ", "ถ", "ฏ","ง","ล", "ศ", "จ", "ว", "า", "ุ", " ์", "ี",  "ิ",  "ั", "ุ");
	var en_shortm = new Array("j", "a", "n", "f", "e", "b", "m", "r", "p", "y", "j", "u", "l", "g", "s", "o", "c", "y", "v", "d");

	var th_smonth_array = new Array("มค", "กพ", "มีค", "เมย", "พค", "มิย", "กค", "สค", "กย", "ตค", "พย", "ธค");
	var th_lmonth_array = new Array("มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม");
	var en_smonth_array = new Array("jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec");
	var en_lmonth_array = new Array("january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december");

	var hm_time = "hm_time";
	var hms_time = "hms_time";
	var date_hms_time = "date_hms_time";

	var integer_var = "integer";
	var double_var = "double";
	var text_var = "text";
	var comma_integer_var = "comma_integer";
	var comma_double_var = "comma_double";
	var comma_zero_shape_integer_var = "comma_zero_shape_integer";
	var comma_zero_shape_decimal_var = "comma_zero_shape_decimal";
	var comma_prefix = "comma_";

	var slash_thai_digit_month_short_year = "slash_thai_digit_month_short_year";
	var slash_thai_digit_month_long_year = "slash_thai_digit_month_long_year";

	var slash_eng_digit_month_short_year = "slash_eng_digit_month_short_year";
	var slash_eng_digit_month_long_year = "slash_eng_digit_month_long_year";

	var space_thai_short_month_short_year = "space_thai_short_month_short_year";
	var space_thai_short_month_long_year = "space_thai_short_month_long_year";
	var space_thai_long_month_long_year = "space_thai_long_month_long_year";

	var space_eng_short_month_short_year = "space_eng_short_month_short_year";
	var space_eng_short_month_long_year = "space_eng_short_month_long_year";
	var space_eng_long_month_long_year = "space_eng_long_month_long_year";

	//......................................................................END DATA TYPE ................................................................................. //

	function mapToRedType(dtype) {
		if (dtype == "labelTimeHM" || dtype == "textTimeHM")
			dtype = hm_time;
		else if (dtype == "textTimeHMS")
			dtype = hms_time;
		else if (dtype == "text")
			dtype = text_var;
		else if (dtype == "labelDateTimeHMS" || dtype == "labelDateTimeHMSH" || dtype == "textDateTimeHMS")
			dtype = date_hms_time;
		else if (dtype == "textDate" || dtype == "labelDate" || dtype == "labelDateC" || dtype == "labelDateH")
			dtype = slash_eng_digit_month_long_year;
		else if (dtype == "labelNumber" || dtype == "labelNumberL" || dtype == "textNumber")
			dtype = integer_var;
		else if (dtype == "labelNumber2p" || dtype == "labelNumber2pL" || dtype == "labelNumber2pLH" 
			  || dtype == "labelNumber2pR" || dtype == "textNumber2p")
			dtype = double_var + "5x";/////dtype = double_var;/////kitisk
		else if (dtype == "labelNumber5p" || dtype == "labelNumber5pL" || dtype == "labelNumber5pLH" 
			  || dtype == "labelNumber5pR" || dtype == "textNumber5p")
			dtype = double_var + "5x";
		else if (dtype == "eba_labelNumber" ||  dtype == "eba_labelNumberL")
			dtype = comma_zero_shape_integer_var;
		else if (dtype == "eba_labelNumber2p" ||  dtype == "eba_labelNumber2pL" || dtype == "eba_labelNumber2pLH" || dtype == "eba_labelNumber2pR" || dtype == "eba_textNumber2p")
			dtype = comma_zero_shape_decimal_var;
		else if (dtype == "eba_labelNumber5p" ||  dtype == "eba_labelNumber5pL" || dtype == "eba_labelNumber5pLH" || dtype == "eba_labelNumber5pR" || dtype == "eba_textNumber5p")
			dtype = comma_zero_shape_decimal_var+"5x";
		else
			dtype = "";
		return dtype;
	}

	function initTypeFormatDef() {
		/*var type_arr = new Array();
		var count = 0, flag;
		for (var i=0; i<js_formats.length; i++) {
			flag = isArrayContain(type_arr, js_formats[i]);
			if (flag && js_formats[i] != "") {
				type_arr[count] = js_formats[i];
				count++;
			}
		}
		alert(type_arr);*/
	}

	function isDataChange() {
		var num = 0, count = 0;
		var new_arr = new Array();
		for (var i=0; i<fields_change.length; i++) {
			if (fields_change[i] == "")
				num++;
			else {
				new_arr[count] = fields_change[i];
				count++;
				// break;
			}
		}
		var flag = true;
		if (num == fields_change.length)
			flag = false;
		fields_change = new_arr;
		return flag;
	}

	function gotoOrgVal(form, field) { // html select ( combobox ) element only !
		var disp_field = field_disp_prefix + field;
		var org_field = field_org_prefix + field;
		var org_val =  document.getElementById(form).elements[org_field].value;//document.getElementById(form).document.getElementById(org_field).value;
		var sel = document.getElementById(form).elements[org_field];
		var idx = 0;
		for (var i=0; i<sel.options.length; i++) {
			if (sel.options[i].value == org_val) {
				idx = i;
				break;
			}
		}
		sel.selectedIndex = idx;
		// alert(sel.selectedIndex + " : " + sel.options[sel.selectedIndex]);
	}


    function downloadKey() {
                // parent.window.frames[0].location = "/red/jsp/util/display/seckey4script.jsp";
                parent.window.frames.item("ctrl_security").location = "/red/jsp/util/display/seckey4script.jsp";
    }

    function checkEncryptField(form, field) {
        downloadKey();
        var seckey = parent.ctrl_security.document.getElementById("security").innerHTML;
		var hidden_field = field;
		var hidden_val = document.getElementById(form).elements[hidden_field].value;//document.getElementById(form).document.getElementById(hidden_field).value;
		if (hidden_val.indexOf("X_") == 0) {
			hidden_val = hidden_val.substring(2);
			document.getElementById(form).elements[hidden_field].value = hidden_val;//document.getElementById(form).document.getElementById(hidden_field).value = hidden_val;
			var disp_field = field_disp_prefix + field;
			document.getElementById(form).elements[disp_field].value = hidden_val;//document.getElementById(form).document.getElementById(disp_field).value = hidden_val;
		}
		// return checkField(form, field, "");
	}

	function formatData(form, hidden, html_elem_type) {
	
		var disp_elem, disp_val, dtype; 
		var fm = document.getElementById(form);
		dtype = fm.elements[field_dtype_prefix + hidden].value;//dtype = fm.document.getElementById(field_dtype_prefix + hidden).value;
			
		dtype = mapToRedType(dtype);
		//alert(field_disp_prefix + hidden+"xxxxxhtml_elem_type>>"+html_elem_type);
		if (html_elem_type == "") {
			disp_elem = fm.elements[field_disp_prefix + hidden];//fm.item(field_disp_prefix + hidden);
			disp_val = disp_elem.value;
		} else if (html_elem_type == "select") {
			try {
	
//e.options[e.selectedIndex].value;

				var temp_fm_em =  document.getElementById(field_disp_prefix + hidden);//fm.elements[ field_disp_prefix + hidden ];
				//alert(document.getElementById(field_disp_prefix + hidden).value);
				disp_elem = temp_fm_em.options[ temp_fm_em.selectedIndex ];//disp_elem = fm.document.getElementById(field_disp_prefix + hidden).options[fm.document.getElementById(field_disp_prefix + hidden).selectedIndex];
				
			} catch (Err) {
				alert("Error in maincontroller.jsp formatData(form, hidden, html_elem_type) Err = " + Err);
			}
			disp_val = disp_elem.value;
		}else{
			disp_elem = fm.elements[field_disp_prefix + hidden];//fm.item(field_disp_prefix + hidden);
			disp_val = disp_elem.value;
		}
		//alert("formatData>disp_val>"+disp_val);
		var hval = format(dtype, disp_val);
		document.getElementById(form).elements[hidden].value = unFormatData( dtype, hval );//document.getElementById(form).item(hidden).value = hval;
		disp_elem.value = hval;
	}

	/*
      formatTypeModel['selectboolean'] = ['boolean',''];
      formatTypeModel['radioboolean'] = ['boolean',''];
	  */

	function unFormatData( type, str ) {
		var pattern = new RegExp("[d][o][u][b][l][e]", "gi");
		if ( pattern.test(type) ) {
			pattern = new RegExp("[^0-9]", "g");
			var digit = type.replace(pattern, "");
			if (digit == "")
				digit = 2;
			return mGetUnNumFmt( str, digit );
		}
		return str;
	}

	function format(type, str) {
		var val, nval, tmp, use_comma = false;
		var pattern = new RegExp("[d][o][u][b][l][e]", "gi");
		//alert(str + " : isDouble : " + pattern.test(type) + " : " + type);
		if (pattern.test(type)) {
			pattern = new RegExp("[^0-9]", "g");
			digit = type.replace(pattern, "");
			if (digit == "")
				digit = 2;
			// alert(str +  " : " + digit);
			if (type.indexOf(comma_prefix) == 0)
				use_comma = !use_comma;
			return formatDouble(str, digit, use_comma);
			//return removeStartZero(formatDouble(str, digit, use_comma));
		} else { 
			// date time
			if (type == hms_time)
				return formatHMSTime(str);
			else if (type == hm_time)
				return formatHMTime(str);
			else if (type == date_hms_time) {
				//var returnStr = formatSlashEngDigitMonthLongYearWithTime(str);				
				var returnStr = myFormatDateValue( str );
				return returnStr;
			}

			// digit month
			else if (type == slash_eng_digit_month_short_year)
				return formatSlashEngDigitMonthShortYear(str);
			else if (type == slash_eng_digit_month_long_year)
				return formatSlashEngDigitMonthLongYear(str);
			else if (type == slash_thai_digit_month_short_year)
				return formatSlashThaiDigitMonthShortYear(str);
			else if (type == slash_thai_digit_month_long_year)
				return formatSlashThaiDigitMonthLongYear(str);

			// alphabic month
			else if (type == space_eng_short_month_short_year)
				return formatSpaceEngShortMonthShortYear(str);
			else if (type == space_eng_short_month_long_year)
				return formatSlashEngShortMonthLongYear(str);
			else if (type == space_eng_long_month_long_year)
				return formatSlashEngLongMonthLongYear(str);
			else if (type == space_thai_short_month_short_year)
				return formatSpaceThaiShortMonthShortYear(str);
			else if (type == space_thai_short_month_long_year)
				return formatSlashThaiShortMonthLongYear(str);
			else if (type == space_thai_long_month_long_year)
				return formatSlashThaiLongMonthLongYear(str);
			// numeric
			else if (type == integer_var)
				return removeStartZero(formatInteger(str, false));
			else if (type == comma_zero_shape_integer_var) {
				val = removeStartZero(formatInteger(str, false));
				return floorZero(val);
			} else if (type.indexOf(comma_zero_shape_decimal_var) == 0) {
				val = removeStartZero(formatInteger(str, false));
				val = floorZero(val);
				pattern = new RegExp("[^0-9]", "g");
				digit = type.replace(pattern, "");
				if (digit == "")
					digit = 2;
				val = insertComma(val);
				val += ".";
				for (var i=0; i<digit*1; i++)
					val += "0";
				// alert(" : " + val);
				return val;
			} else
				return str;
		}
		return str;
	}

	function floorZero(val) { // change 555 -> 560.00000
		if (val.length >= 2) {
			var nval, tmp = val.substring(val.length - 1);
			if ((tmp * 1) >= 5) {
				tmp = val.substring(val.length - 2, val.length - 1);
				tmp = tmp * 1 + 1;
				nval = val.substring(0, val.length - 2) + tmp + "0";
			} else
				nval = val.substring(0, val.length - 1) + "0";
		} else
			nval = val;
		return nval;
	}

	function formatHMTime(str) {
		var arr = splitDateTime(str, ":", "00", "00", "00", true, true);
		return arr[0] + ":" + arr[1];
	}

	function formatHMSTime(str) {
		var arr = splitDateTime(str, ":", "00", "00", "00", true, true);
		return arr[0] + ":" + arr[1] + ":" + arr[2];
	}

	function formatSlashEngDigitMonthLongYearWithTime(str) {
		alert("myJSFunction.js formatSlashEngDigitMonthLongYearWithTime() not use. Replace by myFormatDateValue().");
		str = removeStartString(str, " ");
		if (str.indexOf(":") > 0 && str.indexOf(" ") > 0) {
			var rs = reverseText(str);
			var idx = str.length - rs.indexOf(" ");
			var time; //, idx = str.indexOf(" ");
			if (idx < 0)
				time = "00:00:00";
			else
				//time = formatHMSTime(str.substring(idx + 1));
			time = formatHMSTime(str.substring(idx));
			str = str.substring(0, idx);
		} else if (str.indexOf(":") >= 0 && str.indexOf(" ") < 0) {
			str = "x/x/x ";
			time = str;
		} else
			time = "00:00:00";
		str = getStdEngDate(str);
		str = preFillZero(getDayFromDate(str), 2)+"/"+preFillZero(getMonthFromDate(str), 2)+"/"+getYearFromDate(str); // .substring(2);
		return str + " " + time;
	}

	// start digit date
	function formatSlashEngDigitMonthShortYear(str) {
		str = getStdEngDate(str);
		str = preFillZero(getDayFromDate(str), 2)+"/"+preFillZero(getMonthFromDate(str), 2)+"/"+getYearFromDate(str).substring(2);
		return str;
	}

	function formatSlashEngDigitMonthLongYear(str) {
		str = getStdEngDate(str);
		str = preFillZero(getDayFromDate(str), 2)+"/"+preFillZero(getMonthFromDate(str), 2)+"/"+getYearFromDate(str);
		return str;
	}

	function formatSlashThaiDigitMonthShortYear(str) {
		str = getStdEngDate(str);
		str = preFillZero(getDayFromDate(str), 2)+"/"+preFillZero(getMonthFromDate(str), 2)+"/"+getYearFromDate(str).substring(2);
	}

	function formatSlashThaiDigitMonthLongYear(str) {
		str = getStdEngDate(str);
		var yr = getYearFromDate(str)*1;
		if (yr < 2500)
			yr = 543+yr*1;
		str = preFillZero(getDayFromDate(str), 2)+"/"+preFillZero(getMonthFromDate(str), 2)+"/"+yr;
		return str;
	}
	// end digit date

	// start text date
	function formatSpaceThaiShortMonthShortYear(str) {
		str = getStdEngDate(str);
		var yr = getYearFromDate(str)*1;
		if (yr < 2500)
			yr = 543+yr*1;
		var midx = getMonthFromDate(str)*1;
		str = preFillZero(getDayFromDate(str), 2)+" "+th_smonth_array[midx - 1]+" "+yr.substring(2);
		return str;
	}

	function formatSpaceThaiShortMonthLongYear(str) {
		str = getStdEngDate(str);
		var yr = getYearFromDate(str)*1;
		if (yr < 2500)
			yr = 543+yr*1;
		var midx = getMonthFromDate(str)*1;
		str = preFillZero(getDayFromDate(str), 2)+" "+th_smonth_array[midx - 1]+" "+yr;
		return str;
	}

	function formatSpaceThaiLongMonthLongYear(str) {
		str = getStdEngDate(str);
		var yr = getYearFromDate(str)*1;
		if (yr < 2500)
			yr = 543+yr*1;
		var midx = getMonthFromDate(str)*1;
		str = preFillZero(getDayFromDate(str), 2)+" "+th_lmonth_array[midx - 1]+" "+yr;
		return str;
	}

	function formatSpaceEngShortMonthShortYear(str) {
		str = getStdEngDate(str);
		var midx = getMonthFromDate(str)*1;
		str = preFillZero(getDayFromDate(str), 2)+" "+en_smonth_array[midx - 1]+" "+getYearFromDate(str).substring(2);
		return str;
	}

	function formatSpaceEngShortMonthLongYear(str) {
		str = getStdEngDate(str);
		var midx = getMonthFromDate(str)*1;
		str = preFillZero(getDayFromDate(str), 2)+" "+en_smonth_array[midx - 1]+" "+getYearFromDate(str);
		return str;
	}

	function formatSpaceEngLongMonthLongYear(str) {
		str = getStdEngDate(str);
		var midx = getMonthFromDate(str)*1;
		str = preFillZero(getDayFromDate(str), 2)+" "+en_lmonth_array[midx - 1]+" "+getYearFromDate(str);
		return str;
	}
	// end text date

	function formatInteger(str, use_comma) {
		var idx = str.indexOf(".");
		if (idx >= 0)
			str = str.substring(0, idx);
		str = formatNumber(str);
		if (use_comma)
			str = insertComma(str);
		if (str == "")
			str = "0";
		return str;
	}

	function mGetNumFmt(valueData, digit, use_comma) {
			var nf = new NumberFormat(valueData);
			nf.setPlaces(digit);
			nf.setSeparators(use_comma);
			return nf.toFormatted();
	}

	function mGetUnNumFmt(valueData, aDigit) {
			var nf = new NumberFormat(valueData);
			var digit = 0;

			var fieldNum =mGetUnNumFmt.arguments;
			if(fieldNum.length <= 1){
				digit = 2;
			}else{
				digit = aDigit;				
			}

			nf.setPlaces(digit);
			nf.setSeparators(false);
			return nf.toFormatted();
	}

	function formatDouble(str, digit, use_comma) {
		use_comma = true;
		return mGetNumFmt( str, digit, use_comma );
		/*var pattern, numch = 0;
		if (str == "")
			return str;
		str = formatNumber(str);
		var intv = str, dec = "";
		for (var i=0; i<digit; i++)
			dec += "0";
		// alert(str);
		pattern = new RegExp("[.]", "g");
		if (pattern.test(str)) {
			var idx = str.lastIndexOf(".");
			intv = str.substring(0, idx);
			dec = str.substring(idx + 1);
			dec = postFillZero(dec, digit);
		}
		if (use_comma)
			intv = insertComma(intv);
		if (intv == "")
			intv = "0";
		return intv + "." + dec;*/
	}

	function formatNumber(str) {
		try {
			var pattern;
			if (!isAllDigit(str)) { // this allow  comma and dot !
				pattern = new RegExp("[^0-9.]", "gi");
				str = str.replace(pattern, "");
			} else {
				pattern = new RegExp("[,]", "g");
				str = str.replace(pattern, "");
			}
			return trim(str);
		}  catch( err ) {
			return "0";
		}
	}

	function getStdEngDate(str) {
		var mstr = (getMonth()*1 + 1).toString();
		var arr, dlm, idx, dd, mm, yr, cd = preFillZero(getDay().toString(), 2), cm = preFillZero(mstr, 2), cy = getYear().toString();
		if (str.indexOf("-") > 0 && str.length >= 8) {
			var pt = getUserInputDateStyle(str);
			if (pt.indexOf("_dash_eng_date") > 0) {
				if (pt == "reverse_dash_eng_date") {
					arr = splitDateTime(str, "-", cy, cd, cm, false, false);
					str = arr[2] + "/" + arr[1] + "/" + arr[0];
				} else {
					arr = splitDateTime(str, "-", cd, cm, cy, false, false);
					str = arr[0] + "/" + arr[1] + "/" + arr[2];
				}
			}
		}
		// alert(str);
		dlm = getDelim(str);
		if (dlm != " ")
			str = removeStartString(str, " "); // trim(str);
		arr = splitDateTime(str, dlm, cd, cm, cy, false, true);
		dd = arr[0];
		mm = arr[1];
		yr = arr[2];
		yr = removeStartZero(yr);
		//
		// start mapping string month to digit month
		//
		var pattern = new RegExp("[0-9]", "g");
		// alert(dd + " : " + mm + " : " + yr + " : " + pattern.test(mm));
		if (!pattern.test(mm)) {
			mm = mm.toLowerCase();
			var try_count = 0;
			var mrk = -1;
			var arr = getMonthArray(mm);
			// alert(arr);
			if (arr == th_smonth_array || arr == th_lmonth_array) {
				var pt = new RegExp("[.]", "g"); // remove dot
				mm = mm.replace(pt, "");
			}
			for (var i=0; i<arr.length; i++) {
				if (mm.indexOf(arr[i]) == 0) {
					mm = i*1 + 1;
					mm = preFillZero(mm.toString(), 2);
					// alert("match : " + mm);
					break;
				}
				try_count++;
			}
			if (try_count == arr.length)
				mm = cm;
		}
		 //
		 // end mapping string month to digit month
		 //
		var len = yr.length;
		if (len < 4 && yr != "") {
			if (len > 2) {
				if (yr.indexOf("0") == 0)
					yr = yr.substring(1);
				else
					// yr = yr.substring(0, 2);
					yr = yr.substring(len - 2, len);
			} else if (len == 2) {
				if (yr.indexOf("2") == 0)
					yr = cy.toString().substring(2);
			} else if (len < 2)
				yr = preFillZero(yr, 2);
			yr = "20" + yr;
		} else if (len > 4)  // javascript may know ' len ' as undefined value !
			yr = yr.substring(0, 4);
		// else
		//	yr = cy;
		if (mm*1 == 2) {
			if (yr % 4 == 0) {
				if (dd*1 < 1 || dd*1 > 29)
					dd = cd;
			} else {
				if (dd*1 < 1 || dd*1 > 28)
					dd = cd;
			}
		} else if (mm*1 == 4 || mm*1 == 6 || mm*1 == 9 || mm*1 == 11) {
			if (dd*1 < 1 || dd*1 > 30)
				dd = cd;
		} else {
			if (dd*1 < 1 || dd*1 > 31)
				dd = cd;
		}
		dd = shapeZeroValue(dd, cd);
		mm = shapeZeroValue(mm, cm);
		yr = shapeZeroValue(yr, cy);
		// alert(len + " : " + dd + " : " + mm + " : " + yr + " : " + str);
		return preFillZero(dd, 2)+"/"+preFillZero(mm, 2)+"/"+yr;
	}

	function getUserInputDateStyle(str) {
		var href = "", idx;
		idx = str.indexOf("-");
		if (idx > 0 && idx != str.lastIndexOf("-")) {
			if (idx > 2) // 2004-12-26 // tsunamis !
				return "reverse_dash_eng_date";
			else // 26-12-2004
				return "forward_dash_eng_date";
		}
		for (var i=0; i<th_shortm.length; i++) {
			if (str.indexOf(th_shortm[i]) >= 0) {
				var count = 0;
				for (var j=0; j<th_longm.length; j++) {
					idx = str.indexOf(th_longm[j]);
					if (idx >= 0) {
						break;
					}
					count++;
				}
				if (count == th_longm.length)
					href = "th_shortm";
				else
					href = "th_longm";
			}
		}
		if (href == "") {
			var count = 0;
			for (var i=0; i<en_shortm.length; i++) {
				idx = str.indexOf(en_shortm[i]);
				if (idx >= 0) {
					break;
				}
				count++;
			}
			if (count == en_shortm.length)
				href = "en_longm";
			else
				href = "en_shortm";
		}
		// alert(href + " : " + str);
		return href;
	}

	function getMonthArray(input_str) {
		var style = getUserInputDateStyle(input_str);
		var short_name = true;
		// alert(style + " : " + short_name);
		if (style.indexOf("long") > 0)
			short_name = !short_name;
		var marr;
		if (style.indexOf("en_") == 0) {
			if (short_name)
				marr = en_smonth_array;
			else
				marr = en_lmonth_array;
		} else {
			if (short_name)
				marr = th_smonth_array;
			else
				marr = th_lmonth_array;
		}
		return marr;
	}

	function splitDateTime(str, dlm, c1, c2, c3, replace_tring, fill_zero) { // digit format only !
		var v1, v2, v3, orgstr = removeStartString(str, " "); // str.trim();
		idx = orgstr.indexOf(dlm);
		if (idx <= 0) {
			v1 = c1;
			str = "";
		} else
			v1 = str.substring(0, idx);
		if (idx >= 0)
			str = orgstr.substring(idx+ 1);
		// alert(orgstr + " : " + v1 + " : " + str + " : " + idx);
		idx = str.indexOf(dlm);
		if (idx <= 0) {
			v2 = c2;
			str = "";
		} else
			v2 = str.substring(0, idx);
		if (idx >= 0)
			str = str.substring(idx + 1);
		idx = str.indexOf(dlm);
		var len = str.length;
		if (idx < 0 && len == 0)
			v3 = c3;
		else {
			if (idx > len/2)
				v3 = str.substring(0, idx);
			else
				v3 = str.substring(idx + 1);
		}
		var arr = new Array();
		if (fill_zero) {
			v1 = preFillZero(v1, 2);
			v2 = preFillZero(v2, 2);
		}
		arr[0] = v1;
		arr[1] = v2;
		arr[2] = v3;
		// alert(orgstr + " : " + arr[0] + " : " + arr[1] + " : " + arr[2] + " :" + dlm + ":");
		if (replace_tring) {
			var pattern = new RegExp("[^0-9]", "g");
			for (var i=0; i<arr.length; i++) {
				if (pattern.test(arr[i]))
					arr[i] = arr[i].replace(pattern, "");
			}
		}
		return arr;
	}

	function reverseText(str) { // reoder character !
		var tmp = "";
		for (var i=0; i<str.length; i++) {
			tmp += str.substring(str.length - 1);
			str = str.substring(0, str.length - 1);
		}
		return tmp;
	}

	function getDelim(str) {
		if (str.indexOf("/") >= 0)
			return "/";
		else
			return " ";
	}

	function shapeZeroValue(str, df) {
		var nstr = removeStartZero(str);
		if (nstr == "")
			return df;
		return str;
	}

	function preFillZero(numstr, digit) {
		return fillZero(numstr, digit, false);
	}

	function postFillZero(numstr, digit) {
		return fillZero(numstr, digit, true);
	}

	function fillZero(numstr, digit, post) {
		var pattern = new RegExp("[a-zA-Z_]", "g");
		if (pattern.test(numstr))
			return numstr;
		var len = numstr.length;
		// alert(len + " : " + numstr + " : " + digit); // + " : " + getLength(numstr));
		if (len < digit) {
			var diff = digit*1-len;
			for (var i=0; i<diff; i++) {
				// alert(i + " : " + post);
				if (post)
					numstr += "0";
				else
					numstr = "0" + numstr;
			}
		} else if (len > digit)
			numstr = numstr.substring(0, digit);
		return numstr;
	}

	function removeStartZero(str) {
		var retS = ""; 
		retS = removeStartString(str, "0");
		return retS;
	}

	function removeStartString(aStr, symbol) {
		// if (str == "" || str.indexOf("0") < 0) // not support index with empty string !
		var str = "";
		str = aStr + "";
		if (str == "" || str == "0")
			return str;
		var pattern;
		while (true) {
			pattern = new RegExp("^"+symbol, "g"); // match start with "0"
			if (pattern.test(str))
				str = str.replace(pattern, "");
			else
				break;
		}
		return str;
	}

	function getDay() {
		var date = new Date();
		return date.getDate();
	}

	function getMonth() {
		var date = new Date();
		return date.getMonth();
	}

	function getYear() {
		var date = new Date();
		return date.getFullYear();
	}

	function getDayFromDate(str) { // input argument must be the same pattern as return from getStdEngDate() !
		var idx = str.indexOf("/");
		return str.substring(0, idx);
	}

	function getMonthFromDate(str) {
		var dd,mm, str = str, idx;
		idx = str.indexOf("/");
		str = str.substring(idx + 1);
		idx = str.indexOf("/");
		return str.substring(0, idx);
	}

	function getYearFromDate(str) {
		var dd,mm, nstr = str, idx;
		idx = str.indexOf("/");
		str = str.substring(idx + 1);
		idx = str.indexOf("/");
		return str.substring(idx + 1);
	}

	function insertComma(str) {
		var len = str.length;
		if (str == "" || str.length < 4)
			return str;
		var count = 0, nstr = "";
		for (var i=0; i<len; i++) {
			if (i % 3 == 0 && i != 0)
				nstr = "," + nstr;
			nstr = str.charAt(len-i-1) + nstr;
		}
		if (nstr.indexOf(",") == 0)
			nstr = nstr.substring(1);
		return nstr;
	}

	function trim(str) { // remove all white space including inside the string !
		str = str + "";
		var pattern = new RegExp("[\s+]|[ ]", "g"); // trim() !
		str = str.replace(pattern, "");
		return str;
	}

	function getLength(str) {
		var pattern, count = 0;
		while (str != "") {
			pattern = new RegExp("^[A-Za-z0-9_]|[^A-Za-z0-9_]", "gi");
			if (pattern.test(str)) {
				//str = str.substring(1);
				pattern.compile("^[A-Za-z0-9_]|[^A-Za-z0-9_]", "gi");
				str = str.replace(pattern, "");
				//alert(str);
				count++;
			}
		}
		return count;
	}

	function isAllDigit(str) {
		var pattern = new RegExp("[-]|[,]|[.]", "g"); // accept only minus, dot and comma !
		str = str.replace(pattern, "");
		pattern = new RegExp("[^0-9]", "g");
		var flag = !pattern.test(str);
		return flag;
	}

	function isArrayContain(arr, elem) {
		var flag = false, found = false;
		if (arr.length > 0) {
			for (var i=0; i<arr.length; i++) {
				if (arr[i] == elem) {
					found = !found
					break;
				}
			}
			if (!found)
				flag = !flag;
		} else
			flag = !flag;
		return flag;
	}

	function getStringArrayScript(text,sp){
		var arr =  new Array();
		var cnt=0;
		var tmp =text;
		var index = tmp.indexOf(sp);
		while(index != -1) {
	  		arr[cnt]=tmp.substring(0, index);
			tmp = tmp.substring(index+1,tmp.length);
			index = tmp.indexOf(sp);
			cnt++;
		}
		return arr;
	}

////////////////////////////////////////////////////////////////////////////////////////////////////////

	function check_standard_accept_text_filename(txt){
	  var format = /[^ก-๚ _/._a-\w\t\r\n\t\f]/g;
	  var checkformat = format.test(txt);

	  if (checkformat){
		let her = txt.replace(/[ก-๚ _/._a-\w\t\r\n\t\f]/g,"");
		showErrorMessageCustomizePage('มีอักขระไม่ถูกต้อง : '+her+' (ไม่รับอักขระ: %$?{}()|[]+,@*&;:#)');
		return false;
	  }
	  return true;
	}

	function check_standard_accept_text(txt){
	  ////var format = /[^ก-๚ %$?{}()|\[\]+_/',.@*&;:#_=-\w\t\r\n\t\f]/g;
      var format = /[^\u0E00-\u0E7FA-Za-z0-9 %$?{}()|\[\]+_/',.@*&;:#=\\\- \t\r\n\f]/g;
	  var checkformat = format.test(txt);

	  if (checkformat){
		let her = txt.replace(format,"");
		her = her.length>40? her.substring(0,40)+"...": her;
		var show_error = 'มีอักขระไม่ถูกต้อง : '+her;
		showErrorMessageCustomizePage(show_error);
		return false;
	  }
	  return true;
	}

	var  field_display_name_array = new Array();

	function checkField(form, field, html_elem_type) {
		var dtype_field = field_dtype_prefix + field;
		var disp_field = field_disp_prefix + field;
		var org_field = field_org_prefix + field;
		var disp_val = "";

		if(field=="newCode"){
			var elem = document.getElementById(form).elements[disp_field].value;

			var vg_value = getVG( "CAN_EDIT_ALL_MASTER_CODE" );
			if(vg_value!='Y'){
				if(document.getElementById(form).elements[org_field].value!= '__NEW' && document.getElementById(form).elements[org_field].value!= ''){
					$("#disp_newCode").attr( "onfocus", "showErrorMessagePage('/*er-gen-input-002*/');" );
					$("#disp_newCode").attr( "onblur", "" );
					$("#disp_newCode").prop("readonly", true);
					$("#disp_newCode").attr( "class", "display_master_textbox_readonly" );
				}
			}

			if(document.getElementById(form).elements[org_field].value!=''){//edit

				if(!elem.match(/^([a-z0-9\-\.\_\ \/])+$/i) && elem!='' ){
					//set org code
					alert("รหัส กรอกได้เฉพาะตัวเลข  ตัวอักษรภาษาอังกฤษ _ และ - เท่านั้น");
					document.getElementById(form).elements[disp_field].value = document.getElementById(form).elements[org_field].value;
				}
			}else{//create
				if(!elem.match(/^([a-z0-9\-\.\_\ \/])+$/i) && (html_elem_type!=''&& html_elem_type!='AUTODEFINETYPE') ){//&& html_elem_type==''
					alert("รหัส กรอกได้เฉพาะตัวเลข  ตัวอักษรภาษาอังกฤษ _ และ - เท่านั้น");
					document.getElementById(form).elements[disp_field].value = "";
				}
			}
		} else {
			var elem = document.getElementById(form).elements[disp_field].value;
			if(!check_standard_accept_text( elem )){
				document.getElementById(form).elements[disp_field].focus();
				////return;
			}			
		}

		//alert(html_elem_type+"***checkField******"+field);
		if( html_elem_type == "AUTODEFINETYPE" ) {
			html_elem_type = document.getElementById(form).elements[disp_field].type;
			html_elem_type = html_elem_type.toLowerCase();
			if( html_elem_type.startsWith("select") ) {
					html_elem_type = "select";
			}
		}
		if (html_elem_type == "" || html_elem_type == "text" || html_elem_type == "TEXT") {
			disp_val = document.getElementById(form).elements[disp_field].value;//document.getElementById(form).document.getElementById(disp_field).value;
		} else if (html_elem_type == "select") {
			var sel = document.getElementById(form).elements[disp_field];//document.getElementById(form).document.getElementById(disp_field);
			var indexS = 0;	
			indexS = sel.selectedIndex;			
			if( indexS < 0 ) {
				indexS = 0;
			}
			disp_val = sel.options[indexS].value;
		}else{
			
			disp_val = document.getElementById(form).elements[disp_field].value;
			//alert(disp_val+'###########################'+disp_field);
			
		}
		
		var org_val =  document.getElementById(form).elements[org_field].value;//document.getElementById(form).document.getElementById(org_field).value;
		//alert(org_field+"#############dtype_field>>"+dtype_field);
		
		var dtype = document.getElementById(form).elements[dtype_field].value;//document.getElementById(form).document.getElementById(dtype_field).value;
		//alert("dtype>>"+dtype);
		if (dtype.toLowerCase().indexOf("date") >= 0) {
			var dtime = "", otime = "";
			if (dtype.toLowerCase().indexOf("time") > 0) {
				var idx = disp_val.lastIndexOf(" ");
				if (idx > 0 && disp_val.indexOf(":") > 0) {
					disp_val = disp_val.substring(0, idx);
					dtime = disp_val.substring(idx + 1);
				} else {
					dtime = "00:00:00";
				}
				var idx = org_val.lastIndexOf(" ");
				if (idx > 0 && org_val.indexOf(":") > 0) {
					org_val = org_val.substring(0, idx);
					otime = org_val.substring(org_val.lastIndexOf(" ") + 1);
				} else {
					otime = "00:00:00";
				}
			}
			if (org_val.indexOf("-") > 0) { // in case of dtype is match to xxx_dash_eng_date
				org_val = getStdEngDate(org_val);
				disp_val = getStdEngDate(disp_val);
			}
			disp_val = format(mapToRedType(dtype), disp_val + " " + dtime);
			var dd = preFillZero(getDayFromDate(org_val), 2);
			var mm = preFillZero(getMonthFromDate(org_val), 2);
			var yr = getYearFromDate(org_val);
			org_val = dd + "/" + mm + "/" + yr;
			if (otime != "")
				org_val += " " + otime;
			// alert((disp_val == org_val) + " : " + disp_val + " : " + org_val);
		}
		// use for type debugging when type define as number but data doesn't format as number from server !
		// in this case we use RED type = textNumber5p
		/*else if (dtype.toLowerCase().indexOf("number") >= 0) {
			dtype = mapToRedType(dtype);
			org_val = formatDouble(org_val, 5, false);
			 alert(dtype + " : " + formatDouble(disp_val, 5, false) + " : " + org_val);
		}*/
		// end debugging !
		//alert(disp_val+"@@@@@@@@@@@"+field);
		document.getElementById(form).elements[field].value = disp_val;//document.getElementById(form).document.getElementById(field).value = disp_val;
		var disp_style = document.getElementById(form).elements[disp_field].style;//document.getElementById(form).document.getElementById(disp_field).style;
		 //alert(field+"checkField>>"+disp_val + " : " + org_val);
		if (disp_val != org_val) {
			try{
					fields_change[fields_change.length] = form.toString() + "." + field.toString();
					disp_style.color = "blue";	//disp_style.setAttribute("color","blue");
					var p_ctrl_generic_control = get_ctrl_generic_control_ObjectMyJSFunction();
					if( p_ctrl_generic_control != null ) {
						p_ctrl_generic_control._hasModify = true;
						////parent.ctrl_generic_control._hasModify = true;
						
						// showSavePic();
						//
						// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
						//  FOR TESTING MODE : SET VALID = ALWAYS TRUE
						// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
						//
						var valid = "true"; // document.getElementById(form).document.getElementById(field_valid_prefix + field).value;
						//
						// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
						//  FOR TESTING MODE : SET VALID = ALWAYS TRUE
						// - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -
						//
						if (valid == "true") {
							formatData(form, field, html_elem_type);						
						}
					}
			} catch(err) {
				alert( "myJSFunction.js checkField() = "+err);
			}
			 // else
			//	alert("not require validation");
		} else {
			for (var i=0; i<fields_change.length; i++) {
				if (fields_change[i] == "")
					continue;
				if (fields_change[i] == form.toString() + "." + field.toString()) {
					fields_change[i] = "";
					break;
				}
			}
			// hideSavePic();
			//disp_style.setAttribute("color","black");
			disp_style.color = "black";
		}
		// alert(isDataChange() + " : " + fields_change.length);
	}
	
	//prae 20220620
	function getVG( keyname ) {
   
		var dataURL = "keyname="+keyname;
		var retVG = "";

		$.ajax({
			type: "POST",
			data:dataURL,
			url: "/red/jsp/util/display/getSystemVariable.jsp",
			dataType: "text",
			success: function(rData) {
				if($.trim(rData)!=""){ 
					retVG = $.trim(rData);
				}
			},
			async: false
		});
		
		return retVG;

    }

	function get_ctrl_generic_control_ObjectMyJSFunction( ) {
		 var ctrl_generic_controlObj = null;
		 if( parent.ctrl_generic_control != null && parent.ctrl_generic_control != undefined ) {	
			ctrl_generic_controlObj = parent.ctrl_generic_control;
		 } else {
			ctrl_generic_controlObj = window.opener.parent.parent.ctrl_generic_control;
		 }
		 return ctrl_generic_controlObj;
	}

	function  flushAllField(form) {
		var debugStr = "";
		try {
			if( form == "updateMaster" ) {
					var obj = document.getElementById(form);
					var lenBackup = obj.length;
					var cnt =0;

					if(field_display_name_array.length==0){
						for(i=0; i <  lenBackup ; i++) {
							if( obj.elements[ i ].name.startsWith("disp_") ) {
								field_display_name_array[cnt]= obj.elements[ i ].name.substring(5);
								cnt++;
							}
						}
					}
					
					debugStr = "";
					for(i=0; i <  field_display_name_array.length ; i++) {
							
						var displayfield = "disp_"+field_display_name_array[i];
							//alert(field_display_name_array[i]+'----------------'+displayfield)
							
						debugStr = " form = "+form+", displayfield = "+displayfield;
						try  {				
							
		// ##################################################################################
							var fieldName = document.getElementById( form ).elements[ field_display_name_array[i] ].name;
							var dtype_field = field_dtype_prefix + fieldName;
							var disp_field = field_disp_prefix + fieldName;
							var org_field = field_org_prefix + fieldName;
							var disp_val = "";
							
				
							var html_elem_type = document.getElementById(form).elements[disp_field].type;
							//alert(html_elem_type);
							html_elem_type = html_elem_type.toLowerCase();
							if( html_elem_type.startsWith("select") ) {
								html_elem_type = "select";
								document.getElementById( form ).elements[ displayfield ].value = document.getElementById( form ).elements[ disp_field ].value;
							}else{
								//alert(form+"flushAllField#############"+ displayfield +"#####"+document.getElementById( form ).elements[ displayfield ].value);	
								document.getElementById( form ).elements[ displayfield ].value = document.getElementById( form ).elements[ field_display_name_array[i] ].value;
								
							}
				
		//###################################################################################

							//document.getElementById( form ).elements[ displayfield ].value = document.getElementById( form ).elements[ field_display_name_array[i] ].value;
							checkField( form, fieldName, "AUTODEFINETYPE");
						} catch ( errloop ) {
							alert( "myJSFunction.js flushAllField errloop="+errloop+","+displayfield+", value = " + document.getElementById( form ).elements[ displayfield ].value + ",  ===="+document.getElementById( form ).elements[ field_display_name_array[i] ].value  );			
						}
					}
			}
		} catch ( err ) {
			alert( "myJSFunction.js flushAllField err = "+ err + ", " + debugStr);		
		}
	}

	function checkAllField(form){
		
		if(form=='updateMaster'){ // Add By Oct 2019-06-5 Other Form Not Use Ex checkAllField('DeleteItemFormMaterialItem');
			myJSFunctionConsoleTime('checkAllField('+form+')');
			var obj = document.getElementById(form);
			var lenBackup = obj.length;
			var cnt =0;
			if(field_display_name_array.length==0){
				for(i=0; i <  lenBackup ; i++) {
					if(obj.elements(i).name.indexOf("disp_") > -1) {
						 field_display_name_array[cnt]= obj.elements(i).name.substring(5);
						cnt++;
					}
				}
			}
			for(i=0; i <  field_display_name_array.length ; i++) {
				var typecolor = obj.elements(i).name;
				eval("var x = document.getElementById('"+form+"')."+typecolor+".type;");
				if(x == "text"){
					checkField(form,field_display_name_array[i],"");
				}else{
					checkField(form,field_display_name_array[i], "select");	
				}
			}
			myJSFunctionConsoleTimeEnd('checkAllField('+form+')');
		}
	}

	function getValueMAT(form, field) {
		//alert("getValueMAT document."+form+"."+field+"|");
		//alert(eval("document."+form+"."+field+""));
		try {
			var retValue = null;
			var strValue = "document."+form+"."+field+".value;";
			retValue = eval( strValue );
			if(retValue==null) {
				retValue = 0;
			}	
			return retValue;
		} catch ( err ) {
			alert("form="+form+", field="+field+" myJSFunction.js getValueMAT() Error. Please check this field.");
		}
		return 0;
	}

	function setValueMAT(form, field, data) {
		try {
			var obj = eval("document."+form+"."+field);

			obj.value = data;
			//alert(eval("document."+form+"."+field).value+"###"+field);
			//alert(obj.value+'setValueMAT:'+form+'.'+field+'='+data);
		} catch ( err ) {
			alert("form="+form+", field="+field+" myJSFunction.js setValueMAT() Error. Please check this field.");
		}
	}
////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////END this code copy  from displayMaster///////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////
	function validatelookup(displaykey){
		var obj = displaykey.object;
		var code = obj.getSelectedLookupColumn("code");   
		var name = obj.getSelectedLookupColumn("name");

		if (code!=null || name!=null) {
			obj.setCell(obj.getRow(),obj.getColumn(),code);
			obj.setCell(obj.getRow(),obj.getColumn()+2,name);
		}
	}


	function calendar(url) {
	   var u = myJSFunction_js_context+url;
		winNewForm = open(u,'Selection','directory=no,location=no,menubar=no,status=no,titlebar=no,toolbar=no,scrollbars=no,width=290,height=280,alwaysRaised=yes,resizable=no,screenY=600,screenX=800');
	   if (winNewForm != null) {
		  if (winNewForm.opener == null) {
			 winNewForm = self;
		  }
	   }
	}

	function testlookup(url, dataSend, index) {
	   var u = myJSFunction_js_context+url;
	   var arr =  new Array();
	   var para="";
	   var tmp="";
	   arr =getStringArrayScript(dataSend,"|");
	   for(var i=0;i<arr.length;i++){
		   tmp = "disp_"+arr[i];
			try {
				   para += arr[i]+"*"+document.getElementById(tmp).value+"|";
			} catch ( e ) {
				   alert( "Error not found field name : "+  tmp + "\n\ndataSend : " + dataSend );
			}
	   }
	   /*if( index != "" ) {
			window.open(u+"&sectionx="+index+"&sendData="+para,index);
	   } else {
			window.open(u+"&sendData="+para);
	   }*/
	   para = encodeURIComponent(para);
	   window.open(u+"&sendData="+para+"&sendDataValues=&sendDataValuesOther=", "lookup_autofill_target");
	}

	function swap(sourceList,targetList) {
		 var tmp  = document.all.item(sourceList).value;
		 tmp = trim(tmp);
		//-------------------copy to target------------------------
		if(tmp != ""){
			document.all.item(targetList).options.length+=1;
			document.all.item(targetList).options[document.all.item(targetList).options.length-1].text = document.all.item(targetList).options[document.all.item(targetList).options.length-2].text ;
			document.all.item(targetList).options[document.all.item(targetList).options.length-2].text = tmp ;
			document.all.item(targetList).options[document.all.item(targetList).options.length-2].value = tmp ;
		}
		document.getElementById(sourceList).value="";
	}

	function removeText(sourceList){
		var i,j;
		var tmp  = document.all.item(sourceList).value;
		tmp = trim(tmp);
		i=document.all.item(sourceList).options.selectedIndex;
		j=document.all.item(sourceList).options.length;
		if(tmp != ""){
			for(i=i;i<(j-1);i++){
				document.all.item(sourceList).options[i].text=document.all.item(sourceList).options[i+1].text;
				document.all.item(sourceList).options[i].value=document.all.item(sourceList).options[i+1].value;
			}
			document.all.item(sourceList).options.length-=1;
		}
	}

	function setFieldList(sourceList,fieldName){
		var name ="";
		var i=0;
		var len =document.all.item(sourceList).options.length;
		for(i=0;i<len-1;i++){
			var text =document.all.item(sourceList).options[i].text;
			text = trim(text);
			if(text !=""){
				name = name+text+"|";
			}
		}
		name = name.substring(0,name.lastIndexOf("|"));
		document.getElementById(fieldName).value =name;
	}

/*   function trim(str)
{
   return str.replace(/^\s*|\s*$/g,"");
}*/

	function swapListToList(sourceList,targetList) {
		if((document.all.item(sourceList).options.selectedIndex != -1)&&
		(document.all.item(sourceList).options.selectedIndex != (document.all.item(sourceList).options.length-1))){
		//-------------------copy to target------------------------
			document.all.item(targetList).options.length+=1;
			document.all.item(targetList).options[document.all.item(targetList).options.length-1].text = document.all.item(targetList).options[document.all.item(targetList).options.length-2].text ;
			document.all.item(targetList).options[document.all.item(targetList).options.length-2].text = document.all.item(sourceList).options[document.all.item(sourceList).options.selectedIndex].text ;
			document.all.item(targetList).options[document.all.item(targetList).options.length-2].value = document.all.item(sourceList).options[document.all.item(sourceList).options.selectedIndex].value ;
			//------------remove source that select--------------
			i=document.all.item(sourceList).options.selectedIndex;
			j=document.all.item(sourceList).options.length;
			for(i=i;i<(j-1);i++){
				 document.all.item(sourceList).options[i].text=document.all.item(sourceList).options[i+1].text;
				 document.all.item(sourceList).options[i].value=document.all.item(sourceList).options[i+1].value;
			}
			document.all.item(sourceList).options.length-=1;
		}
	}

	function setFieldListToList(sourceList,fieldName){
		var name ="";
		var i=0;
		var len =document.all.item(sourceList).options.length;
		for(i=0;i<len-1;i++){
			var value =document.all.item(sourceList).options[i].value;
			value = trim(value);
			if(value !=""){
				name = name+value+"|";
			}
		}
		name = name.substring(0,name.lastIndexOf("|"));
		document.getElementById(fieldName).value =name;
	}


	function masterPageSelectDateFromCalendar( aLastPickedDateObject, aDisplayName ) {
		var myGlobalSetDate = aLastPickedDateObject.day+"/"+aLastPickedDateObject.month+"/"+aLastPickedDateObject.year;
		var inputDateField = aDisplayName.substring(0, aDisplayName.indexOf("_calendar_inp"));
		document.getElementById( inputDateField ).value = myGlobalSetDate;
		document.getElementById( inputDateField ).focus();
		document.getElementById( inputDateField + "_CalendarDiv" ).innerHTML = "";
		document.getElementById( inputDateField + "_CalendarDiv" ).style.visibility = "hidden";
	}

	function closeMasterPageInputDate( aDisplayName ) {
		var inputDateField = aDisplayName.substring(0, aDisplayName.indexOf("_calendar_inp"));
		document.getElementById( inputDateField + "_CalendarDiv" ).innerHTML = "";
		document.getElementById( inputDateField + "_CalendarDiv" ).style.visibility = "hidden";
	}

	function showMasterPageInputDate( inputDateField ) {
		try {
			if(  document.getElementById( inputDateField + "_CalendarDiv" ).style.visibility == "hidden" ) {
				var w_html = "<input type='text' id='"+inputDateField+"_calendar_inp' style='height:0;width:0;border:none;'/>";
				document.getElementById( inputDateField + "_CalendarDiv" ).style.visibility = "visible";
				document.getElementById( inputDateField + "_CalendarDiv" ).innerHTML = w_html;
				new JsDatePick({
					useMode:2,
					target: inputDateField+"_calendar_inp",
					dateFormat:"%d-%M-%Y"
				});
				document.getElementById( inputDateField + "_calendar_inp" ).focus();
			} else {
				document.getElementById( inputDateField + "_CalendarDiv" ).innerHTML = "";
				document.getElementById( inputDateField + "_CalendarDiv" ).style.visibility = "hidden";
			}
		} catch( error ) {
			alert( "myJSFunction error="+error );
		}
	}

	var current_id;

	function changeCurrent(tableID,L,C,R,LU,CU,RU) {
		try {
		   if (current_id != tableID) {
				document.getElementById(tableID+"left").src=  L;
				document.getElementById(tableID+"center").background=  C;
				document.getElementById(tableID+"right").src=  R;
				document.getElementById(current_id+"left").src=  LU;
				document.getElementById(current_id+"center").background=  CU;
				document.getElementById(current_id+"right").src=  RU;
			  current_id = tableID;
		   }
		 }catch (Exception){}
	}

	var constrainArr = new Array();
	var chkConstrainArr = new Array();
	var chkConstrainFieldArr = new Array();

	function removeConstrainErrorByField( field ) {
		 if( chkConstrainFieldArr[ field ] != null ) {
			 for(var i=0;i<chkConstrainFieldArr[ field ].length;i++){
					removeConstrainError( field, chkConstrainFieldArr[ field ][i] );
			 }
			 var idx = chkConstrainFieldArr.indexOf( field );
			 chkConstrainFieldArr.splice(idx);
		 }
	}

	function  removeConstrainError(field,constrain) {	
		/*var aa =constrainArr.slice()+"";
		constrainArr =getStringArrayConstrain(aa,",",field+"|"+constrain);*/
		/*var bb =chkConstrainArr.slice()+"";
		chkConstrainArr =getStringArrayConstrain(bb,",",field);*/
		var rIdx = constrainArr.indexOf( field+"|"+constrain );
		if( rIdx > -1 ) { 
			constrainArr.splice( rIdx );
		}
		rIdx = constrainArr.indexOf( field );
		if( rIdx > -1 ) { 	
			chkConstrainArr.splice( rIdx );
		}
		if(field.indexOf(".")==-1){
			document.getElementById('disp_'+field).style.backgroundColor = "#FFFFFF";
		}
	}

	function  addConstrainErrorByField(field, constrain) {		
		if(  chkConstrainFieldArr[ field ] == null  ) {
			 chkConstrainFieldArr[ field ] = new Array();  	
		} 
		if( chkConstrainFieldArr[ field ].indexOf( constrain ) == -1 ) {
			chkConstrainFieldArr[ field ][ chkConstrainFieldArr.length ] = constrain; 
		}
	}

	function  addConstrainError(field, constrain) {
		/*var already=false;
		var cValue = field+"|"+constrain:
		for(var i=0;i<constrainArr.length;i++){
			if(constrainArr[i] == cValue){
				already =true;
				break;
			}
		}
		if(!already){			    
			constrainArr[ constrainArr.length ] = cValue;
			chkConstrainArr[ chkConstrainArr.length ] = field;
		}*/

		/***Set Check Field***/
		if( chkConstrainArr.indexOf( field ) == -1 ) {
			chkConstrainArr[ chkConstrainArr.length ] = field;
		}
		/***Set Check Field And Constrain***/
		var cValue = field+"|"+constrain;
		if( constrainArr.indexOf( cValue ) == -1 ) {
			constrainArr[ constrainArr.length ] = cValue; 
			addConstrainErrorByField(field, constrain);
		}
	}

	function chkConstrainInputValue(){
		var chk;
		if(constrainArr.length>0){
			for(var i=0;i<chkConstrainArr.length;i++){
					if(chkConstrainArr[i].indexOf(".")==-1){
						document.getElementById('disp_'+chkConstrainArr[i]).style.backgroundColor = "#F6A864";
					}
			}
			return false;
		} else {
			return  true;
		}
	}

	function chkConstrain(){
		try {
			var chk;
			var chkInputValidationValue = false; 
			try {
				chkInputValidationValue = chkInputValidation(); 
			} catch( err ) {
			}
			var chkConstrainValue = chkConstrainInputValue();
			if( chkInputValidationValue && chkConstrainValue ) {
				return true;
			} else {
				$("#show_wait_processing").hide(); 
				return  false;
			}
		} catch(err) {
				$("#show_wait_processing").hide(); 
				alert( "myJSFunction chkConstrain() err = " + err );	
		}
		$("#show_wait_processing").hide(); 
		return  false;
	}

	function replaceAll( str, from, to ) {
		var idx = str.indexOf( from );
		while ( idx > -1 ) {
			str = str.replace( from, to );
			idx = str.indexOf( from );
		}
		return str;
	}

	function linkUpload(nameWork,textName) {
		var u = myJSFunction_js_context+"/jsp/util/display/upload.jsp?nameWork="+nameWork+"&textName="+textName;
		window.open(u);
	}

	function _popupEditPage(url){
		url = replaceAll(url,"&","%26");
		var thetime = new Date( );
		var isEdit = "";
		if(url.indexOf("itemNo_level2")>0){
			isEdit = "isEdit=\"yes\"&";
		}
			//alert("is = "+isEdit);
		var u = myJSFunction_js_context+"/jsp/util/display/popup.jsp?"+isEdit+"url="+url;
		//alert("u = "+u);
		popup =open(u,"popup"+thetime.getTime(),"toolbar=0,scrollbars=1,location=1,statusbar=1,menubar=1,resizable=1,width=500,height=300");

		if (popup != null) {
			if (popup.opener == null) {
				popup = self;
			}
	   }
	}

	function getStringArrayConstrain(text,sp,chk){
		 var arr =  new Array();
		 var cnt=0;
		 var tmp =text;
		  var index = tmp.indexOf(sp);
		  while(index != -1) {
			 if(tmp.substring(0, index)!=chk){
				arr[cnt]=tmp.substring(0, index);
				cnt++;
			 }
			 tmp = tmp.substring(index+1,tmp.length);
			 index = tmp.indexOf(sp);
		  }
		  if(tmp!=chk && trim(tmp)!="")arr.push(tmp);
		  return arr;
	}


// mredkj.com
	function NumberFormat(num, inputDecimal){
		this.VERSION = 'Number Format v1.5.4';
		this.COMMA = ',';
		this.PERIOD = '.';
		this.DASH = '-'; 
		this.LEFT_PAREN = '('; 
		this.RIGHT_PAREN = ')'; 
		this.LEFT_OUTSIDE = 0; 
		this.LEFT_INSIDE = 1;  
		this.RIGHT_INSIDE = 2;  
		this.RIGHT_OUTSIDE = 3;  
		this.LEFT_DASH = 0; 
		this.RIGHT_DASH = 1; 
		this.PARENTHESIS = 2; 
		this.NO_ROUNDING = -1 
		this.num;
		this.numOriginal;
		this.hasSeparators = false;  
		this.separatorValue;  
		this.inputDecimalValue; 
		this.decimalValue;  
		this.negativeFormat; 
		this.negativeRed; 
		this.hasCurrency;  
		this.currencyPosition;  
		this.currencyValue;  
		this.places;
		this.roundToPlaces; 
		this.truncate; 
		this.setNumber = setNumberNF;
		this.toUnformatted = toUnformattedNF;
		this.setInputDecimal = setInputDecimalNF; 
		this.setSeparators = setSeparatorsNF; 
		this.setCommas = setCommasNF;
		this.setNegativeFormat = setNegativeFormatNF; 
		this.setNegativeRed = setNegativeRedNF; 
		this.setCurrency = setCurrencyNF;
		this.setCurrencyPrefix = setCurrencyPrefixNF;
		this.setCurrencyValue = setCurrencyValueNF; 
		this.setCurrencyPosition = setCurrencyPositionNF; 
		this.setPlaces = setPlacesNF;
		this.toFormatted = toFormattedNF;
		this.toPercentage = toPercentageNF;
		this.getOriginal = getOriginalNF;
		this.moveDecimalRight = moveDecimalRightNF;
		this.moveDecimalLeft = moveDecimalLeftNF;
		this.getRounded = getRoundedNF;
		this.preserveZeros = preserveZerosNF;
		this.justNumber = justNumberNF;
		this.expandExponential = expandExponentialNF;
		this.getZeros = getZerosNF;
		this.moveDecimalAsString = moveDecimalAsStringNF;
		this.moveDecimal = moveDecimalNF;
		this.addSeparators = addSeparatorsNF;
		if (inputDecimal == null) {
			this.setNumber(num, this.PERIOD);
		} else {
			this.setNumber(num, inputDecimal); 
		}
		this.setCommas(true);
		this.setNegativeFormat(this.LEFT_DASH); 
		this.setNegativeRed(false); 
		this.setCurrency(false); 
		this.setCurrencyPrefix('$');
		this.setPlaces(2);
	}
function setInputDecimalNF(val)
{
this.inputDecimalValue = val;
}
function setNumberNF(num, inputDecimal)
{
if (inputDecimal != null) {
this.setInputDecimal(inputDecimal); 
}
this.numOriginal = num;
this.num = this.justNumber(num);
}
function toUnformattedNF()
{
return (this.num);
}
function getOriginalNF()
{
return (this.numOriginal);
}
function setNegativeFormatNF(format)
{
this.negativeFormat = format;
}
function setNegativeRedNF(isRed)
{
this.negativeRed = isRed;
}
function setSeparatorsNF(isC, separator, decimal)
{
this.hasSeparators = isC;
if (separator == null) separator = this.COMMA;
if (decimal == null) decimal = this.PERIOD;
if (separator == decimal) {
this.decimalValue = (decimal == this.PERIOD) ? this.COMMA : this.PERIOD;
} else {
this.decimalValue = decimal;
}
this.separatorValue = separator;
}
function setCommasNF(isC)
{
this.setSeparators(isC, this.COMMA, this.PERIOD);
}
function setCurrencyNF(isC)
{
this.hasCurrency = isC;
}
function setCurrencyValueNF(val)
{
this.currencyValue = val;
}
function setCurrencyPrefixNF(cp)
{
this.setCurrencyValue(cp);
this.setCurrencyPosition(this.LEFT_OUTSIDE);
}
function setCurrencyPositionNF(cp)
{
this.currencyPosition = cp
}
function setPlacesNF(p, tr)
{
this.roundToPlaces = !(p == this.NO_ROUNDING); 
this.truncate = (tr != null && tr); 
this.places = (p < 0) ? 0 : p; 
}
function addSeparatorsNF(nStr, inD, outD, sep)
{
nStr += '';
var dpos = nStr.indexOf(inD);
var nStrEnd = '';
if (dpos != -1) {
nStrEnd = outD + nStr.substring(dpos + 1, nStr.length);
nStr = nStr.substring(0, dpos);
}
var rgx = /(\d+)(\d{3})/;
while (rgx.test(nStr)) {
nStr = nStr.replace(rgx, '$1' + sep + '$2');
}
return nStr + nStrEnd;
}
function toFormattedNF()
{	
var pos;
var nNum = this.num; 
var nStr;            
var splitString = new Array(2);   
if (this.roundToPlaces) {
nNum = this.getRounded(nNum);
nStr = this.preserveZeros(Math.abs(nNum)); 
} else {
nStr = this.expandExponential(Math.abs(nNum)); 
}
if (this.hasSeparators) {
nStr = this.addSeparators(nStr, this.PERIOD, this.decimalValue, this.separatorValue);
} else {
nStr = nStr.replace(new RegExp('\\' + this.PERIOD), this.decimalValue); 
}
var c0 = '';
var n0 = '';
var c1 = '';
var n1 = '';
var n2 = '';
var c2 = '';
var n3 = '';
var c3 = '';
var negSignL = (this.negativeFormat == this.PARENTHESIS) ? this.LEFT_PAREN : this.DASH;
var negSignR = (this.negativeFormat == this.PARENTHESIS) ? this.RIGHT_PAREN : this.DASH;
if (this.currencyPosition == this.LEFT_OUTSIDE) {
if (nNum < 0) {
if (this.negativeFormat == this.LEFT_DASH || this.negativeFormat == this.PARENTHESIS) n1 = negSignL;
if (this.negativeFormat == this.RIGHT_DASH || this.negativeFormat == this.PARENTHESIS) n2 = negSignR;
}
if (this.hasCurrency) c0 = this.currencyValue;
} else if (this.currencyPosition == this.LEFT_INSIDE) {
if (nNum < 0) {
if (this.negativeFormat == this.LEFT_DASH || this.negativeFormat == this.PARENTHESIS) n0 = negSignL;
if (this.negativeFormat == this.RIGHT_DASH || this.negativeFormat == this.PARENTHESIS) n3 = negSignR;
}
if (this.hasCurrency) c1 = this.currencyValue;
}
else if (this.currencyPosition == this.RIGHT_INSIDE) {
if (nNum < 0) {
if (this.negativeFormat == this.LEFT_DASH || this.negativeFormat == this.PARENTHESIS) n0 = negSignL;
if (this.negativeFormat == this.RIGHT_DASH || this.negativeFormat == this.PARENTHESIS) n3 = negSignR;
}
if (this.hasCurrency) c2 = this.currencyValue;
}
else if (this.currencyPosition == this.RIGHT_OUTSIDE) {
if (nNum < 0) {
if (this.negativeFormat == this.LEFT_DASH || this.negativeFormat == this.PARENTHESIS) n1 = negSignL;
if (this.negativeFormat == this.RIGHT_DASH || this.negativeFormat == this.PARENTHESIS) n2 = negSignR;
}
if (this.hasCurrency) c3 = this.currencyValue;
}
nStr = c0 + n0 + c1 + n1 + nStr + n2 + c2 + n3 + c3;
if (this.negativeRed && nNum < 0) {
nStr = '<font color="red">' + nStr + '</font>';
}
return (nStr);
}
function toPercentageNF()
{
nNum = this.num * 100;
nNum = this.getRounded(nNum);
return nNum + '%';
}
function getZerosNF(places)
{
var extraZ = '';
var i;
for (i=0; i<places; i++) {
extraZ += '0';
}
return extraZ;
}
function expandExponentialNF(origVal)
{
if (isNaN(origVal)) return origVal;
var newVal = parseFloat(origVal) + ''; 
var eLoc = newVal.toLowerCase().indexOf('e');
if (eLoc != -1) {
var plusLoc = newVal.toLowerCase().indexOf('+');
var negLoc = newVal.toLowerCase().indexOf('-', eLoc); 
var justNumber = newVal.substring(0, eLoc);
if (negLoc != -1) {
var places = newVal.substring(negLoc + 1, newVal.length);
justNumber = this.moveDecimalAsString(justNumber, true, parseInt(places));
} else {
if (plusLoc == -1) plusLoc = eLoc;
var places = newVal.substring(plusLoc + 1, newVal.length);
justNumber = this.moveDecimalAsString(justNumber, false, parseInt(places));
}
newVal = justNumber;
}
return newVal;
} 
function moveDecimalRightNF(val, places)
{
var newVal = '';
if (places == null) {
newVal = this.moveDecimal(val, false);
} else {
newVal = this.moveDecimal(val, false, places);
}
return newVal;
}
function moveDecimalLeftNF(val, places)
{
var newVal = '';
if (places == null) {
newVal = this.moveDecimal(val, true);
} else {
newVal = this.moveDecimal(val, true, places);
}
return newVal;
}
function moveDecimalAsStringNF(val, left, places)
{
var spaces = (arguments.length < 3) ? this.places : places;
if (spaces <= 0) return val; 
var newVal = val + '';
var extraZ = this.getZeros(spaces);
var re1 = new RegExp('([0-9.]+)');
if (left) {
newVal = newVal.replace(re1, extraZ + '$1');
var re2 = new RegExp('(-?)([0-9]*)([0-9]{' + spaces + '})(\\.?)');		
newVal = newVal.replace(re2, '$1$2.$3');
} else {
var reArray = re1.exec(newVal); 
if (reArray != null) {
newVal = newVal.substring(0,reArray.index) + reArray[1] + extraZ + newVal.substring(reArray.index + reArray[0].length); 
}
var re2 = new RegExp('(-?)([0-9]*)(\\.?)([0-9]{' + spaces + '})');
newVal = newVal.replace(re2, '$1$2$4.');
}
newVal = newVal.replace(/\.$/, ''); 
return newVal;
}
function moveDecimalNF(val, left, places)
{
var newVal = '';
if (places == null) {
newVal = this.moveDecimalAsString(val, left);
} else {
newVal = this.moveDecimalAsString(val, left, places);
}
return parseFloat(newVal);
}
function getRoundedNF(val)
{
val = this.moveDecimalRight(val);
if (this.truncate) {
val = val >= 0 ? Math.floor(val) : Math.ceil(val); 
} else {
val = Math.round(val);
}
val = this.moveDecimalLeft(val);
return val;
}
function preserveZerosNF(val)
{
var i;
val = this.expandExponential(val);
if (this.places <= 0) return val; 
var decimalPos = val.indexOf('.');
if (decimalPos == -1) {
val += '.';
for (i=0; i<this.places; i++) {
val += '0';
}
} else {
var actualDecimals = (val.length - 1) - decimalPos;
var difference = this.places - actualDecimals;
for (i=0; i<difference; i++) {
val += '0';
}
}
return val;
}
function justNumberNF(val)
{
newVal = val + '';
var isPercentage = false;
if (newVal.indexOf('%') != -1) {
newVal = newVal.replace(/\%/g, '');
isPercentage = true; 
}
var re = new RegExp('[^\\' + this.inputDecimalValue + '\\d\\-\\+\\(\\)eE]', 'g');	
newVal = newVal.replace(re, '');
var tempRe = new RegExp('[' + this.inputDecimalValue + ']', 'g');
var treArray = tempRe.exec(newVal); 
if (treArray != null) {
var tempRight = newVal.substring(treArray.index + treArray[0].length); 
newVal = newVal.substring(0,treArray.index) + this.PERIOD + tempRight.replace(tempRe, ''); 
}
if (newVal.charAt(newVal.length - 1) == this.DASH ) {
newVal = newVal.substring(0, newVal.length - 1);
newVal = '-' + newVal;
}
else if (newVal.charAt(0) == this.LEFT_PAREN
&& newVal.charAt(newVal.length - 1) == this.RIGHT_PAREN) {
newVal = newVal.substring(1, newVal.length - 1);
newVal = '-' + newVal;
}
newVal = parseFloat(newVal);
if (!isFinite(newVal)) {
newVal = 0;
}
if (isPercentage) {
newVal = this.moveDecimalLeft(newVal, 2);
}
return newVal;
}
function formatnumber(num,decimal){
var txtdecimal = "";
txt = num+"";
splittxt = txt.split(".");
for (i=0; i<decimal; i++) {txtdecimal += "0";}
if (!splittxt[1]) {returnnum=splittxt[0]+"."+txtdecimal}else{returnnum=splittxt[0]+"."+splittxt[1].slice(0,decimal)}
return returnnum;
}


/*
 * Date Format 1.2.3
 * (c) 2007-2009 Steven Levithan <stevenlevithan.com>
 * MIT license
 *
 * Includes enhancements by Scott Trenda <scott.trenda.net>
 * and Kris Kowal <cixar.com/~kris.kowal/>
 *
 * Accepts a date, a mask, or a date and a mask.
 * Returns a formatted version of the given date.
 * The date defaults to the current date/time.
 * The mask defaults to dateFormat.masks.default.
 */

var dateFormat = function () {
	var	token = /d{1,4}|m{1,4}|yy(?:yy)?|([HhMsTt])\1?|[LloSZ]|"[^"]*"|'[^']*'/g,
		timezone = /\b(?:[PMCEA][SDP]T|(?:Pacific|Mountain|Central|Eastern|Atlantic) (?:Standard|Daylight|Prevailing) Time|(?:GMT|UTC)(?:[-+]\d{4})?)\b/g,
		timezoneClip = /[^-+\dA-Z]/g,
		pad = function (val, len) {
			val = String(val);
			len = len || 2;
			while (val.length < len) val = "0" + val;
			return val;
		};

	// Regexes and supporting functions are cached through closure
	return function (date, mask, utc) {
		var dF = dateFormat;

		// You can't provide utc if you skip other args (use the "UTC:" mask prefix)
		if (arguments.length == 1 && Object.prototype.toString.call(date) == "[object String]" && !/\d/.test(date)) {
			mask = date;
			date = undefined;
		}

		// Passing date through Date applies Date.parse, if necessary
		date = date ? new Date(date) : new Date;
		if (isNaN(date)) throw SyntaxError("invalid date");

		mask = String(dF.masks[mask] || mask || dF.masks["default"]);

		// Allow setting the utc argument via the mask
		if (mask.slice(0, 4) == "UTC:") {
			mask = mask.slice(4);
			utc = true;
		}

		var	_ = utc ? "getUTC" : "get",
			d = date[_ + "Date"](),
			D = date[_ + "Day"](),
			m = date[_ + "Month"](),
			y = date[_ + "FullYear"](),
			H = date[_ + "Hours"](),
			M = date[_ + "Minutes"](),
			s = date[_ + "Seconds"](),
			L = date[_ + "Milliseconds"](),
			o = utc ? 0 : date.getTimezoneOffset(),
			flags = {
				d:    d,
				dd:   pad(d),
				ddd:  dF.i18n.dayNames[D],
				dddd: dF.i18n.dayNames[D + 7],
				m:    m + 1,
				mm:   pad(m + 1),
				mmm:  dF.i18n.monthNames[m],
				mmmm: dF.i18n.monthNames[m + 12],
				yy:   String(y).slice(2),
				yyyy: y,
				h:    H % 12 || 12,
				hh:   pad(H % 12 || 12),
				H:    H,
				HH:   pad(H),
				M:    M,
				MM:   pad(M),
				s:    s,
				ss:   pad(s),
				l:    pad(L, 3),
				L:    pad(L > 99 ? Math.round(L / 10) : L),
				t:    H < 12 ? "a"  : "p",
				tt:   H < 12 ? "am" : "pm",
				T:    H < 12 ? "A"  : "P",
				TT:   H < 12 ? "AM" : "PM",
				Z:    utc ? "UTC" : (String(date).match(timezone) || [""]).pop().replace(timezoneClip, ""),
				o:    (o > 0 ? "-" : "+") + pad(Math.floor(Math.abs(o) / 60) * 100 + Math.abs(o) % 60, 4),
				S:    ["th", "st", "nd", "rd"][d % 10 > 3 ? 0 : (d % 100 - d % 10 != 10) * d % 10]
			};

		return mask.replace(token, function ($0) {
			return $0 in flags ? flags[$0] : $0.slice(1, $0.length - 1);
		});
	};
}();

// Some common format strings
dateFormat.masks = {
	"default":      "ddd mmm dd yyyy HH:MM:ss",
	shortDate:      "m/d/yy",
	mediumDate:     "mmm d, yyyy",
	longDate:       "mmmm d, yyyy",
	fullDate:       "dddd, mmmm d, yyyy",
	shortTime:      "h:MM TT",
	mediumTime:     "h:MM:ss TT",
	longTime:       "h:MM:ss TT Z",
	isoDate:        "yyyy-mm-dd",
	isoTime:        "HH:MM:ss",
	isoDateTime:    "yyyy-mm-dd'T'HH:MM:ss",
	isoUtcDateTime: "UTC:yyyy-mm-dd'T'HH:MM:ss'Z'"
};

// Internationalization strings
dateFormat.i18n = {
	dayNames: [
		"Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat",
		"Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
	],
	monthNames: [
		"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
		"January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"
	]
};

// For convenience...
Date.prototype.format = function (mask, utc) {
	return dateFormat(this, mask, utc);
};

function myFormatDateValue( aStr ) {
	var returnStr = "";
	var now = null;
	try {
		var dateString = aStr,
		dateParts = dateString.split(' '),
		timeParts = dateParts[1].split(':'),
		date;
			    
		if(dateParts[0].indexOf("/")>-1){
			dateParts = dateParts[0].split('/');
			now = new Date(dateParts[2], parseInt(dateParts[1], 10) - 1, dateParts[0], timeParts[0], timeParts[1], timeParts[2]); //new Date(year, month, day, hours, minutes, seconds, milliseconds)
		}else if (dateParts[0].indexOf("-")>-1){
			dateParts = dateParts[0].split('-');
			now = new Date(dateParts[0], parseInt(dateParts[1], 10) - 1, dateParts[2], timeParts[0], timeParts[1], timeParts[2]); //new Date(year, month, day, hours, minutes, seconds, milliseconds)				
		}else{
			now = new Date();
		}
		returnStr = dateFormat(now, "dd/mm/yyyy HH:MM:ss");
		} catch ( err ) {
			now = new Date();
			returnStr = dateFormat(now, "dd/mm/yyyy HH:MM:ss");
		}
		return returnStr;
	}

//############################### MW ###################################
var currentTimestamp = currentDateToTime();
var workHourPerDay = workHourPerDayMW();

//********************** CONSTRAIN *********************************
function checkStarttimeMW(employeeCode,starttime){
	var returnArray = new Array();
	returnArray['code'] = 'pass';
	returnArray['description'] = employeeCode;
		
	if(!isCreateTransaction()){  // If Not Create Then Not Check  
		
		return returnArray;
	}
	if( !checkGreaterCurrentTime(starttime) ){ // Check Starttime >= Currenttime
		returnArray['code'] = 'er-mw-001';
		returnArray['description'] = employeeCode;
		
		return returnArray;
		//return false;
	}
	
	checkOfficeHours(employeeCode,starttime);
	if(resultCheckOfficeHours){ // Check Office Hours
	
		return returnArray;
	}else{
		returnArray['code'] = 'er-mw-002';
		returnArray['description'] = employeeCode;
		
		return returnArray;
		//return false;
	}
	return returnArray;
}

function checkOfficeHours(employeeCode,starttime){
	
	var dataURL = "methodName=checkOfficeHours&employeeCode="+employeeCode+"&starttime="+starttime;

	var result = '';
	resultCheckOfficeHours = false;
	$.ajax({
		type: "POST",
		data:dataURL,
		url: myJSFunction_js_context+"/jsp/util/function/utility_mw.jsp",
		dataType: "text",
		success:function(response) {
					result = response.replace(/^\s*|\s*$/g,"");
					result = (trim(result));
					//alert(result);
					if(result=='true'){
						resultCheckOfficeHours =  true;
					}else{
						resultCheckOfficeHours =  false;
					}
					// return response; // <- tried that one as well
				},
		/*error: _error,*/
		async: false
	});
	return resultCheckOfficeHours;
}

//********************** END CONSTRAIN *********************************
function calculateToHour(leadtime,unit){
	if(unit=='day'){
		return workHourPerDay*leadtime;
	}else if(unit=='hour'){
		return leadtime;
	}
	return leadtime;
}




function findDummyOfficeHours (employeeCode,starttime) {
	var dataURL = "methodName=findDummyOfficeHours&employeeCode="+employeeCode+"&starttime="+starttime;
	var result = '';
	$.ajax({
		type: "POST",
		data:dataURL,
		url: myJSFunction_js_context+"/jsp/util/function/utility_mw.jsp",
		dataType: "text",
		success:function(response) {
					result = response.replace(/^\s*|\s*$/g,"");
				},
		/*error: _error,*/
		async: false
	});
	return result;
}

function workHourPerDayMW () {
	var dataURL = "methodName=workHourPerDay";
	var workDay = 0;
	try {
		$.ajax({
			type: "POST",
			data:dataURL,
			url: myJSFunction_js_context+"/jsp/util/function/utility_mw.jsp",
			dataType: "text",
			success:function(response) {
						result = response.replace(/^\s*|\s*$/g,"");
						
						workDay =  result*1.0;
					},
			/*error: _error,*/
			async: false
		});
    } catch( workHourerr ) {
	    console.log( "myJSFunction.js workHourPerDayMW() Error = " + workHourerr );
    }
	return workDay;
}

function MW_004_FINDFINISHPLAN(employeeCode , start_timestamp, leadtime){

	return findFinishPlanTimestamp(employeeCode,start_timestamp,leadtime);

}


function findFinishPlanTimestamp (employeeCode,starttime,leadtime){
	//alert('dddddd');
	var dataURL = "methodName=findFinishPlanTimestamp&employeeCode="+employeeCode+"&starttime="+starttime+"&leadtime="+leadtime;

	$.ajax({
		type: "POST",
		data:dataURL,
		url: myJSFunction_js_context+"/jsp/util/function/utility_mw.jsp",
		dataType: "text",
		success:function(response) {
					result = response.replace(/^\s*|\s*$/g,"");
					
				},
		/*error: _error,*/
		async: false
	});
		
		//if(result=='null'){
			//addConstrainError('project_start_timestamp', '/*er-mw-001*/'); 	showErrorConstrain();
			//removeConstrainError('project_start_timestamp', '/*er-mw-001*/'); 	
		//}
		return result;
}

function isCreateTransaction (){
	if(document.getElementById("txNo").value=='__NEW'){
		return true;
	}else{
		return false;
	}
}


function checkGreaterCurrentTime(time){
	try{
		if(getValueToTime(time)>= currentTimestamp){
			return true;
		}else{
			return false;
		}
	}catch (Err){
		alert('checkGreaterCurrentTime >>'+Err);
	}
}

function checkGreaterCurrentDate(time){
	try{ //alert(getValueToDate(time)+"@"+currentDate());
		if(getValueToDate(time)>= currentDate() ){
			return true;
		}else{
			return false;
		}
	}catch (Err){
		alert('checkGreaterCurrentDate>>'+Err);
	}
}

function currentDateToTime(){
	var curDateConstrain = new Date();
	curDateConstrain.setMilliseconds(0);
	curDateConstrain.setSeconds(0);
	//	alert('currentDateToTime>>'+curDateConstrain.getTime());
	return curDateConstrain.getTime();
}

function getValueToTime(date){
	//return date;
	if(date.indexOf("/")>-1){
		var ss = date.split("/");
		var day = ss[0]*1;
		var month = (ss[1]*1)-1 ;
		var year = ss[2].substring(0,ss[2].indexOf(" "))*1;
		var time = trim(ss[2].substring(ss[2].indexOf(" ")+1))+":";
		
		var tt = time.split(":");
		var hours = tt[0]*1;
		var minutes = tt[1]*1;
		var seconds = tt[2]*1;
		//alert("//>"+new Date(year, month, day, hours, minutes, seconds, 0).getTime());
		//alert('getValueToTime>>'+(new Date(year, month, day, hours, minutes, 0, 0).getTime()));
		return new Date(year, month, day, hours, minutes, 0, 0).getTime();
	}else if(date.indexOf("-")>-1){
		var ss = date.split("-");
		var year = ss[0]*1;
		var month = (ss[1]*1)-1 ;
		var day = ss[2].substring(0,ss[2].indexOf(" "))*1;
		var time = trim(ss[2].substring(ss[2].indexOf(" ")+1))+":";
		
		var tt = time.split(":");
		var hours = tt[0]*1;
		var minutes = tt[1]*1;
		var seconds = tt[2]*1;
//		alert("-->"+new Date(year, month, day, hours, minutes, seconds, 0).getTime());
		return new Date(year, month, day, hours, minutes, 0, 0).getTime();
	}else{
		curDateConstrain.setMilliseconds(0);
		curDateConstrain.setSeconds(0);
		
		return curDateConstrain.getTime();
	}
//	new Date(year, month, day, hours, minutes, seconds, milliseconds);
}

function currentDate(){
	var curDate = new Date();
	curDate.setHours(0);
	curDate.setMinutes(0);
	curDate.setSeconds(0);
	curDate.setMilliseconds(0);
	return   curDate;
}

function getValueToDate(date){
//return date;
	if(date.indexOf("/")>-1){
		var ss = date.split("/");
		var day = ss[0]*1;
		var month = (ss[1]*1)-1 ;
		var year = ss[2].substring(0,ss[2].indexOf(" "))*1;
		var time = trim(ss[2].substring(ss[2].indexOf(" ")+1))+":";
		
		var tt = time.split(":");
		var hours = tt[0]*1;
		var minutes = tt[1]*1;
		var seconds = tt[2]*1;
		//alert("//>"+new Date(year, month, day, hours, minutes, seconds, 0).getTime());
		//alert('getValueToTime>>'+(new Date(year, month, day, hours, minutes, 0, 0).getTime()));
		return new Date(year, month, day);
	}else if(date.indexOf("-")>-1){
		var ss = date.split("-");
		var year = ss[0]*1;
		var month = (ss[1]*1)-1 ;
		var day = ss[2].substring(0,ss[2].indexOf(" "))*1;
		var time = trim(ss[2].substring(ss[2].indexOf(" ")+1))+":";
		
		var tt = time.split(":");
		var hours = tt[0]*1;
		var minutes = tt[1]*1;
		var seconds = tt[2]*1;
//		alert("-->"+new Date(year, month, day, hours, minutes, seconds, 0).getTime());
		return new Date(year, month, day);
	}else{
		curDateConstrain.setMilliseconds(0);
		curDateConstrain.setSeconds(0);
		
		return new Date();
	}
//	new Date(year, month, day, hours, minutes, seconds, milliseconds);
}

		function calculateHeaderAdjust(itemName) {
			//var itemName = "DeleteItemFormMaterialItem";
			var countRow = _custInf_GetRowCountItem( itemName );
console.log("myJSFunction calculateHeaderAdjust itemName= "+itemName);

			var grid = nitobi.getComponent( itemName );
			var colidx = eval("fieldarr"+itemName+"[\""+"quantity"+"\"]");

			var sumValue = 0.0;
			var sumDiv = 0.0;
			var net_adjust = 0.0;

			var positive_adjust = document.getElementById( "positive_adjust" ).value*1.0;
			var negative_adjust = document.getElementById( "negative_adjust" ).value*1.0;
			var positive_adjust_from_exchangerate = document.getElementById( "positive_adjust_from_exchangerate" ).value*1.0;
			var negative_adjust_from_exchangerate = document.getElementById( "negative_adjust_from_exchangerate" ).value*1.0;
			var positive_adjust_from_otherrate = document.getElementById( "positive_adjust_from_other" ).value*1.0;
			var negative_adjust_from_otherrate = document.getElementById( "negative_adjust_from_other" ).value*1.0;
			net_adjust= ((positive_adjust*1.0) - (negative_adjust*1.0) + (positive_adjust_from_exchangerate*1.0) - (negative_adjust_from_exchangerate*1.0) + (positive_adjust_from_otherrate*1.0) - (negative_adjust_from_otherrate*1.0));
			var txtype = document.getElementById( "txType" ).value;

			var check_adjust = CALCULATE_STANDARD_GETSUMVALUEITEM("adjust_amount", itemName, grid);

			if(check_adjust!=0 && net_adjust==0){
				for( var z=0; z < countRow; z++ ) {
					_custInf_SetValueItem_NotCal( itemName, "adjust_amount", z, 0 );
					if (itemName=="DeleteItemFormMaterialItem") {
						grid.setActiveCell(grid.getCellElement(z,colidx),false);
					} 
				}
				if (itemName=="DeleteItemFormReferenceItem") {
					CALCULATE_STANDARD_FIELD_REFERENCEITEM(itemName);
				}
			}

			var sumAmount = CALCULATE_STANDARD_GETSUMVALUEITEM("netamount_after_vat", itemName, grid);

			var ch_adjust = true;
			if(net_adjust<0 && sumAmount<Math.abs(net_adjust) && itemName=="DeleteItemFormMaterialItem"){
				ch_adjust = false;
				var show_error = "ไม่สามารถปรับปรุงลดหนี้"+"<br>"+"เกินยอดมูลค่าของเอกสารได้";
				showErrorMessageCustomizePage(show_error);
			}
console.log("myJSFunction calculateHeaderAdjust() net_adjust= "+net_adjust);

			if (net_adjust!=0 && ch_adjust){

				for( var z=0; z < countRow; z++ ) {
					_custInf_SetValueItem_NotCal( itemName, "adjust_amount", z, 0 );
				}

				
				/*if(sum_normal_row>0){//have normal or consign
					if(net_adjust<0){//negative adjust
						if(Math.abs(net_adjust)>sum_normal_row){
							check_prorate = true;//Prorate all
						}else{
							check_prorate = false;//Prorate normal or consign
						}
					}else{//positive adjust
						check_prorate = false;//Prorate normal or consign
					}

				}else{
					check_prorate = true;//Prorate all
				}*/

				var fieldName = "adjust_amount";

				sumValue = CALCULATE_STANDARD_GETSUMVALUEITEM("netamount_after_vat", itemName, grid);


				var last_stock = countRow;

myJSFunctionConsoleLog("myJSFunction calculateHeaderAdjust() last_stock= "+last_stock);
myJSFunctionConsoleLog("myJSFunction calculateHeaderAdjust() sumValue= "+sumValue);

				if(sumValue !=0 ){
					var colidx2 = getItemCellColumnIndex( itemName, "netamount_after_vat" );
					for( var z=0; z < last_stock; z++ ) {//<=last_stock
					
							//var amount = _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;//amount
							var amount = _custInf_GetValueItemByColIdx(itemName, colidx2, z)
							var remainValue = (net_adjust - sumDiv) * 1.0;
							
							if( z != (last_stock-1) ) {// z < (countRow-1)
									  var divAmount = _custInf_Round( (amount/sumValue) * net_adjust )*1.0;
										_custInf_SetValueItem_NotCal( itemName, fieldName, z, divAmount );
										sumDiv += divAmount*1.0;

								}else{
									
								_custInf_SetValueItem_NotCal( itemName, fieldName, z, _custInf_Round( remainValue ) );

									}
					}//end for loop
								try{
									if (itemName=="DeleteItemFormMaterialItem") {
									//grid.setActiveCell(grid.getCellElement(z,colidx),false);
									//recal('all');		
									}
									if (itemName=="DeleteItemFormReferenceItem") {
										CALCULATE_STANDARD_FIELD_REFERENCEITEM(itemName);
									}
								} catch ( err ) {
									return false;
								}
							}
					}
				}
		function calculateHeaderAdjustManual(itemName) {
			var countRow = _custInf_GetRowCountItem( itemName );
			var mat_countRow = _custInf_GetRowCountItem( "DeleteItemFormMaterialItem" );

			var sumDiv = 0.0;
			var net_adjust = document.getElementById( "adjust_manual_amount" ).value*1.0;
			console.log( "calculateHeaderAdjustManual net_adjust :" + net_adjust );
			
			var txtype = document.getElementById( "txType" ).value;

			var col_detail = getItemCellColumnIndex( "DeleteItemFormMaterialItem", "detailOrderNo" );
			var col_mat = getItemCellColumnIndex( "DeleteItemFormMaterialItem", "materialCode" );
			var col_adjust_manual_amount = getItemCellColumnIndex( "DeleteItemFormMaterialItem", "adjust_manual_amount" );


			var col_material_detailorderno = getItemCellColumnIndex( itemName, "material_detailorderno" );
			var col_ref_mat = getItemCellColumnIndex( itemName, "materialCode" );
			var col_ref_after = getItemCellColumnIndex( itemName, "amount" );

			for( var z=0; z < mat_countRow; z++ ) {
				var mat_detail = _custInf_GetValueItemByColIdx("DeleteItemFormMaterialItem", col_detail, z);
				var mat_code = _custInf_GetValueItemByColIdx("DeleteItemFormMaterialItem", col_mat, z);
				var mat_adjust_manual_amount = _custInf_GetValueItemByColIdx("DeleteItemFormMaterialItem", col_adjust_manual_amount, z);
				
				var last_stock = 0;
				sumDiv = 0.0;
				var sum_ref = 0;
				for( var z1=0; z1 < countRow; z1++ ) {
					var ref_detail_mat = _custInf_GetValueItemByColIdx(itemName, col_material_detailorderno, z1);
					//var ref_mat = _custInf_GetValueItemByColIdx(itemName, col_ref_mat, z1);
					if(ref_detail_mat==mat_detail){
						sum_ref += _custInf_GetValueItemByColIdx(itemName, col_ref_after, z1);
						last_stock = z1+1;
					}
				}
				//console.log( "calculateHeaderAdjustManual last_stock :" + last_stock );

				//prorate
				if(sum_ref !=0 ){
					var colidx2 = getItemCellColumnIndex( itemName, "amount" );
					for( var z3=0; z3 < last_stock; z3++ ) {
						
						var ref_detail_mat1 = _custInf_GetValueItemByColIdx(itemName, col_material_detailorderno, z3);
						if(ref_detail_mat1==mat_detail){
						
							var amount = _custInf_GetValueItemByColIdx(itemName, colidx2, z3)
							var remainValue = (mat_adjust_manual_amount - sumDiv) * 1.0;

							//console.log( "calculateHeaderAdjustManual z3 :" + z3 );
							//console.log( "calculateHeaderAdjustManual amount :" + amount );
								
							if( z3 != (last_stock-1) ) {
									var divAmount = _custInf_Round( (amount/sum_ref) * mat_adjust_manual_amount )*1.0;
									console.log( "calculateHeaderAdjustManual divAmount :" + divAmount );
									_custInf_SetValueItem_NotCal( itemName, "adjust_manual_amount", z3, _custInf_Round( divAmount ) );
									sumDiv += divAmount*1.0;

							}else{
								console.log( "calculateHeaderAdjustManual remainValue :" + remainValue );
								_custInf_SetValueItem_NotCal( itemName, "adjust_manual_amount", z3, _custInf_Round( remainValue ) );
							}
						}


					}
				}

			}//end prorate

		}//end calculateHeaderAdjustManual


/*function checkSpecialText(txt){
	
	try {
	
			var iChkRemark1 = txt.indexOf("<");
			var iChkRemark2 = txt.indexOf(">");
			if((iChkRemark1 > -1) || (iChkRemark2 > -1)) {
				//alert("ต้องไม่มีเครื่องหมาย < >");
				return false;
			}
		
	} catch( err ) {
		return false;
	}
	return true;
}*/


function checkSpecialText(txt){

	try {
			if(!checkAcceptText(txt)){
				return false;
			}
			var iChkRemark1 = txt.indexOf("<");
			var iChkRemark2 = txt.indexOf(">");
			/*if((iChkRemark1 > -1) || (iChkRemark2 > -1)) {
				alert("ต้องไม่มีเครื่องหมาย < >");
				return false;
			}*/
			if((iChkRemark1 > -1) ) {
				alert("มีอักขระไม่ถูกต้อง: <");
				return false;
			}else if((iChkRemark2 > -1) ) {
				alert("มีอักขระไม่ถูกต้อง: >");
				return false;
			}
		
	} catch( err ) {
		return false;
	}
					console.log('true');
	return true;
}
	
function checkAcceptText(txt){
	//var format = /[^ก-๚ %$?{}()\[\]+_/,.@*&;:#_=-\w\t\r\n\v\f]/g;
	var format =   /[^ก-๚ %$?{}()|\[\]+_/,.@*&;:#_=-\w\t\r\n\t\f]/g;
	var CheckText = format.test(txt);

	if (CheckText){
		//var errorText = txt.replace(/[ก-๚ %$?{}()\[\]+_/,.@*&;:#_=-\w\t\r\n\v\f]/g,"");
		var errorText =   txt.replace(/[ก-๚ %$?{}()|\[\]+_/,.@*&;:#_=-\w\t\r\n\t\f]/g,"");
		
		//showErrorMessageCustomizePage("หมายเหตุมีอักขระไม่ถูกต้อง<br>"+errorText);
		
		mainAlertBarcode('', 'มีอักขระไม่ถูกต้อง: '+errorText);//prae comment 20210521 not function
		//mainAlertBarcode('', `มีอักขระไม่ถูกต้อง: ${errorText}`);
		
		return false;
	}
	return true;
  
}

//############################### END MW ################################

/***********
*
*  Version 2019-11-28 16:50
*
*

###Update Log 2019-11-28 16:30 Prae, Ki
	 1.Calculate Vat_base		    		
	 2.Check quantity = 0

###Update Log 2019-11-28 16:50 Ki
	 1.Delete Comment		    		
###Update Log 2019-12-18
	 1.getRoundNum
	 2.getRoundStr
*/