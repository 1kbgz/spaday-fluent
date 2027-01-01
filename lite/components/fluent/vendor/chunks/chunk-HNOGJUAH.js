import{c as g}from"./chunk-2RC5E5X5.js";import{j as v}from"./chunk-PKKMRKCN.js";import{$f as f,A as s,C as d,D as h,E as p,Mg as x,eg as $,mg as m,nc as u,y as l,z as c}from"./chunk-HNNKV5I5.js";import{a as n}from"./chunk-JYGIET37.js";import{b as a}from"./chunk-QNSMFO5X.js";import{b as t}from"./chunk-6PLANGD5.js";import{e as i}from"./chunk-2GARCYP3.js";import{c as r}from"./chunk-YYJWUIYG.js";var y=r`
  ${a("inline")}

  :host {
    position: relative;
    box-sizing: border-box;
    background-color: transparent;
    color: ${l};
    cursor: pointer;
    font-family: ${f};
    font-size: ${$};
    font-weight: ${m};
    overflow: inherit;
    text-align: start;
    text-decoration: none;
    text-decoration-thickness: ${x};
    text-overflow: inherit;
    user-select: text;
  }

  :host(:hover) {
    outline: none;
    text-decoration-line: underline;
  }

  @media (hover: hover) {
    :host(:hover) {
      color: ${c};
    }

    :host(:active) {
      color: ${s};
    }

    :host([appearance='subtle']:hover) {
      color: ${h};
    }

    :host([appearance='subtle']:active) {
      color: ${p};
    }
  }

  :host([appearance='subtle']) {
    color: ${d};
  }

  @supports (selector(:host-context(*))) {
    :host-context(:is(h1, h2, h3, h4, h5, h6, p, fluent-text)) {
      font: inherit;
      text-decoration: underline;
    }
  }

  :host([inline]) {
    font: inherit;
    text-decoration: underline;
  }

  :host(:is(:not(:defined):focus-within, ${v})) {
    outline-style: none;
    text-decoration-line: underline;
    text-decoration-style: double;
    text-decoration-color: ${u};
  }

  :host(:not([href])) {
    color: inherit;
    text-decoration: none;
  }

  a {
    color: inherit;
    text-decoration: inherit;
    outline-style: none;
  }

  @media (forced-colors: active) {
    :host {
      color: LinkText;
    }
  }
`;function k(){return i`<template
    @focusin="${(o,e)=>o.focusHandler(e.event)}"
    @focusout="${(o,e)=>o.focusHandler(e.event)}"
    @pointerdown="${(o,e)=>o.focusHandler(e.event)}"
    ><a
      part="control"
      tabindex="0"
      aria-atomic="${o=>o.controlAriaAtomic}"
      aria-braillelabel="${o=>o.controlAriaBraillelabel}"
      aria-brailleroledescription="${o=>o.controlAriaBrailleroledescription}"
      aria-busy="${o=>o.controlAriaBusy}"
      aria-current="${o=>o.controlAriaCurrent}"
      aria-description="${o=>o.controlAriaDescription}"
      aria-keyshortcuts="${o=>o.controlAriaKeyshortcuts}"
      aria-label="${o=>o.controlAriaLabel}"
      aria-live="${o=>o.controlAriaLive}"
      aria-relevant="${o=>o.controlAriaRelevant}"
      aria-roledescription="${o=>o.controlAriaRoledescription}"
      download="${o=>o.download}"
      href="${o=>o.href}"
      hreflang="${o=>o.hreflang}"
      ping="${o=>o.ping}"
      referrerpolicy="${o=>o.referrerpolicy}"
      rel="${o=>o.rel}"
      target="${o=>o.target}"
      type="${o=>o.type}"
      ${t("control")}
      ><slot></slot></a
  ></template>`}var b=k();var D={name:g,registry:n.registry,shadowOptions:{delegatesFocus:!0},styles:y,template:b};export{y as a,b,D as c};
