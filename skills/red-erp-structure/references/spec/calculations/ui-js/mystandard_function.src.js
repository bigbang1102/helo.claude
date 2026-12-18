
function MAXIMUM_EXTRA_DISCOUNT_POS() {
	let vg_exception_materialtype = getSystemParameter("EXCEPTION_MATERIALTYPE_FOR_PRORATE_EXTRA_DISCOUNT");
	let vg_exception_txtype = getSystemParameter("EXCEPTION_TXTYPE_FOR_PRORATE_EXTRA_DISCOUNT");
	let countRow = pos_main_data.items.length;
	let sum_novat_base = 0;
	let sum_vat_base = 0;
	for( let x=0; x<countRow; x++ ) {
		let matCode = pos_main_data.items[x]['productcode'];
		let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT_POS(vg_exception_txtype, vg_exception_materialtype, matCode);

		if (vg_check_prorate=="Y") {
			let vat_amount = getRoundNum(parseFloat(pos_main_data.items[x]['vat_amount']),5);
			let vat_base = getRoundNum(parseFloat(pos_main_data.items[x]['vat_base']),5);
			let novat_base = getRoundNum(parseFloat(pos_main_data.items[x]['total_net']),5);
			if (myCompareDouble(parseFloat(vat_amount),0) == 1) {
				sum_vat_base = sum_vat_base + parseFloat(vat_base);
			} else {
				sum_novat_base = sum_novat_base + parseFloat(novat_base);
			}
		}
	}
	return (getRoundNum(sum_vat_base+sum_novat_base,5));
}

function CLEAR_EXTRA_DISCOUNT_POS() {
	let countRow = pos_main_data.items.length;
	for( let x=0; x<countRow; x++ ) {
		pos_main_data.items[x]['extra_discount_amount'] = 0; 
	}
}

function CHECK_PRORATE_EXTRADISCOUNT_POS(exception_txtype, exception_materialtype, materialcode) {
	let prorate_extra = "Y";
	if (exception_materialtype!=null && !exception_materialtype=="") {
		let mattypeCode = getMaterialInfo(materialcode, "materialtypecode");
		if(exception_materialtype.indexOf("("+mattypeCode+")")>=0 && exception_txtype.indexOf("("+pos_ob_txtype+")")>=0) {
			prorate_extra = "N";
		}
	}
	return prorate_extra;
}

function CALCULATE_STANDARD_EXTRA_DISCOUNT_POS(){
	CLEAR_EXTRA_DISCOUNT_POS();
	let vg_exception_materialtype = getSystemParameter("EXCEPTION_MATERIALTYPE_FOR_PRORATE_EXTRA_DISCOUNT");
	let vg_exception_txtype = getSystemParameter("EXCEPTION_TXTYPE_FOR_PRORATE_EXTRA_DISCOUNT");//getSystemParameter("EXCEPTION_MATERIALTYPE_FOR_PRORATE_EXTRA_DISCOUNT");
	let countRow = pos_main_data.items.length;
	let last_prorate_Row = 0;

	let sum_vat_base = 0;
	let sum_novat_base = 0;
	
	for( let x=0; x<countRow; x++ ) {
		let matCode = pos_main_data.items[x]['productcode'];
		let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT_POS(vg_exception_txtype, vg_exception_materialtype, matCode);

		if (vg_check_prorate=="Y") {
			let vat_amount = _custInf_Round(pos_main_data.items[x]['vat_amount']);
			let vat_base = _custInf_Round(pos_main_data.items[x]['vat_base']);
			let novat_base = _custInf_Round(pos_main_data.items[x]['total_net']);
			if (myCompareDouble(parseFloat(vat_amount),0) == 1) {
				sum_vat_base = sum_vat_base + parseFloat(vat_base);
			} else {
				sum_novat_base = sum_novat_base + parseFloat(novat_base);
			}
			last_prorate_Row = x;
		}
	}
	

	let extraDiscountAmount = parseFloat(pos_main_data.discount_extra['promotion_discount']);
	if(typeof pos_main_data!= undefined &&  typeof pos_main_data.point != undefined && typeof pos_main_data.point['discount_point'] != undefined) {
			extraDiscountAmount +=  (pos_main_data.point['discount_point']*1.0);
	}

	let extra_discount_amount = _custInf_Round(extraDiscountAmount); //_custInf_Round(parseFloat(pos_main_data.discount_extra['promotion_discount']));
	
	let sumValue = sum_vat_base + sum_novat_base; 
	let sumDiv = 0.0;
	
	if (myCompareDouble(parseFloat(extra_discount_amount),0) == 1 ) { //&& sumValue>0){
		if(myCompareDouble(parseFloat(sum_vat_base),parseFloat(extra_discount_amount)) == 0 || myCompareDouble(parseFloat(sum_vat_base),parseFloat(extra_discount_amount)) == 1) {
		
			for( let z=0; z <= last_prorate_Row; z++ ) {
				let matCode = pos_main_data.items[z]['productcode'];
				let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT_POS(vg_exception_txtype, vg_exception_materialtype, matCode);
				if (vg_check_prorate=="Y") {	
					let vat_base = _custInf_Round(pos_main_data.items[z]['vat_base']);
					if (myCompareDouble(parseFloat(vat_base),0) == 1 ) {
						let remainValue = (parseFloat(extra_discount_amount) - sumDiv) * 1.0;
						if( z < (last_prorate_Row) ) {
							let divAmount = _custInf_Round( (parseFloat(vat_base)/parseFloat(sum_vat_base)) * parseFloat(extra_discount_amount) )*1.0;
							//New pos_main_data.items[] Attribute
							pos_main_data.items[z]['extra_discount_amount'] = _custInf_Round(divAmount);
							//set extra_discount_per_unit
							sumDiv += divAmount*1.0;
						} else {
							//New pos_main_data.items[] Attribute
							pos_main_data.items[z]['extra_discount_amount'] = _custInf_Round(remainValue);
							//set extra_discount_per_unit
						}
					}
				}
			}
		}else if(myCompareDouble(parseFloat(sum_vat_base),0) == 0 ){
			for( let z=0; z <= last_prorate_Row; z++ ) {
				let matCode = pos_main_data.items[z]['productcode'];
				let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT_POS(vg_exception_txtype, vg_exception_materialtype, matCode);

				if (vg_check_prorate=="Y") {
					let novat_base = _custInf_Round(pos_main_data.items[z]['total_net']);
					if (myCompareDouble(parseFloat(novat_base),0) == 1) {
						let remainValue = (parseFloat(extra_discount_amount) - sumDiv) * 1.0;
						if( z < (last_prorate_Row) ) {
							let divAmount = _custInf_Round( (parseFloat(novat_base)/parseFloat(sum_novat_base)) * parseFloat(extra_discount_amount) )*1.0;
							//New pos_main_data.items[] Attribute
							pos_main_data.items[z]['extra_discount_amount'] = _custInf_Round(divAmount);
							//set extra_discount_per_unit 
							sumDiv += divAmount*1.0;
						} else {
							//New pos_main_data.items[] Attribute
							pos_main_data.items[z]['extra_discount_amount'] = _custInf_Round(remainValue);
							//set extra_discount_per_unit
						}
					}
				}
			}

		}else if(myCompareDouble(parseFloat(sum_vat_base),0) == 1 && myCompareDouble(parseFloat(sum_vat_base),parseFloat(extra_discount_amount)) == -1 ){
			//VATBASE Prorate with sum_vatbase
			for( let z=0; z <= last_prorate_Row; z++ ) {
				let matCode = pos_main_data.items[z]['productcode'];
				let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT_POS(vg_exception_txtype, vg_exception_materialtype, matCode);

				if (vg_check_prorate=="Y") {	
					let vat_base = _custInf_Round(pos_main_data.items[z]['vat_base']);
					if (myCompareDouble(parseFloat(vat_base),0) == 1) {
						let remainValue = _custInf_Round(parseFloat(sum_vat_base) - parseFloat(vat_base));
						//New pos_main_data.items[] Attribute
						pos_main_data.items[z]['extra_discount_amount'] = vat_base;
						//set extra_discount_per_unit
						sumDiv += vat_base*1.0;
					}
				}
			}

			//NOVAT_BASE
			//IA Edit 20200318
			let remain_extra_discount_amount =  _custInf_Round(parseFloat(extra_discount_amount) - sumDiv);
			for( let z=0; z <= last_prorate_Row; z++ ) {
				let matCode = pos_main_data.items[z]['productcode'];
				let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT_POS(vg_exception_txtype, vg_exception_materialtype, matCode);

				if (vg_check_prorate=="Y") {		
					let novat_base = _custInf_Round(pos_main_data.items[z]['total_net']);
					let vat_base = _custInf_Round(pos_main_data.items[z]['vat_base']);
					//Check only material that no vat (vat_base=0) and total_net>0 (novat_base>0)   
					if (myCompareDouble(parseFloat(novat_base),0) == 1 && myCompareDouble(parseFloat(vat_base),0) == 0) {
						let remainValue = _custInf_Round(parseFloat(extra_discount_amount) - sumDiv) * 1.0;
						if (myCompareDouble(parseFloat(remainValue),0) == 1) {
						if( z < (last_prorate_Row) ) {
								//Use remainValue (deduct extra_discount that prorate to material that have vat_base) for prorate
								//IA Edit 20200318
								//let divAmount = _custInf_Round( (parseFloat(novat_base)/parseFloat(sum_novat_base)) * parseFloat(remainValue) );
								let divAmount = _custInf_Round( (parseFloat(novat_base)/parseFloat(sum_novat_base)) * parseFloat(remain_extra_discount_amount) );
							//New pos_main_data.items[] Attribute
							pos_main_data.items[z]['extra_discount_amount'] = divAmount;
							//set extra_discount_per_unit 
							sumDiv += divAmount*1.0;
						} else {
							//New pos_main_data.items[] Attribute
								//Check item_extra_discount not greater than item.total_net 
								if (myCompareDouble(parseFloat(novat_base),parseFloat(remainValue)) == 1) {
									pos_main_data.items[z]['extra_discount_amount'] = remainValue;
								} else {
									pos_main_data.items[z]['extra_discount_amount'] = novat_base;
								}
							//set extra_discount_per_unit
							}
						}
					}
				}
			}
		}
	}
}


