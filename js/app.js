// GET THE REFERENCES
const container = document.getElementById('main-content');
const links = document.querySelectorAll('.nav-link');
let url = './partials/home.html';

// CREATE THE FUNCTION THAT WILL LOAD THE REQUESTED PARTIAL
const loadContent = (urlFeed) => {
  /*
  IMPORTANT NOTES:
  loadContent RUNS EVERY TIME A LINK IS CLICKED.
  loadContent REQUIRES THE INPUT. THIS INPUT IS
  THE VALUE OF href ATTRIBUTE OF THE CLICKED LINK.
  EVERY TIME A LINK IS CLICKED, urlFeed WILL GET
  THE UPDATED PATH TO THE REQUESTED CONTENT.
  */

  // RUN THE fetch(urlFeed).then().then().catch()
  fetch(urlFeed)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      return response.text();
    })
    .then((html) => {
      container.innerHTML = html;
    })
    .catch((error) => {
      container.innerHTML = `<p style="color:red;">Sorry, content could not be loaded. (${error.message})</p>`;
    });
};
// CLOSE YOUR FUNCTION loadContent HERE

// CALL loadContent WITH THE CURRENT VALUE OF url
loadContent(url);

// CREATE THE FUNCTION THAT WILL SELECT A PARTIAL:
const selectContent = (event) => {
  // PREVENT DEFAULT BEHAVIOUR OF A LINK TAG
  event.preventDefault();

  // GET THE VALUE OF href ATTRIBUTE OF THE CLICKED LINK
  const href = event.currentTarget.getAttribute('href');

  // UPDATE ACTIVE STATE ON NAV LINKS
  links.forEach((link) => link.classList.remove('active'));
  event.currentTarget.classList.add('active');

  // CALL THE FUNCTION loadContent PROVIDING THE href
  // VALUE OF THE CLICKED LINK AS THE VALUE FOR THE PARAMETER
  // OF loadContent FUNCTION.
  loadContent(href);
};
// CLOSE YOUR FUNCTION selectContent HERE

// REGISTER links FOR CLICK EVENT WITH selectContent AS EVENT HANDLER!
links.forEach((link) => link.addEventListener('click', selectContent));
