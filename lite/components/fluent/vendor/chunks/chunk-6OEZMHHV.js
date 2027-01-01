import{g as c}from"./chunk-XHPR25NL.js";import{j as p}from"./chunk-PKKMRKCN.js";import{a as m}from"./chunk-OKWIENIU.js";import{d as n,e as l}from"./chunk-7CB256DU.js";import{a as s}from"./chunk-JYGIET37.js";import{b as i}from"./chunk-6PLANGD5.js";import{e as a}from"./chunk-2GARCYP3.js";import{c as o}from"./chunk-YYJWUIYG.js";var f=o`
  ${m(`:is(:not(:defined):focus-within, ${p})`)}

  a {
    display: inherit;
    align-items: inherit;
    justify-content: inherit;
    color: inherit;
    text-decoration: inherit;
    outline-style: none;
  }

  a::after {
    content: '';
    inset: 0;
    position: absolute;
  }

  @media (forced-colors: active) {
    :host {
      border-color: LinkText;
      color: LinkText;
    }
  }
`;function d(e={}){return a`
    <template
      @focusin="${(t,r)=>t.focusHandler(r.event)}"
      @focusout="${(t,r)=>t.focusHandler(r.event)}"
      @pointerdown="${(t,r)=>t.focusHandler(r.event)}"
    >
      <a
        part="control"
        tabindex="0"
        aria-atomic="${t=>t.controlAriaAtomic}"
        aria-braillelabel="${t=>t.controlAriaBraillelabel}"
        aria-brailleroledescription="${t=>t.controlAriaBrailleroledescription}"
        aria-busy="${t=>t.controlAriaBusy}"
        aria-current="${t=>t.controlAriaCurrent}"
        aria-description="${t=>t.controlAriaDescription}"
        aria-keyshortcuts="${t=>t.controlAriaKeyshortcuts}"
        aria-label="${t=>t.controlAriaLabel}"
        aria-live="${t=>t.controlAriaLive}"
        aria-relevant="${t=>t.controlAriaRelevant}"
        aria-roledescription="${t=>t.controlAriaRoledescription}"
        download="${t=>t.download}"
        href="${t=>t.href}"
        hreflang="${t=>t.hreflang}"
        ping="${t=>t.ping}"
        referrerpolicy="${t=>t.referrerpolicy}"
        rel="${t=>t.rel}"
        target="${t=>t.target}"
        type="${t=>t.type}"
        ${i("control")}
      >
        ${l(e)}
        <span class="content" part="content">
          <slot></slot>
        </span>
        ${n(e)}
      </a>
    </template>
  `}var $=d();var T={name:c,registry:s.registry,shadowOptions:{delegatesFocus:!0},styles:f,template:$};export{f as a,$ as b,T as c};
