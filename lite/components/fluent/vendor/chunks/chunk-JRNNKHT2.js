import{e as p}from"./chunk-L44EJ2BO.js";import{a as n,b as u,c as b,d as f,e as y,f as c}from"./chunk-XJT6TMSN.js";import{d as s,e as a}from"./chunk-5KOF3C2M.js";import{Qf as m,Rf as l,Sf as d}from"./chunk-66FKQRX2.js";import{a as i}from"./chunk-LOFKO3JB.js";import{a as o}from"./chunk-7O65GME5.js";import{e as r}from"./chunk-2GARCYP3.js";import{c as t}from"./chunk-YYJWUIYG.js";var $=t`
  :host([shape='square']) {
    border-radius: ${m};
  }

  :host([shape='rounded']) {
    border-radius: ${d};
  }

  :host([shape='rounded']:is([size='tiny'], [size='extra-small'], [size='small'])) {
    border-radius: ${l};
  }

  ${c}
  ${y}
  ${f}
  ${b}
  ${u}
  ${n}

  @media (forced-colors: active) {
    :host,
    :host([appearance='outline']),
    :host([appearance='tint']) {
      border-color: CanvasText;
    }
  }
`;function h(e={}){return r`
    ${a(e)}
    <slot>${o(e.defaultContent)}</slot>
    ${s(e)}
  `}var g=h();var G={name:p,registry:i.registry,styles:$,template:g};export{$ as a,g as b,G as c};
