import{e as a}from"./chunk-UBQ576PI.js";import{a as i}from"./chunk-4DL7I3Y3.js";import{d as m,e as s}from"./chunk-7ZMENZFA.js";import{a as l}from"./chunk-SWNUNGEV.js";import{e as n}from"./chunk-2GARCYP3.js";import{c as r}from"./chunk-YYJWUIYG.js";var p=r`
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
