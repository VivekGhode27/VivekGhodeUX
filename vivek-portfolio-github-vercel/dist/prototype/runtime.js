/* Runs the design template with React: {{ value }}, <sc-if>, <sc-for>. */
class DCLogic extends React.Component {
  render() { return DCLogic.draw(this.renderVals()); }
}
{
const EVENTS={onclick:'onClick',onchange:'onChange',onkeydown:'onKeyDown',onblur:'onBlur'};
const NAMES={class:'className',for:'htmlFor',tabindex:'tabIndex',inputmode:'inputMode',autocomplete:'autoComplete',maxlength:'maxLength',readonly:'readOnly',spellcheck:'spellCheck'};
const camel=s=>s.replace(/^-/,'').replace(/-([a-z])/g,(_,c)=>c.toUpperCase());
const get=path=>{const k=path.trim().split('.');return s=>k.reduce((o,x)=>o==null?o:x==='true'?true:x==='false'?false:o[x],s)};
/* one {{ }} alone keeps its type; mixed text becomes a string */
const read=text=>{
  const only=text.match(/^\s*\{\{([^}]*)\}\}\s*$/);if(only)return get(only[1]);
  if(!text.includes('{{'))return ()=>text;
  const parts=text.split(/\{\{([^}]*)\}\}/).map((p,i)=>i%2?get(p):()=>p);
  return s=>parts.map(p=>p(s)??'').join('');
};
const styles=text=>{
  const rules=text.split(/;(?![^(]*\))/).map(r=>r.trim()).filter(Boolean).map(r=>{const i=r.indexOf(':'),p=r.slice(0,i).trim();return [p.startsWith('--')?p:p.startsWith('-webkit-')?'Webkit'+camel('-'+p.slice(7)).replace(/^./,c=>c.toUpperCase()):camel(p),read(r.slice(i+1).trim())]});
  return s=>Object.fromEntries(rules.map(([p,f])=>[p,f(s)]));
};
const kids=node=>{const c=[...node.childNodes].map(compile).filter(Boolean);return s=>c.map(f=>f(s))};
function compile(node){
  if(node.nodeType===3){if(!node.data.trim()&&node.data.includes('\n'))return null;const f=read(node.data);return s=>{const v=f(s);return v===true||v===false?null:v}}
  if(node.nodeType!==1)return null;
  const tag=node.localName,inner=kids(node);
  if(tag==='sc-if'){const f=read(node.getAttribute('value'));return s=>f(s)?React.createElement(React.Fragment,null,...inner(s)):null}
  if(tag==='sc-for'){const f=read(node.getAttribute('list')),as=node.getAttribute('as');return s=>React.createElement(React.Fragment,null,...(f(s)||[]).map((x,i)=>React.createElement(React.Fragment,{key:i},...inner({...s,[as]:x}))))}
  const attrs=[...node.attributes].map(a=>{
    if(a.name==='style')return ['style',styles(a.value)];
    const n=EVENTS[a.name]||NAMES[a.name]||(/^(aria|data)-/.test(a.name)?a.name:camel(a.name)),f=read(a.value);
    return [n,a.value===''?()=>true:f];
  });
  const leaf=['input','textarea','img','path','circle'].includes(tag);
  return s=>{const p=Object.fromEntries(attrs.map(([n,f])=>[n,f(s)]));return leaf?React.createElement(tag,p):React.createElement(tag,p,...inner(s))};
}
const draw=kids(document.getElementById('template').content);
DCLogic.draw=s=>React.createElement(React.Fragment,null,...draw(s));
}
