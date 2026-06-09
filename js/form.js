const form = document.querySelector("#webform");
const formSummary = document.querySelector("#form-summary h2 span");

function handleSubmit(event) {
  event.preventDefault();
  const data = new FormData(form);

  const su = Number(data.get("su"));
  const anden = Number(data.get("andenindkomst"));
  const leje = Number(data.get("husleje"));
  const transp = Number(data.get("transport"));
  const forsikring = Number(data.get("forsik"));
  const internet = Number(data.get("inter"));
  const telefon = Number(data.get("tlf"));
  const streaming = Number(data.get("stream"));
  const misc = Number(data.get("andet"));

  const indkomst = su + anden;
  const udgifter = leje + transp + forsikring + internet + telefon + streaming + misc;
  const total = indkomst - udgifter;

  formSummary.textContent = total;
}

form.addEventListener("submit", handleSubmit);
