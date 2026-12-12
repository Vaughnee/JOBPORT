document.querySelector('.js-techstack-button')
   .addEventListener('click', () => {
    techStackHTML();
   })

document.querySelector('.js-certificates-button')
   .addEventListener('click', () => {
    certificatesHTML();
   })

document.querySelector('.js-projects-button')
   .addEventListener('click', () => {
    projectsHTML();
   })

function techStackHTML() {
    document.querySelector('.js-portfolio-render').innerHTML = `
        <div class="to-be-deleted">
            <h1 class="temp-text-delete">In development (tech stack)</h1>
        </div>
        <div class="projects-button-container">
            <button class="js-see-less-button see-less-button">See less</button>
        </div>
    `;

    document.querySelector('.js-see-less-button')
       .addEventListener('click', () => {
        disableJsRender();
       })

    function disableJsRender() {
        document.querySelector('.js-portfolio-render').innerHTML = '';
    }
}

function certificatesHTML() {
    document.querySelector('.js-portfolio-render').innerHTML = `
        <div class="certificates-container">
            <div class="certificates-boxes">Slot 1</div>
            <div class="certificates-boxes">Slot 2</div>
            <div class="certificates-boxes">Slot 3</div>
            <div class="certificates-boxes">Slot 4</div>
            <div class="certificates-boxes">Slot 5</div>
            <div class="certificates-boxes">Slot 6</div>
        </div>
        <div class="projects-button-container">
            <button class="js-see-less-button see-less-button">See less</button>
        </div>
    `;

    document.querySelector('.js-see-less-button')
       .addEventListener('click', () => {
        disableJsRender();
       })

    function disableJsRender() {
        document.querySelector('.js-portfolio-render').innerHTML = '';
    }
}

function projectsHTML() {

    document.querySelector('.js-portfolio-render').innerHTML = `
        <div class="projects-container">
            <div class="projects-container-boxes">ROPASOR</div>
            <div class="projects-container-boxes">CALCULATOR</div>
            <div class="projects-container-boxes">TODO LIST</div>
        </div>
        <div class="projects-button-container">
            <button class="js-see-less-button see-less-button">See less</button>
        </div>
    `;

    document.querySelector('.js-see-less-button')
       .addEventListener('click', () => {
        disableJsRender();
       })

    function disableJsRender() {
        document.querySelector('.js-portfolio-render').innerHTML = '';
    }
}

