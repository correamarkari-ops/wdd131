const year = document.querySelector("#year");
const today = new Date();

const hamButton = document.querySelector('#menu');
const navigation = document.querySelector('.navigation');

hamButton.addEventListener('click', () => {
	navigation.classList.toggle('open');
	hamButton.classList.toggle('open');
});


year.innerHTML = `© <span class="highlight">${today.getFullYear()} 😊    Marcelo Correa   😊   Cordoba Argentina </span>`;

 // Obtiene la fecha y hora de la última modificación del documento
  const lastModifiedString = document.lastModified;

  // Obtiene el elemento <p> por su ID
  const paragraphElement = document.getElementById("last-modified-date");

  // Muestra la fecha en el párrafo
  if (paragraphElement) {
    paragraphElement.textContent = "last modified: " + lastModifiedString;
  }