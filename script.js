// ================= JavaScript (script.js) =================

// Lista real dos alunos em ordem da chamada
const alunos = [
    { num: 1,  nome: "ADRIEL VINICIUS DA LUZ TOMAZ", foto: "" },
    { num: 2,  nome: "BRENO FERREIRA DE BRITO", foto: "" },
    { num: 3,  nome: "CARLOS EMANUEL DA SILVA", foto: "" },
    { num: 4,  nome: "CLEITON DOUGLAS ARAUJO DE SOUZA", foto: "" },
    { num: 5,  nome: "DEREK EDUARDO DELGADO DE SOUZA", foto: "fotos/05.jpg" },
    { num: 6,  nome: "FELIPE NADER DE MACEDO NEVES", foto: "fotos/06.jpg" },
    { num: 7,  nome: "GABRIEL MERICO HORT", foto: "fotos/07.jpg" },
    { num: 8,  nome: "GUILHERME DOS REIS SOARES DOS SANTOS", foto: "fotos/08.jpg" },
    { num: 9,  nome: "GUSTAVO MARTINS LYRA", foto: "fotos/09.jpg" },
    { num: 10, nome: "JACKSON JOSÉ ADÃO FELIX", foto: "fotos/10.jpg" },
    { num: 11, nome: "JANAINA NUNES DA SILVA", foto: "fotos/11.jpg" },
    { num: 12, nome: "JOÃO GABRIEL CARMO DE BONFIM", foto: "fotos/12.jpg" },
    { num: 13, nome: "JOÃO GABRIEL JOSÉ MARTINS DE OLIVEIRA", foto: "fotos/13.jpg" },
    { num: 14, nome: "LEONARDO ANTONIO PRADO TRINDADE", foto: "fotos/14.jpg" },
    { num: 15, nome: "LUCAS CALCIOLARI CONSOLARO DOS SANTOS", foto: "fotos/15.jpg" },
    { num: 16, nome: "MARIA EDUARDA BORZUK DA FONSECA URBANSKI", foto: "fotos/16.jpg" },
    { num: 17, nome: "MARIA GABRIELA AQUINO PINHEIRO", foto: "fotos/17.jpg" },
    { num: 18, nome: "MATEUS HENRIQUE DE CARVALHO", foto: "fotos/18.jpg" },
    { num: 19, nome: "MATHEUS DOS SANTOS LOPES", foto: "fotos/19.jpg" },
    { num: 20, nome: "RENAN STEFANI LIRA", foto: "fotos/20.jpg" },
    { num: 21, nome: "SABRINA DE OLIVEIRA ALVES", foto: "fotos/21.jpg" },
    { num: 22, nome: "SAMANTHA CHRISTAKIS GARCIA COLUCCI", foto: "fotos/22.jpg" },
    { num: 23, nome: "VICTOR GABRIEL DE SOUSA", foto: "fotos/23.jpg" },
    { num: 24, nome: "VITOR QUEIROZ DE BRITO NASCIMENTO", foto: "fotos/24.jpg" }
  ];
  
  // Seletores
  const ul = document.getElementById('galeria');
  const busca = document.getElementById('busca');
  const btnChamada = document.getElementById('btnChamada');
  const btnNome = document.getElementById('btnNome');
  const btnAlternarTodos = document.getElementById('btnAlternarTodos');
  
  let ordenacao = 'chamada';
  let termoBusca = '';
  let todosCompactosAtivos = false;
  
  function criarCardAluno({ num, nome, foto }) {
    const li = document.createElement('li');
    li.className = 'card';
  
    const figure = document.createElement('figure');
    figure.tabIndex = 0;
  
    const fotoWrap = document.createElement('div');
    fotoWrap.className = 'foto-wrap';
  
    const img = document.createElement('img');
    img.src = foto;
    img.alt = `Foto de ${nome}`;
  
    const figcaption = document.createElement('figcaption');
    const spanNome = document.createElement('span');
    spanNome.className = 'nome';
    spanNome.textContent = nome;
  
    const spanNum = document.createElement('span');
    spanNum.className = 'num';
    spanNum.textContent = String(num).padStart(2, '0');
  
    const dica = document.createElement('div');
    dica.className = 'mini-dica';
    dica.textContent = 'Clique ou pressione Enter/Espaço para deixar menor/maior';
  
    fotoWrap.appendChild(img);
    figcaption.append(spanNome, spanNum);
    figure.append(fotoWrap, figcaption, dica);
    li.appendChild(figure);
  
    // Alternar tamanho individual
    function alternar() { li.classList.toggle('compacto'); }
    figure.addEventListener('click', alternar);
    figure.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); alternar(); }
    });
  
    return li;
  }
  
  function render() {
    ul.innerHTML = '';
    const lista = alunos
      .filter(a => a.nome.toLowerCase().includes(termoBusca))
      .slice()
      .sort((a,b) => ordenacao==='nome' ? a.nome.localeCompare(b.nome,'pt-BR') : a.num-b.num);
    const frag = document.createDocumentFragment();
    for (const aluno of lista) frag.appendChild(criarCardAluno(aluno));
    ul.appendChild(frag);
  }
  
  // Eventos de busca e ordenação
  busca.addEventListener('input', () => { termoBusca = busca.value.trim().toLowerCase(); render(); });
  btnChamada.addEventListener('click', () => { ordenacao='chamada'; render(); });
  btnNome.addEventListener('click', () => { ordenacao='nome'; render(); });
  btnAlternarTodos.addEventListener('click', () => {
    todosCompactosAtivos = !todosCompactosAtivos;
    document.body.classList.toggle('todos-compactos', todosCompactosAtivos);
  });
  
  // Render inicial
  render();
  