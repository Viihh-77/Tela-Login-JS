const form = document.querySelector('form');
const mensagem = document.getElementById('welcome-msg');
const contador = document.getElementById('contador');
const light = document.getElementById('theme-light');
const dark = document.getElementById('theme-dark');

// Salvar Nome
form.addEventListener('submit', event => {
    event.preventDefault(); 
        
    const nomeCompleto = document.getElementById('completeName').value; 
    localStorage.setItem('usuarioNome', nomeCompleto); 
    mensagem.textContent = `Bem-vindo de volta, ${nomeCompleto}.`;
}); 

// ONLOAD
window.onload = () => {

    // CONTADOR
    let contadorAcessos = localStorage.getItem('contadorAcessos');

    if (contadorAcessos === null) {
        contadorAcessos = 0;
    }

    contadorAcessos++;
    localStorage.setItem('contadorAcessos', contadorAcessos);
    contador.textContent = contadorAcessos;

    // MENSAGEM
    const nomeSalvo = localStorage.getItem('usuarioNome');
    
    if (nomeSalvo) { 
        mensagem.textContent = `Bem-vindo de volta, ${nomeSalvo}.`; 
    }

    //TEMA
    if (localStorage.getItem('theme') === 'dark') {
        document.documentElement.classList.add('dark');
        light.style.display = 'none';
        dark.style.display = 'block';
    }
    
};

// TROCAR TEMA

light.addEventListener('click', () => {
    document.documentElement.classList.add('dark');

    light.style.display = 'none';
    dark.style.display = 'block';

    localStorage.setItem('theme', 'dark');
});

dark.addEventListener('click', () => {
    document.documentElement.classList.remove('dark');

    light.style.display = 'block';
    dark.style.display = 'none';

    localStorage.setItem('theme', 'light');
});