function CALCULATE_ADJUST_VAT_POS() {
	//amount > 0
	if(true) {
		let countRow = pos_main_data.items.length;
		let total_vat_base_inc = 0;
		let check_vat = 0;
		let total_net_bf_vat = 0;
		let total_vat = 0;
		let total_net_af_vat = 0;
		//Actual value
		for( let x=0; x<countRow; x++ ) {
			let vat_rate = _custInf_Round(parseFloat(pos_main_data.items[x]['vat_rate']));
			let vat_base = _custInf_Round(parseFloat(pos_main_data.items[x]['vat_base']));
			let total_net = _custInf_Round(parseFloat(pos_main_data.items[x]['total_net']));
			let extra_discount = 0;
			try {
				extra_discount = _custInf_Round(parseFloat(pos_main_data.items[x]['extra_discount_amount']));
			} catch (error) {
			}
			total_net_af_vat =  total_net_af_vat + (_custInf_Round(parseFloat(total_net) - parseFloat(extra_discount))*1.0);
			let vat_amount = _custInf_Round((parseFloat(vat_base)-parseFloat(extra_discount))*parseFloat(vat_rate)/(100+parseFloat(vat_rate)));
			total_vat = _custInf_Round(parseFloat(total_vat) + parseFloat(vat_amount));
			total_net_bf_vat = _custInf_Round(parseFloat(total_net_af_vat) - parseFloat(total_vat));
		}
		//Vat_type=1 Inc
		if (true) {
			let vat_rate = 0;
			for( let x=0; x<countRow; x++ ) {
				let vat_amount = _custInf_Round(pos_main_data.items[x]['vat_amount']);
				let vat_base = _custInf_Round(parseFloat(pos_main_data.items[x]['vat_base']));
				let extra_discount_amount = _custInf_Round(parseFloat(pos_main_data.items[x]['extra_discount_amount']));
				check_vat = check_vat + parseFloat(pos_main_data.items[x]['total_net']);
                if(myCompareDouble(parseFloat(vat_amount),0) == 1) {
					//total_vat_base_inc = total_vat_base_inc + (Math.round(parseFloat(pos_main_data.items[x]['vat_base'])*100000)/100000) - (Math.round(parseFloat(pos_main_data.items[x]['extra_discount_amount'])*100)/100);
					total_vat_base_inc = total_vat_base_inc + (parseFloat(vat_base) - parseFloat(extra_discount_amount));
					vat_rate = _custInf_Round(parseFloat(pos_main_data.items[x]['vat_rate']));
				}
				//Clear Current Adjust Value
			}

			if(myCompareDouble(parseFloat(check_vat,total_vat_base_inc)) == 0) {
				total_vat_base_inc = getRoundNum(total_vat_base_inc,2);
			}
			//Set New vat_base_amount_include
			pos_main_data.summary['all_vat_base'] = total_vat_base_inc;

			//New value
			let new_net_after_vat = getRoundNum(total_net_af_vat,2);
            let new_vat_amount = (parseFloat(total_vat_base_inc) * parseFloat(vat_rate))/(100+parseFloat(vat_rate));
			new_vat_amount = getRoundNum(new_vat_amount,2);
			let new_net_before_vat = parseFloat(new_net_after_vat) - parseFloat(new_vat_amount);
			
			//Set New Value 
			pos_main_data.summary['total'] = getRoundNum(new_net_after_vat,2);
			pos_main_data.summary['all_vat_amount'] = getRoundNum(new_vat_amount,2);
			pos_main_data.summary['all_before_vat'] = getRoundNum(new_net_before_vat,2);

			//Diff value
			let diff_net_before_vat = _custInf_Round(parseFloat(new_net_before_vat) - parseFloat(total_net_bf_vat));
			let diff_vat = _custInf_Round(parseFloat(new_vat_amount) - parseFloat(total_vat));
			diff_net_after_vat = _custInf_Round(parseFloat(new_net_after_vat) - parseFloat(total_net_af_vat));
			
			//Clear Current Adjust Value
		}
	} 
}



////////////////////////////////////////// STANDARD SCREEN //////////////////////////////////////////



function CHECK_PRORATE_EXTRADISCOUNT(exception_txtype,exception_materialtype, txtype, materialcode) {
	let prorate_extra = "Y";
	if (exception_txtype!=null && !exception_txtype=="" && exception_materialtype!=null && !exception_materialtype=="") {
		let mattypeCode = getMaterialInfo(materialcode, "materialtypecode");
		if(exception_materialtype.indexOf("("+mattypeCode+")")>=0 && exception_txtype.indexOf("("+txtype+")")>=0) {
			prorate_extra = "N";
		}
	}
	return prorate_extra;
}

function MAXIMUM_EXTRA_DISCOUNT(itemName, txtype) {
	let vg_exception_materialtype = getSystemParameter("EXCEPTION_MATERIALTYPE_FOR_PRORATE_EXTRA_DISCOUNT");
	let vg_exception_txtype = getSystemParameter("EXCEPTION_TXTYPE_FOR_PRORATE_EXTRA_DISCOUNT");
	let countRow = _custInf_GetRowCountItem( itemName );
	let sum_novat_base = 0;
	let sum_vat_base = 0;
	for( let x=0; x<countRow; x++ ) {
		let matCode = _custInf_GetValueItem( itemName, "materialCode", (x))
		let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT(vg_exception_txtype, vg_exception_materialtype, txtype, matCode);

		if (vg_check_prorate=="Y") {
			let vat_amount = getRoundNum(_custInf_GetValueItem( itemName, "vat_amount", x)*1.0, 5);
			let vat_base = getRoundNum(_custInf_GetValueItem( itemName, "vat_base", x)*1.0, 5);
			let novat_base = getRoundNum(_custInf_GetValueItem( itemName, "netamount_before_vat", x)*1.0, 5);
			if (vat_amount > 0) {
				sum_vat_base = sum_vat_base + vat_base;
			} else {
				sum_novat_base = sum_novat_base + novat_base;
			}
		}
	}
	return (sum_vat_base+sum_novat_base);
}

