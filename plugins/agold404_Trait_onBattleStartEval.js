"use strict";
/*:
 * @plugindesc eval codes onBattleStart, set on traits
 * @author agold404
 * 
 * 
 * @help use <onBattleStartEval> ... </onBattleStartEval> in trait-available items' note, sent to eval()
 * the execution order within a battler is not guaranteed.
 * 
 * 
 * This plugin can be renamed as you want.
 */

(()=>{ let k,r,t;
const pluginName=getPluginNameViaSrc(document.currentScript.getAttribute('src'))||"agold404_Trait_onBattleStartEval";
const params=PluginManager.parameters(pluginName)||{};


const gbb=Game_BattlerBase;
const kwps=['/onBattleStartEval',];
const kwpts=kwps.map(kw=>[kw,'TRAIT_'+kw]);
kwpts._key2content={};
kwpts.forEach((info,i,a)=>{
	if(info[0][0]==='/'){
		// is xml style
		const pure=info[0].slice(1);
		info[1]=info[1].slice(0,info[1].length-info[0].length)+pure;
		info._xmlMark=["<"+pure+">","<"+info[0]+">"];
		info[0]=pure;
	}
	gbb.addEnum(info[1]);
	info.push(gbb[info[1]]); // [2]
	if(info._xmlMark){
		const immKey=info[1]+'-immutable'; // i.e. always being evaluated to the same result
		gbb.addEnum(immKey);
		info.push([gbb[immKey],immKey]);
	}else info.push(undefined);
	a._key2content[info[0]]=info;
});


t=[
undefined,
params,
window.isTest(),
kwpts, // 3: keyNames: [ [note,TRAIT_*,dataCode,[immDataCode,immTRAIT_*]] , ... ]
/[\t\n\r ]+/g,
];


new cfc(Scene_Boot.prototype).
add('modTrait1',function f(dataobj,i,arr){
	const rtv=f.ori.apply(this,arguments);
	this.onBattleStartEval_evalSetting.apply(this,arguments);
	return rtv;
}).
addBase('onBattleStartEval_evalSetting',function f(dataobj,i,arr){
	window.traitEval_evalSetting.bind(this,f.tbl).apply(this,arguments);
},t).
getP;


new cfc(Game_Battler.prototype).
	addBase('onBattleStartEval_eval',function f(){
		const traits=this._traitsWithId(f.tbl[3]._key2content.onBattleStartEval[2],0);
		for(let x=traits.length;x--;){
			EVAL.call(this,traits[x].value);
		}
	},t).
	add('onBattleStart',function f(){
		const rtv=f.ori.apply(this,arguments);
		this.onBattleStartEval_eval.apply(this,arguments);
		return rtv;
	}).
getP;


})();

