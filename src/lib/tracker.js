// 주비 사이트 통계 수집 스크립트 (쿠키 없음). 주비 데몬 site-stats.js 의 trackerScript() 로 만든 것.
// 페이지뷰·머문 시간·data-track 클릭·window.jubiTrack(이벤트) 만 보낸다. 파일·입력 내용은 보내지 않는다.
export const TRACKER_SCRIPT =
  "(function(){if(window.jubiTrack||navigator.webdriver)return;var E=\"https://macmini.tail2c8d51.ts.net:10000/a/e\",v=0,s=Date.now(),p=location.pathname,f=1;function x(o){o.p=o.p||location.pathname;o.w=screen.width;var b=JSON.stringify(o);try{navigator.sendBeacon?navigator.sendBeacon(E,b):fetch(E,{method:'POST',body:b,keepalive:true,mode:'no-cors'})}catch(e){}}function L(){if(document.visibilityState==='visible')v+=Date.now()-s;s=Date.now();var d=Math.round(v/1000);v=0;if(d>0)x({t:'leave',d:d,p:p})}function V(){var q=new URLSearchParams(location.search),o={t:'pv',u:{s:q.get('utm_source'),m:q.get('utm_medium'),c:q.get('utm_campaign')}};if(f)o.r=document.referrer;f=0;p=location.pathname;s=Date.now();x(o)}function C(){if(location.pathname!==p){L();V()}}['pushState','replaceState'].forEach(function(k){var o=history[k];history[k]=function(){var r=o.apply(this,arguments);setTimeout(C,0);return r}});addEventListener('popstate',C);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'){v+=Date.now()-s;s=Date.now();var d=Math.round(v/1000);v=0;if(d>0)x({t:'leave',d:d,p:p})}else s=Date.now()});document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-track],a[href]');if(!a)return;var n=a.getAttribute('data-track');if(!n){var h=a.getAttribute('href')||'';if(/^(mailto:|tel:|sms:)|open\\.kakao\\.com|pf\\.kakao\\.com/.test(h))n='contact'}if(n)x({t:'ev',e:n})},true);window.jubiTrack=function(n){x({t:'ev',e:String(n)})};V()})();";

/** 목표 행동 기록 (예: track('sample-run')) */
export function track(name) {
  if (typeof window !== 'undefined') {
    window.jubiTrack?.(name);
  }
}