function CLEAR_EXTRA_DISCOUNT_STANDARD(itemName) {
	let countRow = _custInf_GetRowCountItem( itemName );
	let fieldName = "extra_discount_amount";
	let fieldName2 = "extra_discount_per_unit";
	let fieldName_activate = "quantity";
	var grid = nitobi.getComponent( itemName );
	var colidx = eval("fieldarr"+itemName+"[\""+fieldName_activate+"\"]");		
	for( let x=0; x<countRow; x++ ) {
		try	{
			_custInf_SetValueItem_NotCal( itemName, fieldName, x, 0 );
			_custInf_SetValueItem_NotCal( itemName, fieldName2, x, 0 );
			grid.setActiveCell(grid.getCellElement(x,colidx),false);
			recal('all');
		 } catch( error ) {
			myJSFunctionConsoleError(error);
		 }
	}
	setValueMAT('updateMaster', 'extra_discount_amount', 0);
}

function CALCULATE_STANDARD_EXTRA_DISCOUNT_STANDARD(itemName){
	CLEAR_EXTRA_DISCOUNT_STANDARD(itemName);
	//let itemName = "DeleteItemFormMaterialItem";
	let countRow = _custInf_GetRowCountItem( itemName );
	//var $sum_netamount_before_extra_discount_amount$ = 0;
	let last_prorate_Row = 0;
	let sum_vat_base = 0;
	let sum_novat_base = 0;
	let sumamount = (getValueMAT('updateMaster', 'amount')*1.0)-(getValueMAT('updateMaster', 'discount_amount')*1.0)-(getValueMAT('updateMaster', 'prevoius_discount_amount')*1.0);
	let vat_type = getValueMAT('updateMaster', 'vat_type');
	let sum_total_extra_discount_amount = 0.0;


	let extra_discount_value = getValueMAT('updateMaster', 'extra_discount_value');
	let extra_discount_amount = CALCULATE_STANDARD_NOT_ROUND(((extra_discount_value).indexOf("%"))<0?(extra_discount_value*1.0):(((extra_discount_value).substr(0,(extra_discount_value).indexOf("%"))*0.01)*(sumamount)));

	if (myCompareDouble(parseFloat(extra_discount_amount),0) == 1 ) {
		let vg_exception_txtype = getSystemParameter("EXCEPTION_TXTYPE_FOR_PRORATE_EXTRA_DISCOUNT");
		let vg_exception_materialtype = getSystemParameter("EXCEPTION_MATERIALTYPE_FOR_PRORATE_EXTRA_DISCOUNT");
		//let vat_type = getValueMAT('updateMaster', 'vat_type');
		let txtype = getValueMAT('updateMaster', 'txType');
		for( let x=0; x<countRow; x++ ) {
			let matCode = _custInf_GetValueItem( itemName, "materialCode", x);
			let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT(vg_exception_txtype, vg_exception_materialtype, txtype, matCode);

			if (vg_check_prorate=="Y") {
				let vat_amount = (_custInf_GetValueItem( itemName, "vat_amount", x)*1.0);
				let vat_base = (_custInf_GetValueItem( itemName, "vat_base", x)*1.0);
				let novat_base = (_custInf_GetValueItem( itemName, "netamount_before_vat", x)*1.0);
				if (myCompareDouble(parseFloat(vat_amount),0) == 1) {
					sum_vat_base = sum_vat_base + parseFloat(vat_base);
				} else {
					sum_novat_base = sum_novat_base + parseFloat(novat_base);
				}
				last_prorate_Row = x;
			}
		}
		let sumValue = sum_vat_base + sum_novat_base; 

		let sumDiv = 0.0;
		let fieldName = "extra_discount_amount";
		let fieldName2 = "extra_discount_per_unit";
		sum_total_extra_discount_amount = 0.0;

		if(myCompareDouble(parseFloat(sum_vat_base),parseFloat(extra_discount_amount)) == 0 || myCompareDouble(parseFloat(sum_vat_base),parseFloat(extra_discount_amount)) ==1 ) {
			for( let z=0; z <= last_prorate_Row; z++ ) {
				let matCode = _custInf_GetValueItem( itemName, "materialCode", z);
				let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT(vg_exception_txtype, vg_exception_materialtype, txtype, matCode);
				if (vg_check_prorate=="Y") {	
					let vat_base = (_custInf_GetValueItem( itemName, "vat_base", z)*1.0);
					let quantity = (_custInf_GetValueItem( itemName, "quantity", z)*1.0);
					if (myCompareDouble(parseFloat(vat_base),0) == 1 ) {
						let remainValue = (parseFloat(extra_discount_amount) - sumDiv) * 1.0;
						if( z < (last_prorate_Row) ) {
							let divAmount = getRoundNum( ((parseFloat(vat_base)/parseFloat(sum_vat_base)) * parseFloat(extra_discount_amount)),5 )*1.0;
							let extra_discount_per_unit = quantity==0?0:CALCULATE_STANDARD_NOT_ROUND(divAmount/quantity);
							try	{ 
								//set item_extra_discount_amount
								 _custInf_SetValueItem_NotCal( itemName, fieldName, z, divAmount );
								//set extra_discount_per_unit
								_custInf_SetValueItem_NotCal( itemName, fieldName2, z, extra_discount_per_unit );
							} catch (err) {
							}
							sumDiv += divAmount*1.0;
							sum_total_extra_discount_amount += divAmount;
						} else {
							let extra_discount_per_unit = quantity==0?0:CALCULATE_STANDARD_NOT_ROUND(remainValue/quantity);
							try	{ 
								//New item_extra_discount_amount
								 _custInf_SetValueItem_NotCal( itemName, fieldName, z, remainValue );
								//set extra_discount_per_unit
								_custInf_SetValueItem_NotCal( itemName, fieldName2, z, extra_discount_per_unit );
							} catch (err) {
							}
							sum_total_extra_discount_amount += remainValue;
						}
					}
				}
			} //End for Loop sum_vat_base > extra_discount_amount
		} else if(myCompareDouble(parseFloat(sum_vat_base),0) == 0 ){
			for( let z=0; z <= last_prorate_Row; z++ ) {
				let matCode = _custInf_GetValueItem( itemName, "materialCode", z);
				let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT(vg_exception_txtype, vg_exception_materialtype, txtype, matCode);
				if (vg_check_prorate=="Y") {
					let novat_base = (_custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0);
					let quantity = (_custInf_GetValueItem( itemName, "quantity", z)*1.0);
					if (myCompareDouble(parseFloat(novat_base),0) == 1) {
						let remainValue = (parseFloat(extra_discount_amount) - sumDiv) * 1.0;
						if( z < (last_prorate_Row) ) {
							let divAmount = getRoundNum( ((parseFloat(novat_base)/parseFloat(sum_novat_base)) * parseFloat(extra_discount_amount)), 5 )*1.0;
							let extra_discount_per_unit = quantity==0?0:CALCULATE_STANDARD_NOT_ROUND(divAmount/quantity);
							try	{
								//New item_extra_discount_amount
								_custInf_SetValueItem_NotCal( itemName, fieldName, z, divAmount );
								//set extra_discount_per_unit 
								_custInf_SetValueItem_NotCal( itemName, fieldName2, z, extra_discount_per_unit );
							} catch (err) {
							}
							sumDiv += divAmount*1.0;
							sum_total_extra_discount_amount += divAmount;
						} else {
							let extra_discount_per_unit = quantity==0?0:CALCULATE_STANDARD_NOT_ROUND(remainValue/quantity);
							try	{
								//New item_extra_discount_amount
								 _custInf_SetValueItem_NotCal( itemName, fieldName, z, remainValue );
								//set extra_discount_per_unit
								_custInf_SetValueItem_NotCal( itemName, fieldName2, z, extra_discount_per_unit );
							} catch (err) {
							}
							sum_total_extra_discount_amount += remainValue;
						}
					}
				}
			}
		} else if(myCompareDouble(parseFloat(sum_vat_base),0) == 1 && myCompareDouble(parseFloat(sum_vat_base),parseFloat(extra_discount_amount)) == -1 ){
			//VATBASE Prorate with sum_vatbase
			for( let z=0; z <= last_prorate_Row; z++ ) {
				let matCode = _custInf_GetValueItem( itemName, "materialCode", z);
				let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT(vg_exception_txtype, vg_exception_materialtype, txtype, matCode);
				if (vg_check_prorate=="Y") {	
					//let vat_base = (pos_main_data.items[z]['vat_base']);
					let vat_base = (_custInf_GetValueItem( itemName, "vat_base", z)*1.0);
					let quantity = (_custInf_GetValueItem( itemName, "quantity", z)*1.0);
					if (myCompareDouble(parseFloat(vat_base),0) == 1) {
						let remainValue = getRoundNum(parseFloat(sum_vat_base) - parseFloat(vat_base), 5);
						let extra_discount_per_unit = quantity==0?0:CALCULATE_STANDARD_NOT_ROUND(vat_base/quantity);
						try	{
							//New item_extra_discount_amount
							_custInf_SetValueItem_NotCal( itemName, fieldName, z, vat_base );
							//set extra_discount_per_unit
							_custInf_SetValueItem_NotCal( itemName, fieldName2, z, extra_discount_per_unit );
						} catch (err) {
						}
						sumDiv += vat_base*1.0;
						sum_total_extra_discount_amount += vat_base*1.0;
					}
				}
			}

			//NOVAT_BASE
			//IA Edit 20200318
			let remain_extra_discount_amount = getRoundNum(parseFloat(extra_discount_amount) - sumDiv, 5) * 1.0;
			for( let z=0; z <= last_prorate_Row; z++ ) {
				let matCode = _custInf_GetValueItem( itemName, "materialCode", z);
				let vg_check_prorate = CHECK_PRORATE_EXTRADISCOUNT(vg_exception_txtype, vg_exception_materialtype, txtype, matCode);
				if (vg_check_prorate=="Y") {		
					let novat_base = (_custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0);
					//if (myCompareDouble(parseFloat(novat_base),0) == 1) {
					let vat_base = (_custInf_GetValueItem( itemName, "vat_base", z)*1.0);
					let quantity = (_custInf_GetValueItem( itemName, "quantity", z)*1.0);
					//Check only material that no vat (vat_base=0) and total_net>0 (novat_base>0)   
					if (myCompareDouble(parseFloat(novat_base),0) == 1 && myCompareDouble(parseFloat(vat_base),0) == 0) {
						let remainValue = getRoundNum(parseFloat(extra_discount_amount) - sumDiv, 5) * 1.0;
						if( z < (last_prorate_Row) ) {
							//let divAmount = getRoundNum( ((parseFloat(novat_base)/parseFloat(sum_novat_base)) * parseFloat(extra_discount_amount)),5 );
							let divAmount = getRoundNum( ((parseFloat(novat_base)/parseFloat(sum_novat_base)) * remain_extra_discount_amount),5 );
							let extra_discount_per_unit = quantity==0?0:CALCULATE_STANDARD_NOT_ROUND(divAmount/quantity);
							try	{
								//New item_extra_discount_amount
								_custInf_SetValueItem_NotCal( itemName, fieldName, z, divAmount );
								//set extra_discount_per_unit 
								_custInf_SetValueItem_NotCal( itemName, fieldName2, z, extra_discount_per_unit );
							} catch (err) {
							}
							sumDiv += divAmount*1.0;
							sum_total_extra_discount_amount += divAmount*1.0;
						} else {
							//Check item_extra_discount not greater than item.total_net 
							if (myCompareDouble(parseFloat(novat_base),parseFloat(remainValue)) == -1) {
								remainValue = novat_base;
							}
							let extra_discount_per_unit = quantity==0?0:CALCULATE_STANDARD_NOT_ROUND(remainValue/quantity);
							try	{
								//New item_extra_discount_amount
								_custInf_SetValueItem_NotCal( itemName, fieldName, z, remainValue );
								//set extra_discount_per_unit
								_custInf_SetValueItem_NotCal( itemName, fieldName2, z, extra_discount_per_unit );
							} catch (err) {
							}
							sum_total_extra_discount_amount += remainValue;
						}
					}
				}
			}
		}
		
		
	}// End If extra_discount_amount > 0
	var fieldName_activate = "quantity";
	var grid = nitobi.getComponent( itemName );		
	var colidx = eval("fieldarr"+itemName+"[\""+fieldName_activate+"\"]");		
	for( var z=0; z < countRow; z++ ) {
		try{
			grid.setActiveCell(grid.getCellElement(z,colidx),false);
			recal('all');			
		} catch ( err ) {
			myJSFunctionConsoleError(err);
			return false;
		}
	}
	setValueMAT('updateMaster', 'extra_discount_amount', (sum_total_extra_discount_amount));
}




