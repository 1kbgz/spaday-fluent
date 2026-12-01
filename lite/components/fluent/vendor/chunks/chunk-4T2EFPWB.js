import{e as L,i as Q}from"./chunk-K5D4OA72.js";import{a as q,d as J,e as K}from"./chunk-KR5WVWFX.js";import{g as o,n as W,p as E}from"./chunk-ZCGJHAVB.js";import{$a as w,Eb as x,Fb as N,Gb as z,Ib as B,Jb as _,Kb as H,Mg as r,Ng as n,Qf as C,Rg as i,Sf as l,Tg as V,Ug as X,Vg as j,Wg as G,Xa as k,a as g,bc as e,bh as c,ch as s,dh as d,ec as F,fa as f,hc as t,ic as a,kh as I,l as $,mc as T,na as v,nb as y,nc as D,nh as O,ob as S,rg as M,s as b,sg as A,tg as P,th as R,wh as U,x as m}from"./chunk-66FKQRX2.js";import{a as h}from"./chunk-LOFKO3JB.js";import{b as u}from"./chunk-VBVCDVGG.js";import{c as p}from"./chunk-YYJWUIYG.js";var Y=p`
  ${u("inline-flex")}

  :host {
    --_indicator-size: 20px;
    --_placeholder-color: ${b};
    --_initial-display: attr(initial-display raw-string, attr(placeholder raw-string, none));

    box-sizing: border-box;
    color: ${g};
    cursor: pointer;
  }

  :host(${E}) {
    color: var(--_placeholder-color);
  }

  .control {
    --control-border-color: ${B};
    appearance: none;
    background-color: ${f};
    border-radius: ${l};
    border: ${r} solid ${t};
    box-shadow: inset 0 0 0 ${r} var(--control-border-color);
    box-sizing: border-box;
    color: inherit;
    column-gap: ${i};
    display: inline-grid;
    grid-template-columns: 1fr var(--_indicator-size);
    justify-content: space-between;
    min-width: 160px;
    overflow: hidden;
    padding: ${s} ${j};
    white-space: normal;
    position: relative;
    text-align: start;
    width: 100%;
    z-index: 1;
    ${q}
  }

  :host([size='small']) .control {
    column-gap: ${i};
    padding: ${c} ${V};
    ${K}
  }

  :host([size='large']) .control {
    column-gap: ${X};
    padding: ${d} ${G};
    ${J}
  }

  /* webkit, firefox */
  :host(:not(:has([slot='control']))) slot[name='control']::before {
    content: var(--_initial-display);
  }
  /* chromium */
  @scope {
    :scope:not(:has([slot='control'])) slot[name='control']::before {
      content: var(--_initial-display);
    }
  }

  :host(:is(:not([value]), [value=''])) slot[name='control']::before {
    color: var(--_placeholder-color);
  }

  ::slotted(:is(input, button)) {
    all: unset;
  }

  slot[name='control']::before,
  ::slotted(:is(input, button)) {
    grid-area: 1 / 1;
  }

  ::slotted(button) {
    cursor: pointer;
  }

  ::slotted(input) {
    cursor: text;
    min-width: 0;
    width: 100%;
  }

  ::slotted(input)::placeholder {
    color: var(--_placeholder-color);
  }

  :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    all: unset;
    align-items: center;
    appearance: none;
    aspect-ratio: 1;
    color: ${$};
    display: inline-flex;
    grid-area: 1 / 2;
    justify-content: center;
    width: var(--_indicator-size);
  }

  :host([size='small']) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --_indicator-size: 16px;
  }

  :host([size='large']) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --_indicator-size: 24px;
  }

  .control::after,
  .control::before {
    content: '' / '';
    inset: auto 0 0;
    pointer-events: none;
    position: absolute;
  }

  .control::before {
    background-color: ${x};
    height: ${r};
  }

  .control::after {
    background-color: ${e};
    height: ${n};
    scale: 0 1;
    transition: scale ${I} ${U};
  }

  /**
  * focus-ring style uses lingering :focus-within selector due to platform limitations
  * TODO: Convert selector to \`:host(:has(:focus-visible)) .control\` when browser support increases
  * ISSUE: https://issues.chromium.org/issues/40062355
  */
  :host(:where(:focus-within)) .control {
    border-radius: ${l};
    box-shadow: inset 0 0 0 1px ${T};
    outline: ${n} solid ${D};
  }

  :host(:where(${W}, :focus-within)) .control::after {
    scale: 1 1;
    transition-duration: ${O};
    transition-timing-function: ${R};
  }

  :host([appearance='transparent']) .control {
    --control-border-color: ${a};
    background-color: ${k};
    border-radius: ${C};
  }

  .control:hover {
    --control-border-color: ${_};
  }

  .control:hover::before {
    background-color: ${N};
  }

  .control:hover::after {
    background-color: ${y};
  }

  .control:active {
    --control-border-color: ${H};
  }

  .control:active::before {
    background-color: ${z};
  }

  .control:active::after {
    background-color: ${S};
  }

  :host([appearance='transparent']) .control:is(:hover, :active) {
    --control-border-color: ${a};
  }

  :host([appearance='transparent']) .control:hover::after {
    background-color: ${e};
  }

  :host([appearance='filled-darker']) .control {
    background-color: ${v};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control {
    --control-border-color: ${t};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control:is(:hover, :active) {
    --control-border-color: ${t};
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control::before {
    background-color: initial;
  }

  :host(:where([appearance='filled-lighter'], [appearance='filled-darker'])) .control:is(:hover, :active)::after {
    background-color: ${e};
  }

  :host(${o}),
  :host(${o}) ::slotted(:where(button, input)) {
    cursor: not-allowed;
  }

  :host(${o}) .control::before,
  :host(${o}) .control::after {
    content: none;
  }

  :host(${o}) .control:is(*, :active, :hover),
  :host(${o}) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
    --control-border-color: ${F};
    background-color: ${w};
    color: ${m};
  }

  ::slotted(:not([slot]):not([popover])),
  ::slotted([popover]:not(:popover-open)) {
    display: none;
  }

  @supports not (anchor-name: --anchor) {
    :host {
      --listbox-max-height: 50vh;
      --margin-offset: calc(${A} + (${s} * 2) + ${r});
    }

    :host([size='small']) {
      --margin-offset: calc(${M} + (${c} * 2) + ${r});
    }

    :host([size='large']) {
      --margin-offset: calc(${P} + (${d} * 2) + ${r});
    }
  }

  @media (forced-colors: active) {
    :host(${o}) .control {
      border-color: GrayText;
    }
    :host(${o}) :where(slot[name='indicator'] > *, ::slotted([slot='indicator'])) {
      color: GrayText;
    }
  }
`;var so={name:L,registry:h.registry,styles:Y,template:Q};export{Y as a,so as b};
