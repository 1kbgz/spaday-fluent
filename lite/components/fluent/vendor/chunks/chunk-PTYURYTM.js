import{b as $}from"./chunk-JQIO6YQ4.js";import{c as u,f as g}from"./chunk-LA76342X.js";import{Ug as m,a as e,dh as p,e as s,gh as f,l as c,x as d}from"./chunk-HIHP6YFR.js";import{a as n}from"./chunk-LSDCWGYI.js";import{b as a}from"./chunk-OT677VH5.js";import{b as i}from"./chunk-ANC4XRZL.js";import{e as l}from"./chunk-2GARCYP3.js";import{c as r}from"./chunk-YYJWUIYG.js";var h=r`
  ${a("flex")}

  :host {
    -webkit-tap-highlight-color: transparent;
    cursor: pointer;
    gap: ${f};
  }

  :host([orientation='vertical']) {
    flex-direction: column;
    justify-content: flex-start;
  }

  :host([orientation='horizontal']) {
    flex-direction: row;
  }

  ::slotted(*) {
    color: ${c};
  }

  ::slotted(:hover) {
    color: ${s};
  }

  ::slotted(:active) {
    color: ${e};
  }

  ::slotted(${g}) {
    color: ${d};
  }

  ::slotted(${u}) {
    color: ${e};
  }

  :host([slot='input']) {
    margin: ${p} ${m};
  }
`;function v(){return l`
    <template
      @disabled="${(t,o)=>t.disabledRadioHandler(o.event)}"
      @change="${(t,o)=>t.changeHandler(o.event)}"
      @click="${(t,o)=>t.clickHandler(o.event)}"
      @focusin="${(t,o)=>t.focusinHandler(o.event)}"
      @keydown="${(t,o)=>t.keydownHandler(o.event)}"
    >
      <slot ${i("slottedRadios")}></slot>
    </template>
  `}var y=v();var V={name:$,registry:n.registry,styles:h,template:y};export{h as a,y as b,V as c};
