import{e as a}from"./chunk-Z4IG23E2.js";import{a as i}from"./chunk-ZH4HBDFH.js";import{d as m,e as s}from"./chunk-5KOF3C2M.js";import{a as l}from"./chunk-LOFKO3JB.js";import{e as n}from"./chunk-2GARCYP3.js";import{c as r}from"./chunk-YYJWUIYG.js";var p=r`
  ${i}

  ::slotted(a) {
    position: absolute;
    inset: 0;
  }

  @media (forced-colors: active) {
    :host {
      border-color: LinkText;
      color: LinkText;
    }
  }
`;function f(o={}){return n`
    <template
      @click="${(t,e)=>t.clickHandler(e.event)}"
      @keydown="${(t,e)=>t.keydownHandler(e.event)}"
    >
      ${s(o)}
      <span class="content" part="content">
        <slot></slot>
      </span>
      ${m(o)}
    </template>
  `}var c=f();var h={name:a,registry:l.registry,styles:p,template:c};export{p as a,c as b,h as c};
