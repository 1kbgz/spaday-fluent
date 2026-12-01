import{b as P}from"./chunk-2GB3IZCG.js";import{a as M,e as O}from"./chunk-KR5WVWFX.js";import{e as I,g as r,m as o,u as a}from"./chunk-ZCGJHAVB.js";import{e as p}from"./chunk-5KOF3C2M.js";import{$a as x,Eb as N,K as f,Mg as D,Ng as T,Rf as z,Sf as C,Sg as H,Tg as e,bc as B,e as g,ec as F,f as h,fa as t,g as $,ga as v,ha as y,l as k,mb as S,nc as w,x as b}from"./chunk-66FKQRX2.js";import{a as u}from"./chunk-LOFKO3JB.js";import{a as n}from"./chunk-7O65GME5.js";import{b as m}from"./chunk-VBVCDVGG.js";import{b as l}from"./chunk-ANC4XRZL.js";import{e as i}from"./chunk-2GARCYP3.js";import{a as d}from"./chunk-EE4PLJGR.js";import{c as s}from"./chunk-YYJWUIYG.js";var R=s`
  ${m("inline-grid")}

  :host {
    -webkit-tap-highlight-color: transparent;
    ${M}
    align-items: center;
    background-color: ${t};
    border-radius: ${C};
    box-sizing: border-box;
    color: ${g};
    column-gap: ${H};
    cursor: pointer;
    grid-template-areas: 'indicator start content';
    grid-template-columns: auto auto 1fr;
    min-height: 32px;
    padding: ${e};
    text-align: start;
  }

  .content {
    grid-area: content;
    line-height: 1;
  }

  ::slotted([slot='start']) {
    grid-area: start;
  }

  :host(:hover) {
    background-color: ${v};
    color: ${h};
  }

  :host(:active) {
    background-color: ${y};
    color: ${$};
  }

  :host(${r}) {
    background-color: ${t};
    color: ${b};
    cursor: default;
  }

  .checkmark-16-filled {
    fill: currentColor;
    width: 16px;
  }

  slot[name='checked-indicator'] > *,
  ::slotted([slot='checked-indicator']) {
    aspect-ratio: 1;
    flex: 0 0 auto;
    grid-area: indicator;
    visibility: hidden;
  }

  :host(${a}) :is(slot[name='checked-indicator'] > *, ::slotted([slot='checked-indicator'])) {
    visibility: visible;
  }

  :host(${o}) .checkmark-16-filled,
  :host(:not(${o})) .checkmark-12-regular {
    display: none;
  }

  :host(${o}) .checkmark-12-regular {
    background-color: ${t};
    border-radius: ${z};
    border: ${D} solid ${N};
    box-sizing: border-box;
    cursor: pointer;
    fill: transparent;
    position: relative;
    visibility: visible;
    width: 16px;
  }

  :host(${o}${a}) .checkmark-12-regular {
    background-color: ${S};
    border-color: ${B};
    fill: ${f};
  }

  :host(${r}${o}) .checkmark-12-regular {
    border-color: ${F};
  }

  :host(${r}${o}${a}) .checkmark-12-regular {
    background-color: ${x};
  }

  :host([active]) {
    border: ${T} solid ${w};
  }

  @supports (selector(:host(:has(*)))) {
    :host(:has([slot='start']:not([size='16']))) {
      column-gap: ${e};
    }
  }

  :host(${I}) {
    column-gap: ${e};
    grid-template-areas:
      'indicator start content'
      'indicator start description';
  }

  ::slotted([slot='description']) {
    color: ${k};
    grid-area: description;
    ${O}
  }

  @media (forced-colors: active) {
    :host(${r}) {
      color: GrayText;
    }
  }
`;var A=i.partial(`
  <svg aria-hidden="true" class="checkmark-16-filled" viewBox="0 0 16 16">
    <path
      d="M14.046 3.486a.75.75 0 0 1-.032 1.06l-7.93 7.474a.85.85 0 0 1-1.188-.022l-2.68-2.72a.75.75 0 1 1 1.068-1.053l2.234 2.267l7.468-7.038a.75.75 0 0 1 1.06.032"
    />
  </svg>
  <svg aria-hidden="true" class="checkmark-12-regular" viewBox="0 0 12 12">
    <path
      d="M9.854 3.146a.5.5 0 0 1 0 .708l-4.5 4.5a.5.5 0 0 1-.708 0l-2-2a.5.5 0 1 1 .708-.708L5 7.293l4.146-4.147a.5.5 0 0 1 .708 0"
    />
  </svg>
`);function G(c={}){return i`
    <slot name="checked-indicator">${n(c.checkedIndicator)}</slot>
    ${p(c)}
    <div class="content" part="content">
      <slot ${l({property:"freeformOutputs",filter:d("output")})}></slot>
    </div>
    <div class="description" part="description">
      <slot name="description" ${l("descriptionSlot")}></slot>
    </div>
  `}var W=G({checkedIndicator:A});var ro={name:P,registry:u.registry,styles:R,template:W};export{R as a,W as b,ro as c};
