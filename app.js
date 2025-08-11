console.log('app.js cargado');
alert('JS cargado');
// Estado
const amigos = [];

// Utilidad: limpia el input
function limpiarInput() {
  const input = document.getElementById('amigo');
  if (input) input.value = '';
}

// Paso 1: agregar y validar
function agregarAmigo() {
  const input = document.getElementById('amigo');
  if (!input) return;

  const nombre = input.value.trim();

  // Validaciones básicas
  if (!nombre) {
    alert('Escribe un nombre válido.');
    return;
  }
  // Evitar duplicados (case-insensitive)
  const existe = amigos.some(n => n.toLowerCase() === nombre.toLowerCase());
  if (existe) {
    alert('Ese nombre ya está en la lista.');
    return;
  }

  amigos.push(nombre);
  actualizarLista();
  limpiarInput();
}

// Render de la lista en pantalla
function actualizarLista() {
  const ul = document.getElementById('listaAmigos');
  if (!ul) return;
  ul.innerHTML = '';
  amigos.forEach((nombre) => {
    const li = document.createElement('li');
    li.textContent = nombre;
    ul.appendChild(li);
  });
}

function sortearAmigo() {
    if (amigos.length === 0) {
      alert('Primero agrega al menos un nombre.');
      return;
    }
  
    // Elegir un índice al azar
    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indice];
  
    // Mostrar resultado
    const ulResultado = document.getElementById('resultado');
    ulResultado.innerHTML = `<li>🎁 Tu amigo secreto es: <strong>${amigoSecreto}</strong></li>`;
  }
  
