// Preserve links shared before the site was reorganized.
(() => {
 const page=location.pathname.split('/').pop();
 if(page && page!=='index.html')return;
 const id=decodeURIComponent(location.hash.slice(1));
 if(!id||document.getElementById(id))return;
 const groups={
  'about.html':['about','track-record','brands','partners','partner-grid','whitefence-years','credentials','philosophy'],
  'ideas.html':['ideas','thesis','conversations','ccp-205','mercury-fund-panel','substack'],
  'community.html':['community','service','open-houston-conference'],
  'speaking.html':['speaking','ipn-momentum','open-sv-forum','ai-circle-marketing','startup-circle','60s-to-launch','open-houston-speaking','houston-ai-club-panel','manufacturing-panel','mercury-fund-speaking','adweek-sxsw','forbes-master-class']
 };
 for(const [target,ids] of Object.entries(groups))if(ids.includes(id)){location.replace(target+'#'+encodeURIComponent(id));return;}
})();
