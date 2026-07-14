const resultado = document.getElementById('resultado');

function mostrarClientes(clientes) {
    resultado.innerHTML = '';

    clientes.forEach((cliente) => {
        resultado.innerHTML += `
            <div>
                <h3>${cliente.nombre}</h3>
                <p><strong>RUT:</strong> ${cliente.rutCliente}</p>
                <p><strong>Cuenta RUT:</strong> ${cliente.cuentaRut ? cliente.cuentaRut.numero : 'No tiene'}</p>
                <p><strong>Saldo cuenta RUT:</strong> ${cliente.cuentaRut ? cliente.cuentaRut.saldo : 'No tiene'}</p>
                <p><strong>Cuentas de ahorro:</strong></p>
                <ul>
                    ${cliente.cuentasAhorro.map((cuenta) => {
                        return `<li>${cuenta.numero} - Saldo: ${cuenta.saldo}</li>`;
                    }).join('')}
                </ul>
            </div>
            <hr>
        `;
    });
}

document.getElementById('btnListarClientes').addEventListener('click', () => {
    fetch('/api/clientes')
        .then((respuesta) => respuesta.json())
        .then((datos) => {
            mostrarClientes(datos);
        });
});

document.getElementById('btnListarCuentaRut').addEventListener('click', () => {
    fetch('/api/clientes/cuenta-rut')
        .then((respuesta) => respuesta.json())
        .then((datos) => {
            mostrarClientes(datos);
        });
});

document.getElementById('formClienteRut').addEventListener('submit', (event) => {
    event.preventDefault();

    const nuevoCliente = {
        rutCliente: document.getElementById('rutClienteRut').value,
        nombre: document.getElementById('nombreClienteRut').value,
        numeroCuenta: document.getElementById('numeroCuentaRut').value,
        saldo: Number(document.getElementById('saldoCuentaRut').value)
    };

    fetch('/api/clientes/cuenta-rut', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(nuevoCliente)
    })
        .then((respuesta) => respuesta.json())
        .then((datos) => {
            resultado.innerHTML = `<p>${datos.mensaje}</p>`;
        });
});

document.getElementById('formClienteAhorro').addEventListener('submit', (event) => {
    event.preventDefault();

    const nuevoCliente = {
        rutCliente: document.getElementById('rutClienteAhorro').value,
        nombre: document.getElementById('nombreClienteAhorro').value,
        numeroCuenta: document.getElementById('numeroCuentaAhorro').value,
        saldo: Number(document.getElementById('saldoCuentaAhorro').value)
    };

    fetch('/api/clientes/cuenta-ahorro', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(nuevoCliente)
    })
        .then((respuesta) => respuesta.json())
        .then((datos) => {
            resultado.innerHTML = `<p>${datos.mensaje}</p>`;
        });
});

document.getElementById('formAgregarCuentaRut').addEventListener('submit', (event) => {
    event.preventDefault();

    const rutCliente = document.getElementById('rutExistenteRut').value;

    const nuevaCuenta = {
        numeroCuenta: document.getElementById('numeroNuevaCuentaRut').value,
        saldo: Number(document.getElementById('saldoNuevaCuentaRut').value)
    };

    fetch(`/api/clientes/${rutCliente}/cuenta-rut`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(nuevaCuenta)
    })
        .then((respuesta) => respuesta.json())
        .then((datos) => {
            resultado.innerHTML = `<p>${datos.mensaje}</p>`;
        });
});

document.getElementById('formAgregarCuentaAhorro').addEventListener('submit', (event) => {
    event.preventDefault();

    const rutCliente = document.getElementById('rutExistenteAhorro').value;

    const nuevaCuenta = {
        numeroCuenta: document.getElementById('numeroNuevaCuentaAhorro').value,
        saldo: Number(document.getElementById('saldoNuevaCuentaAhorro').value)
    };

    fetch(`/api/clientes/${rutCliente}/cuenta-ahorro`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(nuevaCuenta)
    })
        .then((respuesta) => respuesta.json())
        .then((datos) => {
            resultado.innerHTML = `<p>${datos.mensaje}</p>`;
        });
});

document.getElementById('formEliminarCliente').addEventListener('submit', (event) => {
    event.preventDefault();

    const rutCliente = document.getElementById('rutEliminarCliente').value;

    fetch(`/api/clientes/${rutCliente}`, {
        method: 'DELETE'
    })
        .then((respuesta) => respuesta.json())
        .then((datos) => {
            resultado.innerHTML = `<p>${datos.mensaje}</p>`;
        });
});

document.getElementById('formEliminarCuentaRut').addEventListener('submit', (event) => {
    event.preventDefault();

    const rutCliente = document.getElementById('rutEliminarCuentaRut').value;

    fetch(`/api/clientes/${rutCliente}/cuenta-rut`, {
        method: 'DELETE'
    })
        .then((respuesta) => respuesta.json())
        .then((datos) => {
            resultado.innerHTML = `<p>${datos.mensaje}</p>`;
        });
});

document.getElementById('formEliminarCuentaAhorro').addEventListener('submit', (event) => {
    event.preventDefault();

    const rutCliente = document.getElementById('rutEliminarCuentaAhorro').value;
    const numeroCuenta = document.getElementById('numeroEliminarCuentaAhorro').value;

    fetch(`/api/clientes/${rutCliente}/cuenta-ahorro/${numeroCuenta}`, {
        method: 'DELETE'
    })
        .then((respuesta) => respuesta.json())
        .then((datos) => {
            resultado.innerHTML = `<p>${datos.mensaje}</p>`;
        });
});