function PRORATE_ADJUST_VAT_STANDARD(itemName, diff_bf, diff_vat, diff_af) {
	let adj_bf_vat = getRoundNumMAT("",diff_bf,5);
	let adj_vat= getRoundNumMAT("",diff_vat,5);
	let adj_af_vat = getRoundNumMAT("",diff_af,5);
	let digit = 5;
	let txtype = getValueMAT('updateMaster', 'txType');
	//CLEAR_ADJUST_VAT_STANDARD(itemName);
	let countRow = _custInf_GetRowCountItem( itemName );
	let last_prorate_Row = 0;
	let sum_vat_base = 0;
	let sum_novat_base = 0;
	let vat_type = getValueMAT('updateMaster', 'vat_type');
	let vat_amount = 0;
	if(txtype=='PTX'){
		vat_amount = getValueMAT('updateMaster', 'tax_vat_amount')*1.0;
	}else{
		vat_amount = getValueMAT('updateMaster', 'vat_amount')*1.0;
	}

	if (vat_type=='2') {
		sum_vat_base = (getValueMAT('updateMaster', 'vat_base_amount_exclude')*1.0);
		if(vat_amount==0){
			//sum_novat_base = (getValueMAT('updateMaster', 'netamount_before_vat')*1.0);
			if(txtype=='PTX'){
				sum_novat_base = (getValueMAT('updateMaster', 'tax_netamount_before_vat')*1.0);
			}else{
			sum_novat_base = (getValueMAT('updateMaster', 'netamount_before_vat')*1.0);
		}
		}
	} else if (vat_type=='1') {
		sum_vat_base = (getValueMAT('updateMaster', 'vat_base_amount_include')*1.0);
		if(vat_amount==0){
			//sum_novat_base = (getValueMAT('updateMaster', 'netamount_after_vat')*1.0);
			if(txtype=='PTX'){
				sum_novat_base = (getValueMAT('updateMaster', 'tax_netamount_after_vat')*1.0);
			}else{
			sum_novat_base = (getValueMAT('updateMaster', 'netamount_after_vat')*1.0);
		}
		}
	} else {
		//sum_novat_base = (getValueMAT('updateMaster', 'netamount_after_vat')*1.0);
		if(txtype=='PTX'){
			sum_novat_base = (getValueMAT('updateMaster', 'tax_netamount_after_vat')*1.0);
	} else {
		sum_novat_base = (getValueMAT('updateMaster', 'netamount_after_vat')*1.0);
	}
	}
	
	if (getRoundNumMAT("",diff_bf,5) != 0 || getRoundNumMAT("",diff_vat,5) != 0 || getRoundNumMAT("",diff_af,5) != 0 ) {

		//Find last row
		for( let x=0; x<countRow; x++ ) {
			let vat_base = (_custInf_GetValueItem( itemName, "vat_base", x)*1.0);
			let novat_base = (_custInf_GetValueItem( itemName, "netamount_before_vat", x)*1.0);
			
			if ((myCompareDouble(parseFloat(sum_vat_base),0) == 1 && myCompareDouble(parseFloat(vat_base),0) == 1) || 
				(myCompareDouble(parseFloat(sum_vat_base),0) == 0 && myCompareDouble(parseFloat(novat_base),0) == 1)) {
				last_prorate_Row = x;
			}
		}
		
		
		let sum_adj_bf = 0.0;
		let sum_adj_vat = 0.0;
		let sum_adj_af = 0.0;
		let fieldName = "extra_discount_amount";
		let fieldName2 = "extra_discount_per_unit";
		let fieldName_adj_bf_vat = "adjust_before_vat";
		let fieldName_adj_vat = "adjust_vat";
		let fieldName_adj_af_vat = "adjust_after_vat";

		if(myCompareDouble(parseFloat(sum_vat_base),0) == 1 ) {
			for( let z=0; z <= last_prorate_Row; z++ ) {
				let vat_base = (_custInf_GetValueItem( itemName, "vat_base", z)*1.0);
				if (myCompareDouble(parseFloat(vat_base),0) == 1 ) {
					let remainValue_bf = (parseFloat(adj_bf_vat) - sum_adj_bf) * 1.0;
					let remainValue_vat = (parseFloat(adj_vat) - sum_adj_vat) * 1.0;
					let remainValue_af = (parseFloat(adj_af_vat) - sum_adj_af) * 1.0;
					if( z < (last_prorate_Row) ) {
						let div_bf = getRoundNum( ((parseFloat(vat_base)/parseFloat(sum_vat_base)) * parseFloat(adj_bf_vat)),digit )*1.0;
						let div_vat = getRoundNum( ((parseFloat(vat_base)/parseFloat(sum_vat_base)) * parseFloat(adj_vat)),digit )*1.0;
						let div_af = getRoundNum( ((parseFloat(vat_base)/parseFloat(sum_vat_base)) * parseFloat(adj_af_vat)),digit )*1.0;
						if (myCompareDouble(parseFloat(div_bf),remainValue_bf) == 1) {
							div_bf = remainValue_bf;
						}
						if (myCompareDouble(parseFloat(div_bf),remainValue_vat) == 1) {
							div_vat = remainValue_vat;
						}
						if (myCompareDouble(parseFloat(div_bf),remainValue_af) == 1) {
							div_af = remainValue_af;
						}
						try	{ 

							if(itemName!='DeleteItemFormMaterialItem'){
								let getBefore = (_custInf_GetValueItem( itemName, "netamount_before_vat", (z))*1.0) + div_bf;
								let setVat = (_custInf_GetValueItem( itemName, "vat_amount", (z))*1.0) + div_vat;
								let getAfter = (_custInf_GetValueItem( itemName, "netamount_after_vat", (z))*1.0) + div_af;
								getBefore = getRoundNumMAT("",getBefore,5);
								setVat= getRoundNumMAT("",setVat,5);
								getAfter = getRoundNumMAT("",getAfter,5);
								_custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (z), getBefore );
								_custInf_SetValueItem_NotCal( itemName, 'vat_amount', (z), setVat );
								_custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (z), (getAfter) );
							}

							//set item_adjust
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_bf_vat, z, div_bf );
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_vat, z, div_vat );
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_af_vat, z, div_af );
						} catch (err) {
						}
						sum_adj_bf += div_bf*1.0;
						sum_adj_vat += div_vat*1.0;
						sum_adj_af += div_af*1.0;
					} else {
						try	{ 

							if(itemName!='DeleteItemFormMaterialItem'){
								let getBefore = (_custInf_GetValueItem( itemName, "netamount_before_vat", (z))*1.0) + getRoundNum(remainValue_bf,digit)*1.0;
								let setVat = (_custInf_GetValueItem( itemName, "vat_amount", (z))*1.0) + getRoundNum(remainValue_vat,digit)*1.0;
								let getAfter = (_custInf_GetValueItem( itemName, "netamount_after_vat", (z))*1.0) + getRoundNum(remainValue_af,digit)*1.0;
								getBefore = getRoundNumMAT("",getBefore,5);
								setVat= getRoundNumMAT("",setVat,5);
								getAfter = getRoundNumMAT("",getAfter,5);
								_custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (z), getBefore );
								_custInf_SetValueItem_NotCal( itemName, 'vat_amount', (z), setVat );
								_custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (z), (getAfter) );
							}
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_bf_vat, z, getRoundNum(remainValue_bf,digit)*1.0 );
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_vat, z,  getRoundNum(remainValue_vat,digit)*1.0 );
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_af_vat, z,  getRoundNum(remainValue_af,digit)*1.0 ); 
						} catch (err) {
						}
					}
				}
				
			} //End for Loop 
		} else if(myCompareDouble(parseFloat(sum_novat_base),0) == 1 ) { 
			      //&& (myCompareDouble(parseFloat(adj_bf_vat),sum_adj_bf) == 1 || myCompareDouble(parseFloat(adj_vat),sum_vat) == 1 || myCompareDouble(parseFloat(adj_af_vat),sum_adj_af) == 1)) {
			for( let z=0; z <= last_prorate_Row; z++ ) {
				let novat_base = (_custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0);
				if (myCompareDouble(parseFloat(novat_base),0) == 1 ) {
					let remainValue_bf = (parseFloat(adj_bf_vat) - sum_adj_bf) * 1.0;
					let remainValue_vat = (parseFloat(adj_vat) - sum_adj_vat) * 1.0;
					let remainValue_af = (parseFloat(adj_af_vat) - sum_adj_af) * 1.0;
					if( z < (last_prorate_Row) ) {						
						let div_bf = getRoundNum( ((parseFloat(novat_base)/parseFloat(sum_novat_base)) * parseFloat(adj_bf_vat)),digit )*1.0;
						let div_vat = getRoundNum( ((parseFloat(novat_base)/parseFloat(sum_novat_base)) * parseFloat(adj_vat)),digit )*1.0;
						let div_af = getRoundNum( ((parseFloat(novat_base)/parseFloat(sum_novat_base)) * parseFloat(adj_af_vat)),digit )*1.0;
						if (myCompareDouble(parseFloat(div_bf),remainValue_bf) == 1) {
							div_bf = remainValue_bf;
						}
						if (myCompareDouble(parseFloat(div_vat),remainValue_vat) == 1) {
							div_vat = remainValue_vat;
						}
						if (myCompareDouble(parseFloat(div_af),remainValue_af) == 1) {
							div_af = remainValue_af;
						} 
						try	{ 
							//set item_amount+adjust
							if(itemName!='DeleteItemFormMaterialItem'){
								let getBefore = (_custInf_GetValueItem( itemName, "netamount_before_vat", (z))*1.0) + div_bf;
								let setVat = (_custInf_GetValueItem( itemName, "vat_amount", (z))*1.0) + div_vat;
								let getAfter = (_custInf_GetValueItem( itemName, "netamount_after_vat", (z))*1.0) + div_af;
								getBefore = getRoundNumMAT("",getBefore,5);
								setVat= getRoundNumMAT("",setVat,5);
								getAfter = getRoundNumMAT("",getAfter,5);
								_custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (z), getBefore );
								_custInf_SetValueItem_NotCal( itemName, 'vat_amount', (z), setVat );
								_custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (z), (getAfter) );
							}

							//set item_adjust
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_bf_vat, z, div_bf );
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_vat, z, div_vat );
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_af_vat, z, div_af );
						} catch (err) {
						}
						sum_adj_bf += div_bf*1.0;
						sum_adj_vat += div_vat*1.0;
						sum_adj_af += div_af*1.0;
					} else {
						try	{ 
							//set item_amount+adjust
							if(itemName!='DeleteItemFormMaterialItem'){
								let getBefore = (_custInf_GetValueItem( itemName, "netamount_before_vat", (z))*1.0) + getRoundNum(remainValue_bf,digit)*1.0;
								let setVat = (_custInf_GetValueItem( itemName, "vat_amount", (z))*1.0) + getRoundNum(remainValue_vat,digit)*1.0;
								let getAfter = (_custInf_GetValueItem( itemName, "netamount_after_vat", (z))*1.0) + getRoundNum(remainValue_af,digit)*1.0;
								getBefore = getRoundNumMAT("",getBefore,5);
								setVat= getRoundNumMAT("",setVat,5);
								getAfter = getRoundNumMAT("",getAfter,5);
								_custInf_SetValueItem_NotCal( itemName, 'netamount_before_vat', (z), getBefore );
								_custInf_SetValueItem_NotCal( itemName, 'vat_amount', (z), setVat );
								_custInf_SetValueItem_NotCal( itemName, 'netamount_after_vat', (z), (getAfter) );
							}

							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_bf_vat, z, getRoundNum(remainValue_bf,digit)*1.0 );
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_vat, z,  getRoundNum(remainValue_vat,digit)*1.0 );
							 _custInf_SetValueItem_NotCal( itemName, fieldName_adj_af_vat, z,  getRoundNum(remainValue_af,digit)*1.0 );
						} catch (err) {
						}
					}
				}
			}
		}
		
	}// End If 
	if(itemName=='DeleteItemFormMaterialItem'){
		var fieldName_activate = "quantity";
		var grid = nitobi.getComponent( itemName );		
		var colidx = eval("fieldarr"+itemName+"[\""+fieldName_activate+"\"]");		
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
}


