import{b as P}from"./chunk-C2DYEZC2.js";import{c as o,g as t}from"./chunk-ZCGJHAVB.js";import{$a as y,Bg as F,Eb as N,Fb as H,Gb as w,K as m,L as v,M as f,Ng as T,Rg as C,Xa as x,_f as B,ec as a,hc as s,l as g,m as p,mb as n,n as b,nb as i,nc as S,nh as D,ob as d,x as c,zh as I}from"./chunk-66FKQRX2.js";import{a as k}from"./chunk-LOFKO3JB.js";import{a as u}from"./chunk-7O65GME5.js";import{b as $}from"./chunk-VBVCDVGG.js";import{e as h}from"./chunk-2GARCYP3.js";import{c as l}from"./chunk-YYJWUIYG.js";var A=l`
  ${$("inline-flex")}

  :host {
    box-sizing: border-box;
    align-items: center;
    flex-direction: row;
    outline: none;
    user-select: none;
    contain: content;
    padding: 0 ${C};
    width: 40px;
    height: 20px;
    background-color: ${x};
    border: 1px solid ${N};
    border-radius: ${B};
  }

  :host(:enabled) {
    cursor: pointer;
  }

  :host(:hover) {
    background: none;
    border-color: ${H};
  }
  :host(:active) {
    border-color: ${w};
  }
  :host(${t}),
  :host([readonly]) {
    border: 1px solid ${a};
    background-color: none;
    pointer: default;
  }
  :host(${o}) {
    background: ${n};
    border-color: ${n};
  }
  :host(${o}:hover) {
    background: ${i};
    border-color: ${i};
  }
  :host(${o}:active) {
    background: ${d};
    border-color: ${d};
  }
  :host(${o}${t}) {
    background: ${y};
    border-color: ${a};
  }
  .checked-indicator {
    height: 14px;
    width: 14px;
    border-radius: 50%;
    margin-inline-start: 0;
    background-color: ${g};
    transition-duration: ${D};
    transition-timing-function: ${I};
    transition-property: margin-inline-start;
  }
  :host(${o}) .checked-indicator {
    background-color: ${m};
    margin-inline-start: calc(100% - 14px);
  }
  :host(${o}:hover) .checked-indicator {
    background: ${v};
  }
  :host(${o}:active) .checked-indicator {
    background: ${f};
  }
  :host(:hover) .checked-indicator {
    background-color: ${p};
  }
  :host(:active) .checked-indicator {
    background-color: ${b};
  }
  :host(${t}) .checked-indicator,
  :host([readonly]) .checked-indicator {
    background: ${c};
  }
  :host(${o}${t}) .checked-indicator {
    background: ${c};
  }

  :host(:focus-visible) {
    outline: none;
  }

  :host(:not([slot='input']):focus-visible) {
    border-color: ${s};
    outline: ${T} solid ${s};
    outline-offset: 1px;
    box-shadow: ${F}, 0 0 0 2px ${S};
  }

  @media (forced-colors: active) {
    :host {
      border-color: InactiveBorder;
    }
    :host(${o}),
    :host(${o}:active),
    :host(${o}:hover) {
      background: Highlight;
      border-color: Highlight;
    }
    .checked-indicator,
    :host(:hover) .checked-indicator,
    :host(:active) .checked-indicator {
      background-color: CanvasText;
    }
    :host(${o}) .checked-indicator,
    :host(${o}:hover) .checked-indicator,
    :host(${o}:active) .checked-indicator {
      background-color: HighlightText;
    }
    :host(${t}) .checked-indicator,
    :host(${o}${t}) .checked-indicator {
      background-color: GrayText;
    }
  }
`;function X(E={}){return h`
    <template
      @click="${(r,e)=>r.clickHandler(e.event)}"
      @input="${(r,e)=>r.inputHandler(e.event)}"
      @keydown="${(r,e)=>r.keydownHandler(e.event)}"
      @keyup="${(r,e)=>r.keyupHandler(e.event)}"
    >
      <slot name="switch">${u(E.switch)}</slot>
    </template>
  `}var z=X({switch:'<span class="checked-indicator" part="checked-indicator"></span>'});var V={name:P,registry:k.registry,styles:A,template:z};export{A as a,z as b,V as c};
