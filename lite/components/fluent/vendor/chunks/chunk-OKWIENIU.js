import{$a as N,$f as C,Ag as J,Bg as K,Ib as w,J as r,Jb as F,Kb as T,Ma as x,Mg as Q,Na as B,Ng as U,Oa as y,Qf as R,Rf as W,Sf as D,Sg as Y,Tf as j,Tg as Z,Ug as _,Wg as V,Xa as o,Xg as oo,Ya as i,Za as l,_f as q,a as u,b,c as h,dg as E,e as t,ec as P,eg as L,f as g,fa as k,fg as M,g as $,ga as m,ha as f,hc as d,i as s,ib as z,j as n,jb as H,kb as S,lh as eo,mg as G,nc as c,og as O,rg as X,sg as A,tg as I,x as v,zh as ro}from"./chunk-HNNKV5I5.js";import{b as p}from"./chunk-QNSMFO5X.js";import{c as a}from"./chunk-YYJWUIYG.js";var ao=(e=":focus-visible")=>a`
  ${p("inline-flex")}

  :host {
    --icon-spacing: ${Z};
    position: relative;
    contain: layout style;
    vertical-align: middle;
    align-items: center;
    box-sizing: border-box;
    justify-content: center;
    text-align: center;
    text-decoration-line: none;
    margin: 0;
    min-height: 32px;
    outline-style: none;
    background-color: ${k};
    color: ${u};
    border: ${Q} solid ${w};
    padding: 0 ${V};
    min-width: 96px;
    border-radius: ${D};
    font-size: ${L};
    font-family: ${C};
    font-weight: ${O};
    line-height: ${A};
    transition-duration: ${eo};
    transition-property: background, border, color;
    transition-timing-function: ${ro};
    cursor: pointer;
    user-select: none;
  }

  .content {
    display: inherit;
  }

  :host(:hover) {
    background-color: ${m};
    color: ${b};
    border-color: ${F};
  }

  :host(:hover:active) {
    background-color: ${f};
    border-color: ${T};
    color: ${h};
    outline-style: none;
  }

  :host(${e}) {
    border-color: ${d};
    outline: ${U} solid ${d};
    box-shadow: ${K}, 0 0 0 2px ${c};
  }

  @media screen and (prefers-reduced-motion: reduce) {
    :host {
      transition-duration: 0.01ms;
    }
  }

  ::slotted(svg) {
    font-size: 20px;
    height: 20px;
    width: 20px;
    fill: currentColor;
  }

  ::slotted([slot='start']) {
    margin-inline-end: var(--icon-spacing);
  }

  ::slotted([slot='end']),
  [slot='end'] {
    flex-shrink: 0;
    margin-inline-start: var(--icon-spacing);
  }

  :host([icon-only]) {
    min-width: 32px;
    max-width: 32px;
  }

  :host([size='small']) {
    --icon-spacing: ${Y};
    min-height: 24px;
    min-width: 64px;
    padding: 0 ${_};
    border-radius: ${W};
    font-size: ${E};
    line-height: ${X};
    font-weight: ${G};
  }

  :host([size='small'][icon-only]) {
    min-width: 24px;
    max-width: 24px;
  }

  :host([size='large']) {
    min-height: 40px;
    border-radius: ${j};
    padding: 0 ${oo};
    font-size: ${M};
    line-height: ${I};
  }

  :host([size='large'][icon-only]) {
    min-width: 40px;
    max-width: 40px;
  }

  :host([size='large']) ::slotted(svg) {
    font-size: 24px;
    height: 24px;
    width: 24px;
  }

  :host(:is([shape='circular'], [shape='circular']${e})) {
    border-radius: ${q};
  }

  :host(:is([shape='square'], [shape='square']${e})) {
    border-radius: ${R};
  }

  :host([appearance='primary']) {
    background-color: ${z};
    color: ${r};
    border-color: transparent;
  }

  :host([appearance='primary']:hover) {
    background-color: ${H};
  }

  :host([appearance='primary']:is(:hover, :hover:active):not(${e})) {
    border-color: transparent;
  }

  :host([appearance='primary']:is(:hover, :hover:active)) {
    color: ${r};
  }

  :host([appearance='primary']:hover:active) {
    background-color: ${S};
  }

  :host([appearance='primary']${e}) {
    border-color: ${r};
    box-shadow: ${J}, 0 0 0 2px ${c};
  }

  :host([appearance='outline']) {
    background-color: ${o};
  }

  :host([appearance='outline']:hover) {
    background-color: ${i};
  }

  :host([appearance='outline']:hover:active) {
    background-color: ${l};
  }

  :host([appearance='subtle']) {
    background-color: ${x};
    color: ${t};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) {
    background-color: ${B};
    color: ${g};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover:active) {
    background-color: ${y};
    color: ${$};
    border-color: transparent;
  }

  :host([appearance='subtle']:hover) ::slotted(svg) {
    fill: ${s};
  }

  :host([appearance='subtle']:hover:active) ::slotted(svg) {
    fill: ${n};
  }

  :host([appearance='transparent']) {
    background-color: ${o};
    color: ${t};
  }

  :host([appearance='transparent']:hover) {
    background-color: ${i};
    color: ${s};
  }

  :host([appearance='transparent']:hover:active) {
    background-color: ${l};
    color: ${n};
  }

  :host(:is([appearance='transparent'], [appearance='transparent']:is(:hover, :active))) {
    border-color: transparent;
  }
`,to=ao(),lo=a`
  ${to}

  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable])),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover),
  :host(:is(:disabled, [disabled], [disabled-focusable], [appearance]:disabled, [appearance][disabled], [appearance][disabled-focusable]):hover:active) {
    background-color: ${N};
    border-color: ${P};
    color: ${v};
    cursor: not-allowed;
  }

  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='primary']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
  }

  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='outline']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${o};
  }

  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='subtle']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    background-color: ${o};
    border-color: transparent;
  }

  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable])),
  :host([appearance='transparent']:is(:disabled, [disabled], [disabled-focusable]):is(:hover, :hover:active)) {
    border-color: transparent;
    background-color: ${o};
  }

  @media (forced-colors: active) {
    :host {
      background-color: ButtonFace;
      color: ButtonText;
    }

    :host(:is(:hover, :focus-visible)) {
      border-color: Highlight !important;
    }

    :host([appearance='primary']:not(:is(:hover, :focus-visible))) {
      background-color: Highlight;
      color: HighlightText;
      forced-color-adjust: none;
    }

    :host(
        :is(
            :disabled,
            [disabled],
            [disabled-focusable],
            [appearance]:disabled,
            [appearance][disabled],
            [appearance][disabled-focusable]
          )
      ) {
      background-color: ButtonFace;
      color: GrayText;
      border-color: ButtonText;
    }
  }
`;export{ao as a,lo as b};