function CLEAR_ADJUST_VAT_STANDARD(itemName) {
	let countRow = _custInf_GetRowCountItem( itemName );
	let fieldName_adj_bf_vat = "adjust_before_vat";
	let fieldName_adj_vat = "adjust_vat";
	let fieldName_adj_af_vat = "adjust_after_vat";
	let fieldName_activate = "quantity";
	var grid = nitobi.getComponent( itemName );
	var colidx = eval("fieldarr"+itemName+"[\""+fieldName_activate+"\"]");		
	for( let x=0; x<countRow; x++ ) {
		try	{
	
			let bf = (_custInf_GetValueItem( itemName, "netamount_before_vat", x)*1.0) - (_custInf_GetValueItem( itemName, fieldName_adj_bf_vat, x)*1.0);
			let vat = (_custInf_GetValueItem( itemName, "vat_amount", x)*1.0) - (_custInf_GetValueItem( itemName, fieldName_adj_vat, x)*1.0);
			let af = (_custInf_GetValueItem( itemName, "netamount_after_vat", x)*1.0) - (_custInf_GetValueItem( itemName, fieldName_adj_af_vat, x)*1.0);

			_custInf_SetValueItem_NotCal( itemName, fieldName_adj_bf_vat, x, 0 );
			_custInf_SetValueItem_NotCal( itemName, fieldName_adj_vat, x, 0 );
			_custInf_SetValueItem_NotCal( itemName, fieldName_adj_af_vat, x, 0 );
			grid.setActiveCell(grid.getCellElement(x,colidx),false);


			_custInf_SetValueItem_NotCal( itemName, "netamount_before_vat", x, bf );
			_custInf_SetValueItem_NotCal( itemName, "vat_amount", x, vat );
			_custInf_SetValueItem_NotCal( itemName, "netamount_after_vat", x, af );

			if(itemName=='DeleteItemFormMaterialItem'){
				recal('all');
			}

		 } catch( error ) {
			myJSFunctionConsoleError(error);
		 }
	}
	
}

