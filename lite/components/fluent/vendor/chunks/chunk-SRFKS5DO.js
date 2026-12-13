import{c as p}from"./chunk-NXZZ3KBM.js";import{Dg as a,Sf as s,fa as i,hc as n}from"./chunk-HIHP6YFR.js";import{a as r}from"./chunk-LSDCWGYI.js";import{b as m}from"./chunk-OT677VH5.js";import{b as e}from"./chunk-ANC4XRZL.js";import{e as o}from"./chunk-2GARCYP3.js";import{c as t}from"./chunk-YYJWUIYG.js";function c(){return o`
    <template>
      <slot ${e("items")}></slot>
    </template>
  `}var l=c();var d=t`
  ${m("grid")}

  :host {
    contain: layout style;
    block-size: auto;
    max-inline-size: 300px;
    min-inline-size: 160px;
    inline-size: auto;
    background-color: ${i};
    border: 1px solid ${n};
    border-radius: ${s};
    box-shadow: ${a};
    grid-template-columns: 10px max-content max-content minmax(0, 1fr) max-content max-content 10px;
    gap: 2px 0;
    padding: 4px;
  }

  ::slotted(*) {
    grid-column: 1 / -1;
  }
`;var w={name:p,registry:r.registry,styles:d,template:l};export{l as a,d as b,w as c};
