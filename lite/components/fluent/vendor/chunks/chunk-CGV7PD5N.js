import{d as D}from"./chunk-NZ6ULUZ7.js";import{c,f as e,w as u}from"./chunk-ZCGJHAVB.js";import{d as g,e as h}from"./chunk-5KOF3C2M.js";import{$a as S,$f as a,I as k,Rg as T,Sf as i,dg as z,e as f,eg as C,f as v,fa as w,g as y,ga as B,ia as F,l as x,mg as d,nc as N,rg as M,sg as H,x as s}from"./chunk-66FKQRX2.js";import{a as $}from"./chunk-LOFKO3JB.js";import{a as l}from"./chunk-7O65GME5.js";import{b}from"./chunk-VBVCDVGG.js";import{b as m}from"./chunk-ANC4XRZL.js";import{e as n}from"./chunk-2GARCYP3.js";import{c as p}from"./chunk-YYJWUIYG.js";var G=p`
  ${b("flex")}

  :host {
    align-items: center;
    background: ${w};
    border-radius: ${i};
    box-sizing: border-box;
    color: ${f};
    cursor: pointer;
    font: ${d} ${C} / ${H} ${a};
    gap: 4px;
    min-block-size: 32px;
    overflow: visible;
    padding-inline: 10px;
  }

  @supports (grid-template-columns: subgrid) {
    :host {
      display: grid;
      gap: 0;
      grid-template-columns: subgrid;
      padding-inline: unset;
    }
  }

  :host(:hover) {
    background: ${B};
    color: ${v};
  }

  :host(:active) {
    background-color: ${F};
    color: ${y};
  }

  :host(:active) ::slotted([slot='start']) {
    color: ${k};
  }

  :host(${e}) {
    background-color: ${S};
    color: ${s};
  }

  :host(${e}) ::slotted([slot='start']),
  :host(${e}) ::slotted([slot='end']) {
    color: ${s};
  }

  :host(:focus-visible) {
    border-radius: ${i};
    outline: 2px solid ${N};
  }

  :host(:not([role='menuitemcheckbox']):not([role='menuitemradio'])) .indicator,
  :host(:not([role='menuitemcheckbox']):not([role='menuitemradio'])) ::slotted([slot='indicator']),
  :host(:not(${u})) .submenu-glyph,
  :host(:not(${u})) ::slotted([slot='submenu-glyph']) {
    display: none;
  }

  :host(:not(${c})) .indicator,
  :host(:not(${c})) ::slotted([slot='indicator']) {
    visibility: hidden;
  }

  .indicator,
  ::slotted([slot='indicator']),
  ::slotted([slot='start']),
  ::slotted([slot='end']),
  .submenu-glyph,
  ::slotted([slot='submenu-glyph']) {
    margin-inline: ${T};
  }

  ::slotted([slot='end']) {
    color: ${x};
    font: ${d} ${z} / ${M} ${a};
    white-space: nowrap;
  }

  .indicator,
  ::slotted([slot='indicator']) {
    grid-column: 2 / span 1;
    width: 20px;
  }

  ::slotted([slot='start']) {
    display: inline-flex;
    grid-column: 3 / span 1;
  }

  .content {
    flex-grow: 1;
    grid-column: 4 / span 1;
    padding: 0 2px;
    white-space: nowrap;
  }

  ::slotted([slot='end']) {
    grid-column: 5 / span 1;
    justify-self: end;
  }

  .submenu-glyph,
  ::slotted([slot='submenu-glyph']) {
    grid-column: 6 / span 1;
    justify-self: end;
  }

  @layer popover {
    :host {
      anchor-name: --menu-trigger;
      position: relative;
    }

    @position-try --inline-inside {
      inset-inline-start: unset;
      inset-inline-end: anchor(inside);
    }

    ::slotted([popover]) {
      margin: 0;
      max-block-size: var(--menu-max-height, auto);
      position: fixed;
      position-anchor: --menu-trigger;
      inset: unset;
      inset-block-start: anchor(inside);
      inset-inline-start: anchor(outside);
      position-try-fallbacks: --inline-inside, flip-block, flip-block --inline-inside;
      z-index: 1;
    }

    ::slotted([popover]:not(:popover-open)) {
      display: none;
    }

    /* Fallback for no anchor-positioning */
    @supports not (anchor-name: --menu-trigger) {
      ::slotted([popover]) {
        align-self: start;
      }
    }
  }

  @media (forced-colors: active) {
    :host(${e}),
    :host(${e}) ::slotted([slot='start']),
    :host(${e}) ::slotted([slot='end']) {
      color: GrayText;
    }
  }
`;var R=n.partial('<svg class="indicator" fill="currentColor" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M14.05 3.49c.28.3.27.77-.04 1.06l-7.93 7.47A.85.85 0 014.9 12L2.22 9.28a.75.75 0 111.06-1.06l2.24 2.27 7.47-7.04a.75.75 0 011.06.04z" fill="currentColor"></path></svg>'),j=n.partial('<svg class="submenu-glyph" fill="currentColor" aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="M5.74 3.2a.75.75 0 00-.04 1.06L9.23 8 5.7 11.74a.75.75 0 101.1 1.02l4-4.25a.75.75 0 000-1.02l-4-4.25a.75.75 0 00-1.06-.04z" fill="currentColor"></path></svg>');function L(r={}){return n`
    <template
      @keydown="${(o,t)=>o.handleMenuItemKeyDown(t.event)}"
      @click="${(o,t)=>o.handleMenuItemClick(t.event)}"
      @mouseover="${(o,t)=>o.handleMouseOver(t.event)}"
      @mouseout="${(o,t)=>o.handleMouseOut(t.event)}"
      @toggle="${(o,t)=>o.handleToggle(t.event)}"
    >
      <slot name="indicator"> ${l(r.indicator)} </slot>
      ${h(r)}
      <div part="content" class="content">
        <slot></slot>
      </div>
      ${g(r)}
      <slot name="submenu-glyph"> ${l(r.submenuGlyph)} </slot>
      <slot name="submenu" ${m({property:"slottedSubmenu"})}></slot>
    </template>
  `}var I=L({indicator:R,submenuGlyph:j});var Z={name:D,registry:$.registry,styles:G,template:I};export{G as a,I as b,Z as c};
