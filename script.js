function calculate() {

  var age     = parseInt(document.getElementById('age').value);
  var edu     = parseInt(document.getElementById('edu').value);
  var lang1   = parseInt(document.getElementById('lang1').value);
  var lang2   = parseInt(document.getElementById('lang2').value);
  var canwork = parseInt(document.getElementById('canwork').value);
  var forwork = parseInt(document.getElementById('forwork').value);
  var pnp     = parseInt(document.getElementById('pnp').value);
  var joboffer= parseInt(document.getElementById('joboffer').value);
  var sibling = parseInt(document.getElementById('sibling').value);
  var canedu  = parseInt(document.getElementById('canedu').value);

  var langTotal  = (lang1 * 4) + lang2;
  var workTotal  = canwork + forwork;
  var extraTotal = pnp + joboffer + sibling + canedu;
  var total      = age + edu + langTotal + workTotal + extraTotal;

  if (total > 1200) total = 1200;

  document.getElementById('totalScore').textContent = total;
  document.getElementById('bAge').textContent   = age;
  document.getElementById('bEdu').textContent   = edu;
  document.getElementById('bLang').textContent  = langTotal;
  document.getElementById('bWork').textContent  = workTotal;
  document.getElementById('bExtra').textContent = extraTotal;

  var pct = Math.round((total / 1200) * 100);
  document.getElementById('progressFill').style.width = pct + '%';

  var title = '';
  var text  = '';
  var tips  = [];

  if (pnp === 600) {
    title = 'Provincial Nomination Detected!';
    text  = 'A provincial nomination adds 600 points to your score which almost guarantees an Invitation to Apply (ITA). Make sure your nomination is valid and contact your province to confirm next steps.';
    tips  = [
      'Accept your nomination within the deadline given by your province',
      'Update your Express Entry profile to reflect your nomination',
      'Ensure all documents are ready for the ITA application'
    ];
  } else if (total >= 470) {
    title = 'Strong Score — You Are Competitive!';
    text  = 'Recent Express Entry draws have been inviting candidates in the 470 to 520 range. Your score puts you in a strong position to receive an Invitation to Apply (ITA).';
    tips  = [
      'Keep your Express Entry profile active and updated',
      'Improve language scores to CLB 9 or higher for more points',
      'Watch for category-based draws that may invite lower scores',
      'Make sure all your documents are ready to submit quickly after ITA'
    ];
  } else if (total >= 400) {
    title = 'Moderate Score — Improvement Needed';
    text  = 'Your score is in a moderate range. You may need to boost certain factors before receiving an ITA through the general pool. Focus on the areas below.';
    tips  = [
      'Retake IELTS or CELPIP to improve your CLB score — this has the biggest impact',
      'Explore Provincial Nominee Programs (PNP) that match your profile',
      'Gain Canadian work experience if possible through a work permit',
      'Check if your education credentials have been properly assessed (ECA)'
    ];
  } else {
    title = 'Low Score — Action Required';
    text  = 'Your current score is below the typical cutoff for Express Entry draws. Do not be discouraged — there are clear steps you can take to improve your chances significantly.';
    tips  = [
      'Improving your language score is the single biggest boost you can get',
      'Research Provincial Nominee Programs (PNP) — many have lower score requirements',
      'Gain more work experience in Canada through open or employer-specific work permits',
      'Consider upgrading your education with a Canadian credential',
      'Check if you qualify for rural or Atlantic immigration programs with lower requirements'
    ];
  }

  document.getElementById('adviceTitle').textContent = title;
  document.getElementById('adviceText').textContent  = text;

  var ul = document.getElementById('adviceTips');
  ul.innerHTML = '';
  tips.forEach(function(tip) {
    var li = document.createElement('li');
    li.textContent = tip;
    ul.appendChild(li);
  });

  document.getElementById('result').style.display = 'block';
  document.getElementById('result').scrollIntoView({ behavior: 'smooth' });
}