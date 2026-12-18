"use strict";
/*:
 * @plugindesc eval codes on giving damage in `onExecuteDamage` 
 * @author agold404
 * 
 * 
 * @help usage: note with tratis
 *  <onExecuteDamageGaveEval> ... your codes here ... </onExecuteDamageGaveEval>
 * `this` will be the battler having the trait.
 * 
 * 
 * This plugin can be renamed as you want.
 */

(()=>{ let k,r,t;
const pluginName=getPluginNameViaSrc(document.currentScript.getAttribute('src'))||"agold404_Trait_onExecuteDamageGaveEval";
const params=PluginManager.parameters(pluginName)||{};


const gbb=Game_BattlerBase;
if(!gbb._enumMax) gbb._enumMax=404;
if(!gbb.addEnum) gbb.addEnum=window.addEnum;
gbb.addEnum('__END__');

const kwps=[
'/onExecuteDamageGaveEval',
];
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
	info.push(gbb[info[1]]);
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
	this.onExecuteDamageGaveEval_evalSetting.apply(this,arguments);
	return rtv;
}).
addBase('onExecuteDamageGaveEval_evalSetting',function f(dataobj,i,arr){
	window.traitEval_evalSetting.bind(this,f.tbl).apply(this,arguments);
},t).
getP;

new cfc(Game_Battler.prototype).
addBase('onExecuteDamageGaveEval_eval',function f(){
	const traits=this._traitsWithId(f.tbl[3]._key2content.onExecuteDamageGaveEval[2],0);
	for(let x=traits.length;x--;){
		EVAL.call(this,traits[x].value);
	}
},t).
getP;

new cfc(Game_Action.prototype).
add('apply_onExecuteDamage',function f(target){
	const rtv=f.ori.apply(this,arguments);
	this.subject().onExecuteDamageGaveEval_eval();
	return rtv;
}).
getP;


})();

