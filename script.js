const $=id=>document.getElementById(id);
let edited=false;
const clean=id=>$(id).value.trim().replace(/[.!\s]+$/,'');
const lower=s=>s.replace(/^You\b/,'you');
function compose(){
  if(edited)return;
  const who=clean('who')||'[name]',did=lower(clean('did')||'[what they did]'),change=clean('change')||'[what it changed]';
  $('note').value=`Dear ${who},\n\nI have been meaning to tell you something. I still remember when ${did}.\n\nBecause of that, ${change}. I don't think I ever said how much it mattered, so I'm saying it now.\n\nThank you.`;
}
['who','did','change'].forEach(i=>$(i).oninput=compose);
$('note').oninput=()=>{edited=$('note').value.trim()!==''};
$('copy').onclick=async()=>{
  if(/\[(name|what they did|what it changed)\]/.test($('note').value)){$('said').textContent='Fill in the parts in [brackets] first.';return}
  try{await navigator.clipboard.writeText($('note').value);$('said').textContent='Copied. Paste it into a message and send it.'}
  catch(e){$('note').select();$('said').textContent='Copying is blocked here. The note is selected, so copy it by hand.'}
};
compose();
