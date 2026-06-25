// Apuntamos a tu servidor local que está corriendo en el puerto 3000
const API_URL = "http://localhost:3000/api/notas";
const contenedorNotas = document.getElementById('contenedorNotas');
const notaForm = document.getElementById('notaForm');

// 1. Función para pedir las notas al Backend y pintarlas en pantalla
async function cargarNotas() {
    try {
        const res = await fetch(API_URL);
        const notas = await res.json();
        
        contenedorNotas.innerHTML = '';
        
        if (notas.length === 0) {
            contenedorNotas.innerHTML = '<p>No hay notas aún. ¡Sé el primero!</p>';
            return;
        }

        notas.forEach(nota => {
            const div = document.createElement('div');
            div.className = 'nota';
            div.innerHTML = `
                <div class="autor">👤 ${nota.autor}</div>
                <p>${nota.contenido}</p>
            `;
            contenedorNotas.appendChild(div);
        });
    } catch (error) {
        contenedorNotas.innerHTML = '<p>❌ Error al conectar con el servidor.</p>';
        console.error(error);
    }
}

// 2. Evento para capturar el formulario y mandar una nueva nota al Backend
notaForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue por defecto
    
    const autor = document.getElementById('autor').value;
    const contenido = document.getElementById('contenido').value;

    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ autor, contenido })
        });

        if (res.ok) {
            notaForm.reset(); // Limpia los campos de texto
            cargarNotas();    // Recarga la lista para ver la nueva nota
        }
    } catch (error) {
        alert('No se pudo enviar la nota');
        console.error(error);
    }
});

// Al abrir la página por primera vez, cargamos las notas existentes
cargarNotas();