(function(){
var C=window.WANAS_CONFIG||{},ready=!!C.APK_URL;
var $=function(s){return document.querySelector(s)},$$=function(s){return [].slice.call(document.querySelectorAll(s))};
var ua=navigator.userAgent||"",isIOS=/iPhone|iPad|iPod/.test(ua),isAndroid=/Android/.test(ua);
// meta line
var parts=[];if(C.VERSION)parts.push("نسخة "+C.VERSION);if(C.MIN_ANDROID)parts.push("أندرويد "+C.MIN_ANDROID+"+");parts.push("مجاني بالكامل");
$("#meta").textContent=parts.join(" • ");
// placeholders
$$("[data-v]").forEach(function(e){var v=C[e.getAttribute("data-v")];if(v)e.textContent=v});
if(!C.SIZE){var s=$('[data-req="size"]');if(s)s.remove()}
if(!C.SUPPORT){var d=$("[data-support]");if(d)d.remove()}
// download buttons
$$("[data-dl]").forEach(function(b){
  if(!ready){b.textContent="النسخة الجديدة بتتجهز… استنى شوية";b.classList.add("disabled");b.removeAttribute("href");b.addEventListener("click",function(e){e.preventDefault()});return}
  b.setAttribute("href",C.APK_URL);b.setAttribute("download","");
  b.addEventListener("click",function(){
    var h=$("#hint");
    if(isIOS){h.textContent="ونس لأندرويد دلوقتي. افتح الصفحة من موبايل أندرويد.";return}
    h.innerHTML='بيتنزّل… لو مفتحش لوحده، <a href="'+C.APK_URL+'" style="text-decoration:underline">اضغط هنا</a>';
  });
});
if(isIOS&&ready)$("#hint").textContent="ونس لأندرويد دلوقتي. افتح الصفحة من موبايل أندرويد.";
else if(!isAndroid&&!isIOS&&ready)$("#hint").textContent="افتح الصفحة من موبايلك الأندرويد، أو انسخ الرابط وابعته لنفسك.";
// copy link
$("#copy").addEventListener("click",function(){
  var b=this,u=C.SITE_URL||location.href;
  var ok=function(){b.textContent="اتنسخ ✓";setTimeout(function(){b.textContent="انسخ الرابط"},2000)};
  if(navigator.clipboard)navigator.clipboard.writeText(u).then(ok,function(){prompt("",u)});else prompt("",u);
});
// hide sticky bar when install/hero visible
if("IntersectionObserver"in window){
  var st=$("#sticky"),vis={};
  var io=new IntersectionObserver(function(es){es.forEach(function(e){vis[e.target.id]=e.isIntersecting});st.classList.toggle("hide",!!(vis.download||vis.install))},{threshold:.1});
  io.observe($("#download"));io.observe($("#install"));
}
})();
