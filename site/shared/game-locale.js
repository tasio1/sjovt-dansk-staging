/* Optional support-language presenter. It never owns answers, round state or storage. */
(function(root){
  'use strict';
  const own=(object,key)=>object&&Object.prototype.hasOwnProperty.call(object,key)?object[key]:undefined;
  const valid=value=>typeof value==='string'&&value.trim().length>0;
  const interpolate=(value,vars)=>String(value??'').replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g,(token,key)=>own(vars,key)===undefined?token:String(vars[key]));
  function create(catalog={}){
    const daKeys=Object.keys(catalog.da?.messages||{});
    const complete=locale=>Boolean(catalog[locale]?.messages)&&daKeys.length>0&&daKeys.every(k=>valid(catalog[locale].messages[k]));
    // Cache skew: complete UI messages alone cannot certify exercise support.
    // Require every support field in the original or the two legacy catalogs.
    const expectedItems=new Map();
    for(const locale of ['da','en','uk'])for(const [id,fields] of Object.entries(catalog[locale]?.items||{})){
      if(!expectedItems.has(id))expectedItems.set(id,new Set());
      for(const field of Object.keys(fields||{}))expectedItems.get(id).add(field);
    }
    const itemsComplete=locale=>[...expectedItems].every(([id,fields])=>[...fields].every(field=>valid(own(own(catalog[locale]?.items,id),field))));
    if(complete('en')&&complete('uk')){
      if(complete('pl')&&itemsComplete('pl'))root.Sjovt?.locale?.markReady?.(['da','en','uk','pl']);
      else root.Sjovt?.locale?.markReady?.();   // legacy contract: da/en/uk only, pl honestly falls back to da
    }
    const original=new WeakMap();
    const code=()=>{const v=root.Sjovt?.locale?.get?.();return v==='en'||v==='uk'||v==='pl'?v:'da';};
    const field=(locale,table,id,key)=>table==='messages'?own(own(own(catalog,locale),table),id):own(own(own(own(catalog,locale),table),id),key);
    function resolve(table,id,key,daFallback,vars={}){
      const lang=code(), value=field(lang,table,id,key), da=field('da',table,id,key);
      return valid(value)?{text:interpolate(value,vars),lang}:valid(da)?{text:interpolate(da,vars),lang:'da'}:{text:interpolate(daFallback,vars),lang:'da'};
    }
    function entry(key,vars={},daFallback=''){return resolve('messages',key,null,daFallback,vars);}
    function item(id,key,daFallback=''){return resolve('items',id,key,daFallback);}
    function apply(node,value){if(node){node.textContent=value.text;node.lang=value.lang;}return value;}
    function set(node,key,vars={},daFallback=''){return apply(node,entry(key,vars,daFallback));}
    function setItem(node,id,key,daFallback=''){return apply(node,item(id,key,daFallback));}
    function setParts(node,key,vars={},languages={},daFallback=''){
      const value=entry(key,{},daFallback);if(!node)return value;
      node.lang=value.lang;const fragment=node.ownerDocument.createDocumentFragment();let end=0;
      for(const match of value.text.matchAll(/\{([A-Za-z][A-Za-z0-9_]*)\}/g)){
        fragment.append(value.text.slice(end,match.index));const name=match[1],v=own(vars,name);if(v===undefined)fragment.append(match[0]);else if(own(languages,name)){const span=node.ownerDocument.createElement('span');span.lang=languages[name];span.textContent=String(v);fragment.append(span);}else fragment.append(String(v));end=match.index+match[0].length;
      }
      fragment.append(value.text.slice(end));node.replaceChildren(fragment);return value;
    }
    function paint(scope=root.document){if(!scope?.querySelectorAll)return;
      for(const node of scope.querySelectorAll('[data-i18n],[data-i18n-aria-label],[data-i18n-title],[data-i18n-placeholder]')){
        let saved=original.get(node);if(!saved){saved={text:node.textContent};for(const attr of ['aria-label','title','placeholder'])saved[attr]=node.getAttribute(attr);original.set(node,saved);}
        const key=node.getAttribute('data-i18n');if(key&&!node.children.length)set(node,key,{},saved.text);
        for(const attr of ['aria-label','title','placeholder']){const k=node.getAttribute('data-i18n-'+attr);if(k){const value=entry(k,{},saved[attr]??'');node.setAttribute(attr,value.text);if(!key)node.lang=value.lang;}}
      }
    }
    function watch(fn){if(typeof fn!=='function')return ()=>{};fn();root.addEventListener('sd:localechange',fn);return ()=>root.removeEventListener('sd:localechange',fn);}
    return Object.freeze({get:code,t:(key,vars={},daFallback='')=>entry(key,vars,daFallback).text,entry,set,item,setItem,setParts,paint,watch});
  }
  root.SjovtGameLocale=Object.freeze({create});
})(typeof window==='undefined'?globalThis:window);