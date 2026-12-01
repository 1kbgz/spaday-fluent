import{b as h}from"./chunk-YC5C5T4H.js";import{$f as b,Sf as l,Sg as g,Vg as m,a as e,bh as c,dg as d,fa as s,hc as a,oc as r,pc as p,rg as f}from"./chunk-66FKQRX2.js";import{a as t}from"./chunk-LOFKO3JB.js";import{b as n}from"./chunk-VBVCDVGG.js";import{e as i}from"./chunk-2GARCYP3.js";import{c as o}from"./chunk-YYJWUIYG.js";var k=o`
  ${n("inline-flex")}

  :host(:not(:popover-open)) {
    display: none;
  }

  :host {
    --position-area: block-start;
    --position-try-options: flip-block;
    --block-offset: ${c};
    --inline-offset: ${g};
    background: ${s};
    border-radius: ${l};
    border: 1px solid ${a};
    box-sizing: border-box;
    color: ${e};
    display: inline-flex;
    filter: drop-shadow(0 0 2px ${r}) drop-shadow(0 4px 8px ${p});
    font-family: ${b};
    font-size: ${d};
    inset: unset;
    line-height: ${f};
    margin: unset; /* Remove browser default for [popover] */
    max-width: 240px;
    overflow: visible;
    padding: 4px ${m} 6px;
    position: absolute;
    position-area: var(--position-area);
    position-try-fallbacks: var(--position-try-options);
    width: auto;
    z-index: 1;
  }

  @supports (inset-area: block-start) {
    :host {
      inset-area: var(--position-area);
      position-try-fallbacks: var(--position-try-options);
    }
  }

  :host(:is([positioning^='above'], [positioning^='below'], :not([positioning]))) {
    margin-block: var(--block-offset);
  }

  :host(:is([positioning^='before'], [positioning^='after'])) {
    margin-inline: var(--inline-offset);
    --position-try-options: flip-inline;
  }

  :host([positioning='above-start']) {
    --position-area: block-start span-inline-end;
  }
  :host([positioning='above']) {
    --position-area: block-start;
  }
  :host([positioning='above-end']) {
    --position-area: block-start span-inline-start;
  }
  :host([positioning='below-start']) {
    --position-area: block-end span-inline-end;
  }
  :host([positioning='below']) {
    --position-area: block-end;
  }
  :host([positioning='below-end']) {
    --position-area: block-end span-inline-start;
  }
  :host([positioning='before-top']) {
    --position-area: inline-start span-block-end;
  }
  :host([positioning='before']) {
    --position-area: inline-start;
  }
  :host([positioning='before-bottom']) {
    --position-area: inline-start span-block-start;
  }
  :host([positioning='after-top']) {
    --position-area: inline-end span-block-end;
  }
  :host([positioning='after']) {
    --position-area: inline-end;
  }
  :host([positioning='after-bottom']) {
    --position-area: inline-end span-block-start;
  }
`;var u=i`
  <template>
    <slot></slot>
  </template>
`;var H={name:h,registry:t.registry,styles:k,template:u};export{k as a,u as b,H as c};
