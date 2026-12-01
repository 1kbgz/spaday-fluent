import{c as a}from"./chunk-GQIRGDF7.js";import{a as n}from"./chunk-LOFKO3JB.js";import{b as m}from"./chunk-VBVCDVGG.js";import{b as l}from"./chunk-6PLANGD5.js";import{e as r}from"./chunk-2GARCYP3.js";import{c as o}from"./chunk-YYJWUIYG.js";var i=r`
  <template
    @click="${(e,t)=>e.clickHandler(t.event)}"
    @keydown="${(e,t)=>e.keydownHandler(t.event)}"
    @change="${(e,t)=>e.changeHandler(t.event)}"
    @toggle="${e=>e.itemToggleHandler()}"
  >
    <slot ${l("defaultSlot")} @slotchange="${e=>e.handleDefaultSlotChange()}"></slot>
  </template>
`;var s=o`
  ${m("block")}

  :host {
    outline: none;
  }
`;var u={name:a,registry:n.registry,styles:s,template:i};export{i as a,s as b,u as c};
