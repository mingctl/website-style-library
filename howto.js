/* Shared "How it is built" drawer. Each demo page defines window.HOWTO = {...} then loads this file.
   HOWTO = {
     title, en, oneLine,
     structure:[{name,desc}],                      // page sections top to bottom
     colors:[{name,hex,use}],
     fonts:[{role,family,use}],
     scale:["Hero 12vw / 0.9 / -0.04em", ...],     // type & spacing rules
     techniques:[{title,why,code}],                // the key tricks, with real code
     steps:["...","..."],                          // build order
     prompt:"..."                                  // full copyable prompt
   } */
(function(){
  var H=window.HOWTO; if(!H) return;
  if(/[?&]thumb/.test(location.search)) return; // embedded as a thumbnail on the index page
  (function(){var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Fredoka:wght@600&display=swap';document.head.appendChild(l)})();
  var host=document.createElement("div"); host.id="howto-host";
  var root=host.attachShadow({mode:"open"});
  function esc(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  var css=`
  :host{all:initial}
  *{box-sizing:border-box}
  .fab{position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:2147483000;font:600 14px/1 system-ui,"PingFang SC","Noto Sans SC",sans-serif;background:#111;color:#fff;border:2px solid #fff;border-radius:99px;padding:12px 18px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.35)}
  .back{position:fixed;left:max(8px,env(safe-area-inset-left,0px));top:max(8px,env(safe-area-inset-top,0px));z-index:2147483000;display:flex;align-items:center;height:34px;max-width:34px;overflow:hidden;white-space:nowrap;font:700 13px/1 system-ui,"PingFang SC","Noto Sans SC",sans-serif;background:#ffe14d;color:#111;border:2px solid #111;border-radius:99px;padding:0 9px;text-decoration:none;box-shadow:2px 2px 0 #111;cursor:pointer;opacity:.9;transition:max-width .25s ease,opacity .2s}
  .back:hover,.back:focus-visible{max-width:140px;opacity:1}
  .back b{font-size:16px;line-height:1;margin-right:7px}
  .wm{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:max(8px,env(safe-area-inset-bottom,0px));z-index:2147482999;display:flex;text-decoration:none;font:600 28px/1 Fredoka,"Baloo 2","Arial Rounded MT Bold",system-ui,sans-serif;filter:drop-shadow(0 2px 0 rgba(40,25,30,.28)) drop-shadow(0 4px 5px rgba(0,0,0,.35));transition:transform .25s}
  .wm:hover{transform:translateY(-2px) rotate(-2deg)}
  .wm b{font-weight:600;color:transparent;-webkit-background-clip:text;background-clip:text;-webkit-text-stroke:1.3px var(--o);background-image:radial-gradient(circle at 30% 22%,rgba(255,255,255,.9) 0,rgba(255,255,255,0) 34%),radial-gradient(circle at 72% 72%,rgba(255,255,255,.75) 0 1.1px,transparent 1.5px),radial-gradient(circle at 28% 66%,rgba(255,255,255,.6) 0 1px,transparent 1.4px),linear-gradient(150deg,var(--l),var(--c));padding:0 .5px}
  .wm b:nth-child(1),.wm b:nth-child(5){--c:#5d7fb0;--l:#8fb0da;--o:#3a5a88}
  .wm b:nth-child(2),.wm b:nth-child(6){--c:#d98f8f;--l:#f1b9b4;--o:#a85d62}
  .wm b:nth-child(3),.wm b:nth-child(7){--c:#ead7b4;--l:#fbf0da;--o:#b99d6c}
  .wm b:nth-child(4){--c:#86a275;--l:#b3cb9f;--o:#5a7a4c}
  .fab:focus-visible,.back:focus-visible,button:focus-visible{outline:2px solid #ff7a52;outline-offset:2px}
  .scrim{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:2147483001;opacity:0;pointer-events:none;transition:opacity .25s}
  .panel{position:fixed;top:0;right:0;bottom:0;width:min(560px,100vw);background:#15161a;color:#ecebe8;z-index:2147483002;transform:translateX(100%);transition:transform .3s;overflow:auto;font:14px/1.7 system-ui,"PingFang SC","Noto Sans SC",sans-serif;padding:max(20px,env(safe-area-inset-top,0px)) max(20px,env(safe-area-inset-right,0px)) 48px 22px}
  :host(.open) .panel{transform:none} :host(.open) .scrim{opacity:1;pointer-events:auto}
  h2{margin:0 0 4px;font-size:22px;font-weight:800} .en{font:12px ui-monospace,Menlo,monospace;color:#9a9ea7}
  .one{margin:10px 0 0;color:#c9c8c3}
  h3{margin:30px 0 10px;font:600 11px ui-monospace,Menlo,monospace;letter-spacing:.1em;text-transform:uppercase;color:#ff7a52}
  .x{position:absolute;top:14px;right:16px;background:none;border:0;color:#ecebe8;font-size:26px;cursor:pointer;line-height:1}
  .row{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;padding:8px 0;border-bottom:1px solid #2c2e34}
  .row b{font-weight:700} .row span{color:#b4b3ae}
  .sw{display:flex;align-items:center;gap:10px;padding:6px 0}
  .sw i{width:34px;height:34px;border-radius:6px;border:1px solid #444;flex:none;cursor:pointer}
  .sw div{min-width:0} .sw code{font:12px ui-monospace,Menlo,monospace;color:#9a9ea7}
  ul,ol{margin:0;padding-left:20px} li{margin:4px 0}
  .tech{margin-bottom:18px} .tech h4{margin:0 0 2px;font-size:15px} .tech p{margin:0 0 8px;color:#b4b3ae}
  pre{margin:0;background:#0c0d10;border:1px solid #2c2e34;border-radius:8px;padding:12px 14px;overflow:auto;font:12px/1.6 ui-monospace,Menlo,monospace;color:#d8e0d4;white-space:pre}
  .cp{margin-top:8px;background:#2a2c33;color:#ecebe8;border:1px solid #3a3d45;border-radius:6px;padding:5px 12px;font:13px system-ui;cursor:pointer}
  .prompt{white-space:pre-wrap;font:13px/1.7 system-ui,"PingFang SC","Noto Sans SC",sans-serif;color:#e3e2dd}
  `;
  var h='<style>'+css+'</style>';
  h+='<a class="wm" href="https://github.com/mingctl" target="_blank" rel="noopener" aria-label="mingctl"><b>m</b><b>i</b><b>n</b><b>g</b><b>c</b><b>t</b><b>l</b></a>';
  h+='<a class="back" href="index.html"><b>&#x2190;</b> Back to library</a><button class="fab" type="button" aria-expanded="false">How it&#x2019;s built &#x27e1;</button><div class="scrim"></div>';
  h+='<aside class="panel" aria-label="How it&#x2019;s built"><button class="x" type="button" aria-label="Close">&#xd7;</button>';
  h+='<h2>'+esc(H.title)+'</h2><div class="en">'+esc(H.en)+'</div><p class="one">'+esc(H.oneLine)+'</p>';
  if(H.structure&&H.structure.length){h+='<h3>Page structure (top to bottom)</h3>'+H.structure.map(function(s){return'<div class="row"><b>'+esc(s.name)+'</b><span>'+esc(s.desc)+'</span></div>'}).join("")}
  if(H.colors&&H.colors.length){h+='<h3>Colors</h3>'+H.colors.map(function(c){return'<div class="sw"><i style="background:'+esc(c.hex)+'" data-copy="'+esc(c.hex)+'" title="Click to copy"></i><div><b>'+esc(c.name)+'</b> <code>'+esc(c.hex)+'</code><br><span style="color:#b4b3ae">'+esc(c.use)+'</span></div></div>'}).join("")}
  if(H.fonts&&H.fonts.length){h+='<h3>Fonts</h3>'+H.fonts.map(function(f){return'<div class="row"><b>'+esc(f.role)+'</b><span>'+esc(f.family)+' &#x2014; '+esc(f.use)+'</span></div>'}).join("")}
  if(H.scale&&H.scale.length){h+='<h3>Type &amp; spacing rules</h3><ul>'+H.scale.map(function(s){return'<li>'+esc(s)+'</li>'}).join("")+'</ul>'}
  if(H.techniques&&H.techniques.length){h+='<h3>Key techniques (copy these to get the effect)</h3>'+H.techniques.map(function(t,i){return'<div class="tech"><h4>'+(i+1)+'. '+esc(t.title)+'</h4><p>'+esc(t.why)+'</p><pre>'+esc(t.code)+'</pre></div>'}).join("")}
  if(H.steps&&H.steps.length){h+='<h3>Build steps</h3><ol>'+H.steps.map(function(s){return'<li>'+esc(s)+'</li>'}).join("")+'</ol>'}
  if(H.prompt){h+='<h3>Full prompt</h3><div class="prompt" id="pt">'+esc(H.prompt)+'</div><button class="cp" type="button" id="cp">Copy prompt</button>'}
  h+='</aside>';
  root.innerHTML=h;
  function toggle(on){host.classList.toggle("open",on);root.querySelector(".fab").setAttribute("aria-expanded",on)}
  root.querySelector(".fab").onclick=function(){toggle(true)};
  root.querySelector(".x").onclick=function(){toggle(false)};
  root.querySelector(".scrim").onclick=function(){toggle(false)};
  document.addEventListener("keydown",function(e){if(e.key==="Escape")toggle(false)});
  function copy(t,cb){function fb(){var a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");cb(true)}catch(_){cb(false)}a.remove()}try{navigator.clipboard.writeText(t).then(function(){cb(true)},fb)}catch(_){fb()}}
  var b=root.getElementById?null:null;
  var cp=root.querySelector("#cp"); if(cp){cp.onclick=function(){copy(H.prompt,function(ok){cp.textContent=ok?"Copied":"Select and copy manually";setTimeout(function(){cp.textContent="Copy prompt"},1500)})}}
  root.querySelectorAll(".sw i").forEach(function(i){i.onclick=function(){copy(i.getAttribute("data-copy"),function(){})}});
  function mount(){document.body.appendChild(host)}
  if(document.body)mount();else document.addEventListener("DOMContentLoaded",mount);
})();
