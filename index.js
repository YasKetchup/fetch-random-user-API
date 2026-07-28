function mostrarResultados(resultados) {
  // console.log(resultados);
  const template = document.querySelector("#result-item-template");
  const usernameEl = template.content.querySelector(".result-item-username");
  const countryEl = template.content.querySelector(".result-item-country");
  const passwordEl = template.content.querySelector(".result-item-password");
  const imgEl = template.content.querySelector(".result-item-img");

  for (const r of resultados) {
    console.log(r);
    const username = r.login.username;
    const country = r.location.country;
    const password = r.login.password;
    const img = r.picture.large;
    imgEl.src = img;
    usernameEl.textContent = "Username:" + " " + username;
    countryEl.textContent = "Country:" + " " + country;
    passwordEl.textContent = "Password:" + " " + password;
    const clone = document.importNode(template.content, true);
    document.querySelector(".results").appendChild(clone);
  }
}
function main() {
  const formEl = document.querySelector(".search-form");
  formEl.addEventListener("submit", function (e) {
    e.preventDefault();
    fetch(`https://randomuser.me/api/?results=10`)
      .then((response) => response.json())
      .then((data) => mostrarResultados(data.results));
  });
}

main();
