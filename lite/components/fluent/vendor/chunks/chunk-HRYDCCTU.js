import{a as d}from"./chunk-7ITY5HM5.js";import{a as S}from"./chunk-T4EHHDFF.js";var y="adoptedStyleSheets"in document,h="CSSScopeRule"in window,l=new WeakMap,p=new Map,c=new WeakMap,r=new WeakMap,s=new CSSStyleSheet;function C(e,t=document){if(!(!t||!g(t))){if(!y||t instanceof HTMLElement&&!t.shadowRoot&&!h){let n=t===document?document.documentElement:t;A(e,n);return}[document,document.documentElement,document.body].includes(t)?b(e):P(e,t)}}var T=/^[a-zA-Z_-][a-zA-Z0-9_-]*$/;function m(e){return T.test(e)?e:""}var E=/(;|{|}|\/\*|\*\/|@import|url\s*\(|expression\s*\(|javascript:)/i;function w(e){return E.test(e)?"":e}function i(e){let t=l.get(e);return t===void 0&&(t=Object.keys(e).reduce((n,o)=>{let u=m(o),a=w(e[o].toString());return u&&a?`${n}--${u}:${a};`:n},""),l.set(e,t)),t}function g(e){return[document,document.documentElement].includes(e)||e instanceof HTMLElement&&!!e.closest("body")}function b(e){if(e===null){document.adoptedStyleSheets.includes(s)&&s.replaceSync("");return}s.replaceSync(`
    html {
      ${i(e)}
    }
  `),document.adoptedStyleSheets.includes(s)||document.adoptedStyleSheets.push(s)}function P(e,t){if(e===null){t.shadowRoot&&c.has(t)?c.get(t).replaceSync(""):(delete t.dataset.fluentTheme,f(t));return}t.shadowRoot?_(t).replaceSync(`
      :host {
        ${i(e)}
      }
    `):(t.dataset.fluentTheme=k(i(e)),f(t))}function _(e){if(!c.has(e)){let t=new CSSStyleSheet;c.set(e,t),e.shadowRoot?.adoptedStyleSheets.push(t)}return c.get(e)}function k(e){let t=p.get(e);if(t===void 0){t=d("fluent-theme-");let n=new CSSStyleSheet;p.set(e,t),n.replaceSync(`
      @scope ([data-fluent-theme="${t}"]) {
        :scope {
          ${e}
        }
      }
    `),document.adoptedStyleSheets.push(n)}return t}function A(e,t){let n;if(e===null){if(!r.has(t))return;n=r.get(t)}else r.set(t,e),n=e;for(let[o,u]of Object.entries(n))e===null?t.style.removeProperty(`--${o}`):t.style.setProperty(`--${o}`,u.toString())}var{userAgent:M}=navigator,O=/\bAppleWebKit\/[\d+\.]+\b/.test(M);function f(e){if(!O)return;let t="visibility",n="hidden",o=e.style.getPropertyValue(t);e.style.setProperty(t,n),S.process(),e.style.setProperty(t,o)}export{C as a};