function CALCULATE_ADJUST_VAT_STANDARD(itemName) {

    CLEAR_ADJUST_VAT_STANDARD(itemName);
	let txtype = getValueMAT('updateMaster', 'txType');			

 
	try {
			//let vat_type = (getValueMAT('updateMaster', 'vat_type'));
			let vat_type = getValueMAT('updateMaster', 'vat_type');
			let amount = (getValueMAT('updateMaster', 'amount'))*1.0;
			//let txtype = getValueMAT('updateMaster', 'txType');
			let init_type = getValueMAT('updateMaster', 'init_type');



			//let itemName = "DeleteItemFormMaterialItem";
			let countRow = _custInf_GetRowCountItem( itemName );



			//if(amount>0){
			  if(amount>0 && (txtype=="AP1" || txtype=="AP2" || txtype=="AP3" || txtype=="AP4" || txtype=="AP5" || txtype=="AP6" || txtype=="AP7" || txtype=="PTX"  
				 || txtype=="AR1" || txtype=="AR2" || txtype=="AR3" || txtype=="AR4" || txtype=="AR5" || txtype=="AR6" || txtype=="AR7" || txtype=="STX") ) {



				  let  new_net_before_vat = 0;
				  let  vat_base_amount_exclude = 0;
				  let  vat_base_amount_include = 0;
				  let  vat_rate = 0;
				  let  new_vat_amount = 0;
				  let  new_net_after_vat = 0;

				  let  diff_net_before_vat = 0;
				  let  diff_vat = 0;
				  let  diff_net_after_vat = 0;

				  let adjust_before_vat = 0;
				  let adjust_vat = 0;
				  let adjust_after_vat = 0;

				  if(txtype.startsWith("AP3") || txtype.startsWith("AP4") || txtype.startsWith("AP5") || txtype.startsWith("AP6") || txtype.startsWith("AP7")){
					  adjust_before_vat = (getValueMAT('updateMaster', 'adjust_before_vat'))*1.0;
					  adjust_vat = (getValueMAT('updateMaster', 'adjust_vat'))*1.0;
					  adjust_after_vat = (getValueMAT('updateMaster', 'adjust_after_vat'))*1.0;
				  }

				  //let countRef_forSet = 0;

				  //get old header
				  let netamount_before_vat = 0;
				  let vat_amount = 0;
				  let netamount_after_vat = 0;

				   for( let z=0; z < countRow; z++ ) {


						  var get_netamount_before_vat = _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
						  var get_vat_amount = _custInf_GetValueItem( itemName, "vat_amount", z)*1.0;
						  var get_netamount_after_vat = _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;

						  netamount_before_vat += getRoundNumMAT("",get_netamount_before_vat,5);
						  vat_amount += getRoundNumMAT("",get_vat_amount,5);
						  netamount_after_vat += getRoundNumMAT("",get_netamount_after_vat,5);




						  if( myCompareDouble(parseFloat(vat_rate),0) == 0 && vat_type != 0) {
							try {

								let vat_value = _custInf_GetValueItem( itemName, "vat_value", z);
								if (vat_value.indexOf("%")<0) {
									vat_rate = getRoundNumMAT("",parseFloat(vat_value)/parseFloat(netamount_before_vat),0);
									
								} else {
									
									vat_rate = ((vat_value).substr(0,(vat_value).indexOf("%")))*1.0;
									
								}
							} catch (error) {
							}
	                    }
				  }

				  netamount_before_vat = getRoundNumMAT("",netamount_before_vat,5);
				  vat_amount = getRoundNumMAT("",vat_amount,5);
				  netamount_after_vat = getRoundNumMAT("",netamount_after_vat,5);

				  setValueMAT('updateMaster', 'vat_base_amount_exclude', 0);
				  setValueMAT('updateMaster', 'vat_base_amount_include', 0);

				  let vat_base_amount = 0.0;
				  let check_round_vat = 0;
				  if (vat_type=='2'){
					  //IA Edit 20200422
					  for( let z=0; z < countRow; z++ ) {
						  check_round_vat += _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
						  if ((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)!=0){
							   vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z)*1.0;
						  }
					  }

					  vat_base_amount_exclude = vat_base_amount;
					  if(check_round_vat==vat_base_amount){
						 vat_base_amount_exclude = getRoundNumMAT("",vat_base_amount,2);
					  }


					  setValueMAT('updateMaster', 'vat_base_amount_exclude', getRoundNumMAT("",vat_base_amount_exclude,2));

					  new_net_before_vat = getRoundNumMAT("",netamount_before_vat,2);
					  new_vat_amount = vat_base_amount_exclude * (vat_rate/100);
					  new_vat_amount = getRoundNumMAT("",new_vat_amount,2);
					  new_net_after_vat = new_net_before_vat + new_vat_amount;
				  }else{

					  //IA Edit 20200422
					  for( let z=0; z < countRow; z++ ) {
						  check_round_vat += _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;
						  if ((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)!=0){
							   vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z)*1.0;
						  }
					  }

					  vat_base_amount_include = vat_base_amount;
					  
					if(check_round_vat==vat_base_amount){
						 vat_base_amount_include = getRoundNumMAT("",vat_base_amount,2);
					  }

					  setValueMAT('updateMaster', 'vat_base_amount_include', getRoundNumMAT("",vat_base_amount_include,2));

					  new_net_after_vat = getRoundNumMAT("",netamount_after_vat,2);
					  new_vat_amount = (vat_base_amount_include * vat_rate)/(100+vat_rate);
					  new_vat_amount = getRoundNumMAT("",new_vat_amount,2);
					  new_net_before_vat = new_net_after_vat - new_vat_amount;


				  }

				  //for adjust by invoice
				  let inv_itemName = "DeleteItemFormInvoiceItem";
				  let inv_countRow = 0;

				  if(txtype.startsWith("AP3") || txtype.startsWith("AP4") || txtype.startsWith("AP5") || txtype.startsWith("AP6") || txtype.startsWith("AP7")){
					  if(adjust_before_vat!=0 || adjust_vat!=0 || adjust_after_vat!=0){
							/*new_net_before_vat = new_net_before_vat + adjust_before_vat;
							new_vat_amount = new_vat_amount + adjust_vat;
							new_net_after_vat = new_net_after_vat + adjust_after_vat;*/
							new_net_before_vat = 0;
							new_vat_amount = 0;
							new_net_after_vat = 0;
							inv_countRow = _custInf_GetRowCountItem( inv_itemName );
							for( let z=0; z < inv_countRow; z++ ) {
								new_net_before_vat += _custInf_GetValueItem( inv_itemName, "netamount_before_vat", z)*1.0;
								new_vat_amount += _custInf_GetValueItem( inv_itemName, "vat_amount", z)*1.0;
								new_net_after_vat += _custInf_GetValueItem( inv_itemName, "netamount_after_vat", z)*1.0;
							}

					  }
				  }



				  if((txtype.startsWith("AP1") || txtype.startsWith("AP2") || txtype.startsWith("AP3") || txtype.startsWith("AP4") || txtype.startsWith("AP5") || txtype.startsWith("AP6") || txtype.startsWith("AP7") ||
					 txtype.startsWith("AR1") || txtype.startsWith("AR2") || txtype.startsWith("AR3") || txtype.startsWith("AR4") || txtype.startsWith("AR5") || txtype.startsWith("AR6") || txtype.startsWith("AR7")) &&
					  (itemName=="DeleteItemFormMaterialItem") ){


					  inv_countRow = _custInf_GetRowCountItem( inv_itemName );
				  } else if(txtype=="STX"){
					  setValueMAT('updateMaster', 'netamount_before_vat', new_net_before_vat);
					  setValueMAT('updateMaster', 'vat_amount', new_vat_amount);
					  setValueMAT('updateMaster', 'netamount_after_vat', new_net_after_vat);
				  }else if(txtype=="PTX"){
					  setValueMAT('updateMaster', 'tax_netamount_before_vat', new_net_before_vat);
					  setValueMAT('updateMaster', 'tax_vat_amount', new_vat_amount);
					  setValueMAT('updateMaster', 'tax_netamount_after_vat', new_net_after_vat);
				  }

				  if (inv_countRow>0 && (adjust_before_vat!=0 || adjust_vat!=0 || adjust_after_vat!=0)) {

					  diff_net_before_vat = getRoundNumMAT("",(new_net_before_vat - netamount_before_vat ),5);
					  diff_vat = getRoundNumMAT("",(new_vat_amount - vat_amount ),5);
					  diff_net_after_vat = getRoundNumMAT("",(new_net_after_vat - netamount_after_vat ),5);
				  }else{
					  diff_net_before_vat = getRoundNumMAT("",(new_net_before_vat - netamount_before_vat ),5);
					  diff_vat = getRoundNumMAT("",(new_vat_amount - vat_amount ),5);
					  diff_net_after_vat = getRoundNumMAT("",(new_net_after_vat - netamount_after_vat ),5);
				  }


				  let count_forSet = 0;
				  for( let z=countRow-1; z>=0; z-- ) {
					if( (_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)>0 ){
						count_forSet = z;
						break;
					}	 
				  }

				  count_forSet = count_forSet;

				if (inv_countRow>0 && (adjust_before_vat!=0 || adjust_vat!=0 || adjust_after_vat!=0 || diff_net_before_vat!=0 || diff_vat!=0 || diff_net_after_vat!=0)) {
					PRORATE_ADJUST_VAT_STANDARD(itemName, diff_net_before_vat, diff_vat, diff_net_after_vat);

				 }else if (inv_countRow==0 && (diff_net_before_vat!=0 || diff_vat!=0 || diff_net_after_vat!=0)){
					  //set Item countRow-1 ต้องเป็นแถวที่มีภาษีด้วยจ้า
					
					PRORATE_ADJUST_VAT_STANDARD(itemName, diff_net_before_vat, diff_vat, diff_net_after_vat);
				 }

				 if((txtype.startsWith("AP1") || txtype.startsWith("AP2") || txtype.startsWith("AP3") || txtype.startsWith("AP4") || txtype.startsWith("AP5") || txtype.startsWith("AP6") || txtype.startsWith("AP7") ||
					 txtype.startsWith("AR1") || txtype.startsWith("AR2") || txtype.startsWith("AR3") || txtype.startsWith("AR4") || txtype.startsWith("AR5") || txtype.startsWith("AR6") || txtype.startsWith("AR7")) &&
					  (itemName=="DeleteItemFormMaterialItem") ){


					 setValueMAT('updateMaster', 'arap_netamount_before_vat', new_net_before_vat);
					 setValueMAT('updateMaster', 'arap_vat', new_vat_amount);
					 setValueMAT('updateMaster', 'arap_netamount_after_vat', new_net_after_vat);

					//DEPOSIT_BEFORE_VAT,DEPOSIT_VAT,DEPOSIT_AFTER_VAT 
					let deposit_before = (getValueMAT('updateMaster', 'deposit_before_vat'))*1.0;
					let deposit_vat = (getValueMAT('updateMaster', 'deposit_vat'))*1.0;
					let deposit_after = (getValueMAT('updateMaster', 'deposit_after_vat'))*1.0;
					deposit_before = getRoundNumMAT("",deposit_before,2);
					deposit_vat = getRoundNumMAT("",deposit_vat,2);
					deposit_after = getRoundNumMAT("",deposit_after,2);

					//if adjust by invoiceitem have to sum matitem for set header

					let set_before1 = 0;
					let set_vat1 = 0;
					let set_after1 = 0;

					if (true){
						set_before1 = new_net_before_vat - deposit_before;
						set_vat1 = new_vat_amount - deposit_vat;
						set_after1 = new_net_after_vat-deposit_after;
					}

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


				 }
			}

	 }catch( error ) {
			myJSFunctionConsoleLog('CALCULATE_ADJUST_VAT_STANDARD() Error');
			myJSFunctionConsoleError(error);
			 alert( "error CALCULATE_ADJUST_VAT myJS");
	 }

	 return 0.00;
}

