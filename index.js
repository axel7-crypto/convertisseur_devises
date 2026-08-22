const devdep = document.getElementById("devdep");
const devarr = document.getElementById("devarr");
const montant = document.getElementById("montant");
const result = document.getElementById("result");
const monbouton = document.getElementById("monbouton");

monbouton.addEventListener("click", (event) => {
  event.preventDefault();
  const depval = devdep.value;
  const arrval = devarr.value;
  const montval = montant.value;

  convertir(depval, arrval, montval);
});

async function convertir(depval, arrval, montval) {
  try {
    if (montval <= 0) {
      throw new Error("Le montant doit être supérieure à zéro");
    }
    const response = await fetch(
      `https://api.exchangerate-api.com/v4/latest/${depval}`,
    );

    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }

    const data = await response.json();

    console.log(data);

    const resultat = montval * data.rates[arrval];

    result.textContent = `Le Taux d'échange est : ${montval} ${depval} = ${resultat.toFixed(2)} ${arrval}`;
  } catch (error) {
    result.textContent = error.message;
  }
}
