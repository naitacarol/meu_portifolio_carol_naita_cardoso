// Alternar Tema
const temaBtn = document.getElementById('tema-btn');
temaBtn.addEventListener('click', () => {
    document.body.classList.toggle('escuro');
    temaBtn.textContent = document.body.classList.contains('escuro') ? 'Tema Claro' : 'Tema Escuro';
});

// Menu interativo: mostrar uma seção por vez
const linksMenu = document.querySelectorAll('nav ul li a');
const secoes = document.querySelectorAll('section');

linksMenu.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        secoes.forEach(secao => {
            secao.style.display = (secao.id === targetId) ? 'block' : 'none';
        });
    });
});

// Inicial: mostrar apenas a primeira seção
secoes.forEach((secao, index) => secao.style.display = (index === 0) ? 'block' : 'none');

// Seções interativas: expandir/recolher ao clicar no título
secoes.forEach(secao => {
    const titulo = secao.querySelector('h2') || secao.querySelector('h1');
    if(titulo){
        titulo.style.cursor = 'pointer';
        const conteudo = Array.from(secao.children).filter(el => el !== titulo);
        titulo.addEventListener('click', () => {
            conteudo.forEach(el => {
                el.style.display = (el.style.display === 'none') ? 'block' : 'none';
            });
        });
    }
});

// Validação do formulário
const form = document.getElementById('formContato');
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nome || !email || !mensagem) {
        mostrarAlerta('Por favor, preencha todos os campos!', 'erro');
        return;
    } else if (!emailValido.test(email)) {
        mostrarAlerta('Por favor, insira um e-mail válido!', 'erro');
        return;
    }

    mostrarAlerta('Mensagem enviada com sucesso!', 'sucesso');
    form.reset();
});

// Alertas estilizados
function mostrarAlerta(mensagem, tipo) {
    const alertaExistente = document.querySelector('.alerta');
    if(alertaExistente) alertaExistente.remove();

    const div = document.createElement('div');
    div.className = `alerta ${tipo}`;
    div.textContent = mensagem;
    document.body.prepend(div);

    setTimeout(() => div.remove(), 3000);
}