function CALCULATE_ADJUST_VAT_STANDARD_TAXINVOICE(itemName) {
    CLEAR_ADJUST_VAT_STANDARD(itemName);
	let txtype = getValueMAT('updateMaster', 'txType');			
 
	try {
			let vat_type = getValueMAT('updateMaster', 'vat_type');
			let amount = (getValueMAT('updateMaster', 'amount'))*1.0;
			let init_type = getValueMAT('updateMaster', 'init_type');

			let countRow = _custInf_GetRowCountItem( itemName );

			  if(amount>0 && (txtype=="PTX" || txtype=="STX") ) {

				  let  new_net_before_vat = 0;
				  let  vat_base_amount_exclude = 0;
				  let  vat_base_amount_include = 0;
				  let  vat_rate = 0;
				  let  new_vat_amount = 0;
				  let  new_net_after_vat = 0;

				  let  diff_net_before_vat = 0;
				  let  diff_vat = 0;
				  let  diff_net_after_vat = 0;

				  let adjust_before_vat = 0;
				  let adjust_vat = 0;
				  let adjust_after_vat = 0;

				  //get old header
				  let netamount_before_vat = 0;
				  let vat_amount = 0;
				  let netamount_after_vat = 0;
//console.log('2222');

				   for( let z=0; z < countRow; z++ ) {

						  var get_netamount_before_vat = _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
						  var get_vat_amount = _custInf_GetValueItem( itemName, "vat_amount", z)*1.0;
						  var get_netamount_after_vat = _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;

						  netamount_before_vat += getRoundNumMAT("",get_netamount_before_vat,5);
						  vat_amount += getRoundNumMAT("",get_vat_amount,5);
						  netamount_after_vat += getRoundNumMAT("",get_netamount_after_vat,5);
//console.log('3333');

						  if( myCompareDouble(parseFloat(vat_rate),0) == 0 && vat_type != 0) {
							try {

								let vat_value = _custInf_GetValueItem( itemName, "vat_value", z);
								myJSFunctionConsoleLog("berore get z = " + z + " , vat_value "+vat_value);
								if (vat_value.indexOf("%")<0) {
									myJSFunctionConsoleLog("vat_value is amount " + (parseFloat(vat_value)/parseFloat(netamount_before_vat)));
									vat_rate = getRoundNumMAT("",parseFloat(vat_value)/parseFloat(netamount_before_vat),0);
									myJSFunctionConsoleLog("vat_value is rate : "+vat_rate);
								} else {
									myJSFunctionConsoleLog("vat_value is rate "+((vat_value).substr(0,(vat_value).indexOf("%"))));
									vat_rate = ((vat_value).substr(0,(vat_value).indexOf("%")))*1.0;
									myJSFunctionConsoleLog("vat_value is rate : "+vat_rate);
								}
							} catch (error) {
							}
	                    }
				  }
				  netamount_before_vat = getRoundNumMAT("",netamount_before_vat,5);
				  vat_amount = getRoundNumMAT("",vat_amount,5);
				  netamount_after_vat = getRoundNumMAT("",netamount_after_vat,5);
//console.log('4444');

				  setValueMAT('updateMaster', 'vat_base_amount_exclude', 0);
				  setValueMAT('updateMaster', 'vat_base_amount_include', 0);
				  let vat_base_amount = 0;
				   for( let z=0; z < countRow; z++ ) {

					  //check
					   var checkAll = false;
					   var getnumber_check = _custInf_GetValueItem( itemName, "tax_netamount_after_vat", z)*1.0;
					   var pos = String(getnumber_check).indexOf(".");
					   var t_getnumber_check = (getnumber_check+"").substring(pos+3);
//console.log('after getnumber_check: '+getnumber_check);
//console.log('after pos: '+pos);
//console.log('after: '+Number(t_getnumber_check)*1);

					   if(Number(t_getnumber_check)*1==0 || pos<0) {
							 getnumber_check = _custInf_GetValueItem( itemName, "tax_vat_amount", z)*1.0;
							 pos = String(getnumber_check).indexOf(".");
							 t_getnumber_check = (getnumber_check+"").substring(pos+3);
//console.log('vat: '+Number(t_getnumber_check)*1);
							 if(Number(t_getnumber_check)*1==0 || pos<0) {
								getnumber_check = _custInf_GetValueItem( itemName, "tax_netamount_before_vat", z)*1.0;
								pos = String(getnumber_check).indexOf(".");
								t_getnumber_check = (getnumber_check+"").substring(pos+3);
//console.log('before: '+Number(t_getnumber_check)*1);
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

					   if(!checkAll) {
//console.log('ssssssssssss');
							new_net_before_vat += _custInf_GetValueItem( itemName, "tax_netamount_before_vat", z)*1.0;
							new_vat_amount += _custInf_GetValueItem( itemName, "tax_vat_amount", z)*1.0;
							new_net_after_vat += _custInf_GetValueItem( itemName, "tax_netamount_after_vat", z)*1.0;

							if(vat_type==2){
							   for( let z1=0; z1 < countRow; z1++ ) {
									 if ((_custInf_GetValueItem( itemName, "tax_vat_amount", z1)*1.0)!=0){
										vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z1 )*1.0;
									 }
							   }
							   vat_base_amount_exclude = vat_base_amount;
							   setValueMAT('updateMaster', 'vat_base_amount_exclude', getRoundNumMAT("",vat_base_amount_exclude,2));

						   }else if(vat_type==1){
							   for( let z1=0; z1 < countRow; z1++ ) {
									 if ((_custInf_GetValueItem( itemName, "tax_vat_amount", z1)*1.0)!=0){
										vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z1 )*1.0;
									 }
							   }
							   vat_base_amount_include = vat_base_amount;
							   setValueMAT('updateMaster', 'vat_base_amount_include', getRoundNumMAT("",vat_base_amount_include,2));
						   }

					   }else{
//console.log('find new with calculate');
						   //find new with calculate
						   let check_round_vat = 0;
						   vat_base_amount=0;
						   if (vat_type=='2'){
							  //IA Edit 20200422
							  for( let z=0; z < countRow; z++ ) {
								  check_round_vat += _custInf_GetValueItem( itemName, "netamount_before_vat", z)*1.0;
								  if ((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)!=0){
									   vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z)*1.0;
								  }
							  }

//console.log('vat_base_amount: '+vat_base_amount);
							  vat_base_amount_exclude = vat_base_amount;
							  if(check_round_vat==vat_base_amount){
								 vat_base_amount_exclude = getRoundNumMAT("",vat_base_amount,2);
							  }
//console.log('vat_base_amount_exclude: '+vat_base_amount_exclude);

							  setValueMAT('updateMaster', 'vat_base_amount_exclude', getRoundNumMAT("",vat_base_amount_exclude,2));

							  new_net_before_vat = getRoundNumMAT("",netamount_before_vat,2);
							  new_vat_amount = vat_base_amount_exclude * (vat_rate/100);
							  new_vat_amount = getRoundNumMAT("",new_vat_amount,2);
							  new_net_after_vat = new_net_before_vat + new_vat_amount;
//console.log('new_net_before_vat: '+new_net_before_vat);
//console.log('new_vat_amount: '+new_vat_amount);
//console.log('new_net_after_vat: '+new_net_after_vat);
						  }else{
							  //IA Edit 20200422
							  for( let z=0; z < countRow; z++ ) {
								  check_round_vat += _custInf_GetValueItem( itemName, "netamount_after_vat", z)*1.0;
								  if ((_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)!=0){
									   vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z)*1.0;
								  }
							  }

							  vat_base_amount_include = vat_base_amount;
							  if(check_round_vat==vat_base_amount){
								 vat_base_amount_include = getRoundNumMAT("",vat_base_amount,2);
							  }

							  setValueMAT('updateMaster', 'vat_base_amount_include', getRoundNumMAT("",vat_base_amount_include,2));

							  new_net_after_vat = getRoundNumMAT("",netamount_after_vat,2);
							  new_vat_amount = (vat_base_amount_include * vat_rate)/(100+vat_rate);
							  new_vat_amount = getRoundNumMAT("",new_vat_amount,2);
							  new_net_before_vat = new_net_after_vat - new_vat_amount;

						  }


					   }

				   }



				   
				   if(vat_type==2){
					   for( let z1=0; z1 < countRow; z1++ ) {
							 if ((_custInf_GetValueItem( itemName, "tax_vat_amount", z1)*1.0)!=0){
								vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z1 )*1.0;
							 }
					   }
					   vat_base_amount_exclude = vat_base_amount;
					   setValueMAT('updateMaster', 'vat_base_amount_exclude', getRoundNumMAT("",vat_base_amount_exclude,2));

				   }else if(vat_type==1){
					   for( let z1=0; z1 < countRow; z1++ ) {
							 if ((_custInf_GetValueItem( itemName, "tax_vat_amount", z1)*1.0)!=0){
								vat_base_amount += _custInf_GetValueItem( itemName, "vat_base", z1 )*1.0;
							 }
					   }
					   vat_base_amount_include = vat_base_amount;
					   setValueMAT('updateMaster', 'vat_base_amount_include', getRoundNumMAT("",vat_base_amount_include,2));
				   }

