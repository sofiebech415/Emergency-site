const nødguide = document.querySelector("#nødguide");
const tips = document.querySelector("#tips");
const budget = document.querySelector("#budget");
// funktionalitet til knapperne på forsiden
const btn_nødguide = document.querySelector("#btn_nødguide");
const btn_tips = document.querySelector("#btn_tips");
const btn_budget = document.querySelector("#btn_budget");
let active_part;

nødguide.addEventListener("click", infonødguide);
tips.addEventListener("click", infotips);
budget.addEventListener("click", infobudget);
// knapper der klikker
btn_nødguide.addEventListener("click", infonødguide);
btn_tips.addEventListener("click", infotips);
btn_budget.addEventListener("click", infobudget);

function infonødguide() {
  // console.log("infonødguide");
  document.querySelector(".info-text").classList.add("hide-details");
  document.querySelector(".info-text > h2").textContent = "NØDGUIDE";

  document.querySelector(".info-subheadline").textContent = "Er du på røven?";
  document.querySelector("#efficiency").innerHTML = "<h3> FUCK!</h3> <p>Det kan være svært at få pengene til at række hele måneden. Her er en guide hvis du står i lort til halsen.</p>";
  active_part = "nødguide";
  nødguide.style.filter = "brightness(1.4) drop-shadow(1px 1px 3px black)";
  de_light();
}

function infotips() {
  // console.log("infotips");
  document.querySelector(".info-text").classList.add("hide-details");
  document.querySelector(".info-text > h2").textContent = "TIPS & TRICKS";

  document.querySelector(".info-subheadline").textContent = "Lær at spare penge inden du rammer nødguiden";
  document.querySelector("#efficiency").innerHTML = "Få en række tips og tricks, så du ikke ender ud hvor du ikke kan bunde.";
  active_part = "tips";
  tips.style.filter = "brightness(1.4) drop-shadow(1px 1px 3px black)";
  de_light();
}

function infobudget() {
  // console.log("infobudget");
  document.querySelector(".info-text").classList.add("hide-details");
  document.querySelector(".info-text > h2").textContent = "FÅ OVERBLIK OVER DINE PENGE";

  document.querySelector(".info-subheadline").textContent = "Få overblik nemt og hurtigt";
  document.querySelector("#efficiency").innerHTML = "Det kan være altafgørende at ligge et budget når pengene er små. <br /> Se med her for hvordan du gør det nemt, hurtigt og overskueligt.";
  active_part = "budget";
  budget.style.filter = "brightness(1.4) drop-shadow(1px 1px 3px black)";
  de_light();
}

// denne funktion addere et css filter til nødguide-delen af SVG

btn_nødguide?.addEventListener("mouseover", hightlightNødguide);
function hightlightNødguide() {
  nødguide.style.filter = "brightness(1.4)";
}

// denne funktion fjerner css filteret, når musen flyttes væk fra knappen igen

btn_nødguide?.addEventListener("mouseout", de_light);
btn_budget?.addEventListener("mouseout", de_light);
btn_tips?.addEventListener("mouseout", de_light);
function de_light() {
  if (active_part !== "nødguide") {
    nødguide.style.filter = "";
  }
  if (active_part !== "tips") {
    tips.style.filter = "";
  }
  if (active_part !== "budget") {
    budget.style.filter = "";
  }
}

// det samme gøres for de to sidste knapper nedenfor

btn_tips?.addEventListener("mouseover", hightlightTips);
function hightlightTips() {
  tips.style.filter = "brightness(1.4)";
}

btn_budget?.addEventListener("mouseover", hightlightBudget);
function hightlightBudget() {
  budget.style.filter = "brightness(1.4)";
}
