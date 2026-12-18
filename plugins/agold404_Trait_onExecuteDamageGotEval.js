"use strict";
/*:
 * @plugindesc eval codes on getting executeDamage in `onExecuteDamage` 
 * @author agold404
 * 
 * 
 * @help usage: note with tratis
 *  <onExecuteDamageGotEval> ... your codes here ... </onExecuteDamageGotEval>
 * `this` will be the battler having the trait.
 * 
 * 
 * This plugin can be renamed as you want.
 */

(()=>{ let k,r,t;
const pluginName=getPluginNameViaSrc(document.currentScript.getAttribute('src'))||"agold404_Trait_onExecuteDamageGotEval";
const params=PluginManager.parameters(pluginName)||{};


const gbb=Game_BattlerBase;
if(!gbb._enumMax) gbb._enumMax=404;
if(!gbb.addEnum) gbb.addEnum=window.addEnum;
gbb.addEnum('__END__');

const kwps=[
'/onExecuteDamageGotEval',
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
	this.onExecuteDamageGotEval_evalSetting.apply(this,arguments);
	return rtv;
}).
addBase('onExecuteDamageGotEval_evalSetting',function f(dataobj,i,arr){
	const meta=dataobj&&dataobj.meta; if(!meta) return;
	const traits=dataobj.traits||(dataobj.traits=[]);
	
	for(let arr=f.tbl[3],x=arr.length;x--;){
		const dataCode=arr[x][2];
		const immInfo=arr[x][3];
		const xmlMark=arr[x]._xmlMark;
		if(xmlMark){
			const codes=window.getXmlLikeStyleContent(dataobj.note,xmlMark);
			for(let ci=0,cs=codes.length,tmp;ci<cs;++ci){
				const lines=codes[ci];
				const trait={code:dataCode,dataId:0,value:lines.join('\n'),};
				if(trait.value.replace(f.tbl[4],'')) traits.push(trait);
			}
			continue;
		}
		const noteKey=arr[x][0];
	}
	
	return;
},t).
getP;

new cfc(Game_Battler.prototype).
addBase('onExecuteDamageGotEval_eval',function f(){
	const traits=this._traitsWithId(f.tbl[3]._key2content.onExecuteDamageGotEval[2],0);
	for(let x=traits.length;x--;){
		EVAL.call(this,traits[x].value);
	}
},t).
getP;

new cfc(Game_Action.prototype).
add('apply_onExecuteDamage',function f(target){
	const rtv=f.ori.apply(this,arguments);
	target.onExecuteDamageGotEval_eval();
	return rtv;
}).
getP;


})();