//console.log('66666');

				  if(txtype=="STX"){
					  setValueMAT('updateMaster', 'netamount_before_vat', new_net_before_vat);
					  setValueMAT('updateMaster', 'vat_amount', new_vat_amount);
					  setValueMAT('updateMaster', 'netamount_after_vat', new_net_after_vat);
				  }else if(txtype=="PTX"){
					  setValueMAT('updateMaster', 'tax_netamount_before_vat', new_net_before_vat);
					  setValueMAT('updateMaster', 'tax_vat_amount', new_vat_amount);
					  setValueMAT('updateMaster', 'tax_netamount_after_vat', new_net_after_vat);
				  }

//console.log('vat_base_amount_exclude: '+getValueMAT('updateMaster', 'vat_base_amount_exclude'));

				  if (true) {
					  diff_net_before_vat = getRoundNumMAT("",(new_net_before_vat - netamount_before_vat ),5);
					  diff_vat = getRoundNumMAT("",(new_vat_amount - vat_amount ),5);
					  diff_net_after_vat = getRoundNumMAT("",(new_net_after_vat - netamount_after_vat ),5);
				  }




				  let count_forSet = 0;
				  for( let z=countRow-1; z>=0; z-- ) {
					if( (_custInf_GetValueItem( itemName, "vat_amount", z)*1.0)>0 ){
						count_forSet = z;
						break;
					}	 
				  }

				  count_forSet = count_forSet;

				  if ((diff_net_before_vat!=0 || diff_vat!=0 || diff_net_after_vat!=0)){
					  //set Item countRow-1 ต้องเป็นแถวที่มีภาษีด้วยจ้า
					myJSFunctionConsoleLog("(inv==0 และมีผลต่าง)= ");
					//console.log('vat_base_amount_exclude: '+getValueMAT('updateMaster', 'vat_base_amount_exclude'));

					PRORATE_ADJUST_VAT_STANDARD(itemName, diff_net_before_vat, diff_vat, diff_net_after_vat);

				 }
			}

	 }catch( error ) {
			myJSFunctionConsoleLog('CALCULATE_ADJUST_VAT_STANDARD() Error');
			myJSFunctionConsoleError(error);
			 alert( "error CALCULATE_ADJUST_VAT myJS");
	 }

	 return 0.00;
}

