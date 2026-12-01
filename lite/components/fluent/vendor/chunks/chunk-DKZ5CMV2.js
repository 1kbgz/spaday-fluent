import{e as b}from"./chunk-EJVTU6SA.js";import{$f as d,Ib as p,Mb as c,Mg as t,Nb as h,V as l,Yb as f,a as n,dg as g,e as i,l as s,mg as m}from"./chunk-66FKQRX2.js";import{a as r}from"./chunk-LOFKO3JB.js";import{b as a}from"./chunk-VBVCDVGG.js";import{e as o}from"./chunk-2GARCYP3.js";import{c as e}from"./chunk-YYJWUIYG.js";var u=e`
  ${a("flex")}

  :host {
    --_vertical-min-height: 10px;

    contain: content;
  }

  :host::after,
  :host::before {
    align-self: center;
    background: ${c};
    box-sizing: border-box;
    content: '';
    display: flex;
    flex-grow: 1;
    height: ${t};
  }

  :host([inset]) {
    padding: 0 12px;
  }

  :host ::slotted(*) {
    color: ${i};
    font-family: ${d};
    font-size: ${g};
    font-weight: ${m};
    margin: 0;
    padding: 0 12px;
  }

  :host([align-content='start'])::before,
  :host([align-content='end'])::after {
    flex-basis: 12px;
    flex-grow: 0;
    flex-shrink: 0;
  }

  :host([orientation='vertical']) {
    align-items: center;
    flex-direction: column;
    height: 100%;
  }

  :host([orientation='vertical'][inset])::before {
    margin-top: 12px;
  }

  :host([orientation='vertical'][inset])::after {
    margin-bottom: 12px;
  }

  :host([orientation='vertical'])::before,
  :host([orientation='vertical'])::after {
    width: ${t};
    min-height: var(--_vertical-min-height);
    height: 100%;
  }

  /**
   * Use @supports to avoid the scoped styles from applying in Safari. Because
   * Safari supports @scope but ':scope:has(*)' would select a host with no
   * children.
   */
  @supports not selector(:host(:has(*))) {
    @scope {
      :scope:has(*) {
        --_vertical-min-height: 20px;
      }
    }
  }

  :host(:has(*)) {
    --_vertical-min-height: 20px;
  }

  :host([orientation='vertical']) ::slotted(*) {
    display: flex;
    flex-direction: column;
    padding: 12px 0;
    line-height: 20px;
  }

  :host([orientation='vertical'][align-content='start'])::before {
    min-height: 8px;
  }
  :host([orientation='vertical'][align-content='end'])::after {
    min-height: 8px;
  }

  :host([appearance='strong'])::before,
  :host([appearance='strong'])::after {
    background: ${p};
  }
  :host([appearance='strong']) ::slotted(*) {
    color: ${n};
  }
  :host([appearance='brand'])::before,
  :host([appearance='brand'])::after {
    background: ${f};
  }
  :host([appearance='brand']) ::slotted(*) {
    color: ${l};
  }
  :host([appearance='subtle'])::before,
  :host([appearance='subtle'])::after {
    background: ${h};
  }
  :host([appearance='subtle']) ::slotted(*) {
    color: ${s};
  }

  @media (forced-colors: active) {
    :host([appearance='strong'])::before,
    :host([appearance='strong'])::after,
    :host([appearance='brand'])::before,
    :host([appearance='brand'])::after,
    :host([appearance='subtle'])::before,
    :host([appearance='subtle'])::after,
    :host::after,
    :host::before {
      background: WindowText;
      color: WindowText;
    }
  }
`;function v(){return o`<slot></slot>`}var x=v();var _={name:b,registry:r.registry,styles:u,template:x};export{u as a,x as b,_ as c};
