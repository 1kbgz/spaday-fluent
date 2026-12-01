import{d as x}from"./chunk-EDINFOFY.js";import{$f as m,Ah as w,Fg as u,Mg as y,Zg as $,a as g,eg as h,fa as p,gb as a,hc as i,mg as f,oh as t,sg as b,th as e,wh as r}from"./chunk-66FKQRX2.js";import{a as s}from"./chunk-LOFKO3JB.js";import{b as c}from"./chunk-VBVCDVGG.js";import{b as l}from"./chunk-6PLANGD5.js";import{e as d}from"./chunk-2GARCYP3.js";import{c as n}from"./chunk-YYJWUIYG.js";var k=n`
  ${c("block")}

  :host {
    --dialog-backdrop: ${a};
  }

  :host([type='non-modal']) dialog[open]::backdrop {
    display: none;
  }

  :host([type='non-modal']) dialog {
    position: fixed;
    top: 0;
    bottom: 0;
  }

  :host([type='inline']) {
    height: 100%;
    width: fit-content;
  }

  :host([type='inline']) dialog[open] {
    box-shadow: none;
    position: relative;
  }

  :host([size='small']) dialog {
    width: 320px;
    max-width: 320px;
  }

  :host([size='large']) dialog {
    width: 940px;
    max-width: 940px;
  }

  :host([size='full']) dialog {
    width: 100%;
    max-width: 100%;
  }

  :host([position='end']) dialog {
    margin-inline-start: auto;
    margin-inline-end: 0;
  }

  dialog {
    background: ${p};
    border-radius: 0;
    border: ${y} solid ${i};
    border-inline-end-color: ${i};
    border-inline-start-color: var(--drawer-separator, ${i});
    box-shadow: ${u};
    box-sizing: border-box;
    color: ${g};
    font-family: ${m};
    font-size: ${h};
    font-weight: ${f};
    height: 100%;
    line-height: ${b};
    margin-inline-end: auto;
    margin-inline-start: 0;
    max-height: 100vh;
    max-width: calc(100vw - ${$});
    outline: none;
    padding: 0;
    bottom: 0;
    top: 0;
    width: var(--drawer-width, 592px);
    z-index: var(--drawer-elevation, 1000);
  }

  dialog::backdrop {
    background: var(--dialog-backdrop);
  }

  @layer animations {
    /* Disable animations for reduced motion */
    @media (prefers-reduced-motion: no-preference) {
      dialog {
        transition: display allow-discrete, opacity, overlay allow-discrete, transform;
        transition-duration: ${t};
        transition-timing-function: ${r};
      }

      /* Exit styles for dialog */
      :host dialog:not([open]) {
        transform: translateX(-100%);
        transition-timing-function: ${e};
      }
      :host([position='end']) dialog:not([open]) {
        transform: translateX(100%);
        transition-timing-function: ${e};
      }

      dialog[open] {
        transform: translateX(0);
      }

      dialog::backdrop {
        transition: display allow-discrete, opacity, overlay allow-discrete, scale;
        transition-duration: ${t};
        transition-timing-function: ${r};
        background: var(--dialog-backdrop, ${a});
        opacity: 0;
      }

      dialog[open]::backdrop {
        opacity: 1;
      }

      dialog::backdrop {
        transition-timing-function: ${w};
      }
    }

    @starting-style {
      dialog[open] {
        transform: translateX(-100%);
      }
      :host([position='end']) dialog[open] {
        transform: translateX(100%);
      }
      dialog[open]::backdrop {
        opacity: 0;
      }
    }
  }
`;function X(){return d`
    <dialog
      class="dialog"
      part="dialog"
      aria-describedby="${o=>o.dialogDescribedby}"
      aria-labelledby="${o=>o.dialogLabelledby}"
      aria-label="${o=>o.dialogLabel}"
      aria-modal="${o=>o.dialogModal}"
      role="${o=>o.dialogRole}"
      @click="${(o,z)=>o.clickHandler(z.event)}"
      @cancel="${o=>o.cancelHandler()}"
      ${l("dialog")}
    >
      <slot></slot>
    </dialog>
  `}var v=X();var W={name:x,registry:s.registry,styles:k,template:v};export{k as a,v as b,W as c};
