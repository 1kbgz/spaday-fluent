import{d as a,e as p}from"./chunk-5KOF3C2M.js";import{b as o}from"./chunk-ANC4XRZL.js";import{e as n}from"./chunk-2GARCYP3.js";function r(l={}){return n`
    <template
      @click="${(t,e)=>t.clickHandler(e.event)}"
      @keypress="${(t,e)=>t.keypressHandler(e.event)}"
    >
      ${p(l)}
      <span class="content" part="content">
        <slot ${o("defaultSlottedContent")}></slot>
      </span>
      ${a(l)}
    </template>
  `}var c=r();export{r as a,c as b};
