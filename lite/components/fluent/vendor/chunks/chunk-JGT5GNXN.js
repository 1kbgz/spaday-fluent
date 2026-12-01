import{d as T}from"./chunk-5FAW5K7X.js";import{$g as e,Ma as $,Na as v,Oa as b,Pa as f,Qa as k,Ra as S,Rg as N,Sa as y,Sf as H,Sg as n,Wg as i,Xa as x,Ya as B,Za as z,Zg as a,_a as X,ah as w,dh as V,e as g,eg as F,f as u,g as h,h as o,ih as s,jh as A,lh as M,nc as r,o as m,sg as L,yh as P}from"./chunk-66FKQRX2.js";import{a as d}from"./chunk-LOFKO3JB.js";import{b as p}from"./chunk-VBVCDVGG.js";import{b as c}from"./chunk-6PLANGD5.js";import{e as t}from"./chunk-2GARCYP3.js";import{c as l}from"./chunk-YYJWUIYG.js";var D=t`
  <svg viewBox="0 0 12 12" fill="currentColor">
    <path
      d="M4.65 2.15a.5.5 0 000 .7L7.79 6 4.65 9.15a.5.5 0 10.7.7l3.5-3.5a.5.5 0 000-.7l-3.5-3.5a.5.5 0 00-.7 0z"
    ></path>
  </svg>
`,_=t`
  <template>
    <div class="positioning-region" part="positioning-region">
      <div class="content" part="content">
        <span class="chevron" part="chevron" aria-hidden="true">
          <slot name="chevron">${D}</slot>
        </span>
        <slot name="start"></slot>
        <slot></slot>
        <slot name="end"></slot>
      </div>
      <div class="aside" part="aside">
        <slot name="aside"></slot>
      </div>
    </div>
    <div role="group" class="items" part="items">
      <slot name="item" ${c("itemSlot")} @slotchange="${C=>C.handleItemSlotChange()}"></slot>
    </div>
  </template>
`;var j=l`
  ${p("block")}

  :host {
    --_subitem-padding-inline-start: ${a};

    outline: none;
    font-size: ${F};
    line-height: ${L};
  }

  :host([size='small']) {
    --_subitem-padding-inline-start: ${i};
  }

  :host(:focus-visible) .positioning-region {
    box-shadow: ${e} ${e} ${e} ${w}
      ${r} inset;
  }

  /**
   * Default variants:
   * Size - medium
   * Appearance - subtle
   */
  .positioning-region {
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    height: ${A};
    padding-inline-end: ${V};
    border-radius: ${H};
    background-color: ${$};
    color: ${g};
    gap: ${n};
  }

  @media (prefers-contrast: more) {
    :host(:focus-visible) .positioning-region {
      outline: 1px solid ${r};
    }
  }

  .content {
    display: flex;
    align-items: center;
    gap: ${n};
  }

  .chevron {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    justify-content: center;
    width: ${a};
    height: ${s};
    transition: transform ${M} ${P};
    transform: rotate(0deg);
  }

  .chevron:dir(rtl) {
    transform: rotate(180deg);
  }

  .chevron svg {
    inline-size: 12px;
    block-size: 12px;
  }

  .aside {
    display: flex;
    align-items: center;
  }

  .positioning-region:hover {
    background-color: ${v};
    color: ${u};
  }

  .positioning-region:active {
    background-color: ${b};
    color: ${h};
  }

  ::slotted([slot='start']),
  ::slotted([slot='end']),
  ::slotted(:not([slot])) {
    display: flex;
    align-items: center;
    min-width: 0;
  }

  ::slotted([slot='start']) {
    flex-shrink: 0;
  }

  ::slotted(:not([slot])) {
    padding-inline: ${N};
  }

  .items {
    display: none;
    padding-inline-start: var(--_subitem-padding-inline-start);
  }

  :host([expanded]) .items {
    display: block;
  }

  :host([empty]) .chevron,
  :host([empty]) .items {
    visibility: hidden;
  }

  :host([selected]) .positioning-region {
    background-color: ${f};
    color: ${o};
  }

  :host([selected]) .content,
  :host([selected]) .chevron {
    color: ${m};
  }

  :host([size='small']) .positioning-region {
    height: ${s};
    padding-inline-start: ${i};
  }

  :host([appearance='subtle-alpha']) .positioning-region:hover {
    background-color: ${k};
  }

  :host([appearance='subtle-alpha']) .positioning-region:active {
    background-color: ${S};
  }

  :host([appearance='subtle-alpha'][selected]) .positioning-region {
    background-color: ${y};
    color: ${o};
  }

  :host([appearance='transparent']) .positioning-region {
    background-color: ${x};
  }

  :host([appearance='transparent']) .positioning-region:hover {
    background-color: ${B};
  }

  :host([appearance='transparent']) .positioning-region:active {
    background-color: ${z};
  }

  :host([appearance='transparent'][selected]) .positioning-region {
    background-color: ${X};
    color: ${o};
  }

  :host([expanded]) .chevron {
    transform: rotate(90deg);
  }
`;var W={name:T,registry:d.registry,styles:j,template:_};export{_ as a,j as b,W as c};
