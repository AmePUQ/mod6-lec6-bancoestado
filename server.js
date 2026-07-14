const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

const rutaClientes = path.join(__dirname, 'data', 'clientes.json');

function leerClientes() {
    const datos = fs.readFileSync(rutaClientes, 'utf-8');
    return JSON.parse(datos);
}

function guardarClientes(clientes) {
    fs.writeFileSync(rutaClientes, JSON.stringify(clientes, null, 2));
}

app.get('/api/clientes', (req, res) => {
    const clientes = leerClientes();
    res.json(clientes);
});

app.get('/api/clientes/cuenta-rut', (req, res) => {
    const clientes = leerClientes();

    const clientesConCuentaRut = clientes.filter((cliente) => {
        return cliente.cuentaRut !== null;
    });

    res.json(clientesConCuentaRut);
});

app.post('/api/clientes/cuenta-rut', (req, res) => {
    const clientes = leerClientes();

    const nuevoCliente = {
        rutCliente: req.body.rutCliente,
        nombre: req.body.nombre,
        cuentaRut: {
            numero: req.body.numeroCuenta,
            saldo: req.body.saldo
        },
        cuentasAhorro: []
    };

    clientes.push(nuevoCliente);
    guardarClientes(clientes);

    res.json({
        mensaje: 'Cliente con cuenta RUT agregado correctamente',
        cliente: nuevoCliente
    });
});

app.post('/api/clientes/cuenta-ahorro', (req, res) => {
    const clientes = leerClientes();

    const nuevoCliente = {
        rutCliente: req.body.rutCliente,
        nombre: req.body.nombre,
        cuentaRut: null,
        cuentasAhorro: [
            {
                numero: req.body.numeroCuenta,
                saldo: req.body.saldo
            }
        ]
    };

    clientes.push(nuevoCliente);
    guardarClientes(clientes);

    res.json({
        mensaje: 'Cliente con cuenta de AHORRO agregado correctamente',
        cliente: nuevoCliente
    });
});

app.post('/api/clientes/:rutCliente/cuenta-rut', (req, res) => {
    const clientes = leerClientes();

    const clienteEncontrado = clientes.find((cliente) => {
        return cliente.rutCliente === req.params.rutCliente;
    });

    if (!clienteEncontrado) {
        return res.json({
            mensaje: 'Cliente no encontrado'
        });
    }

    if (clienteEncontrado.cuentaRut !== null) {
        return res.json({
            mensaje: 'El cliente ya tiene una cuenta RUT'
        });
    }

    clienteEncontrado.cuentaRut = {
        numero: req.body.numeroCuenta,
        saldo: req.body.saldo
    };

    guardarClientes(clientes);

    res.json({
        mensaje: 'Cuenta RUT agregada correctamente',
        cliente: clienteEncontrado
    });
});

app.post('/api/clientes/:rutCliente/cuenta-ahorro', (req, res) => {
    const clientes = leerClientes();

    const clienteEncontrado = clientes.find((cliente) => {
        return cliente.rutCliente === req.params.rutCliente;
    });

    if (!clienteEncontrado) {
        return res.json({
            mensaje: 'Cliente no encontrado'
        });
    }

    const nuevaCuentaAhorro = {
        numero: req.body.numeroCuenta,
        saldo: req.body.saldo
    };

    clienteEncontrado.cuentasAhorro.push(nuevaCuentaAhorro);

    guardarClientes(clientes);

    res.json({
        mensaje: 'Cuenta de AHORRO agregada correctamente',
        cliente: clienteEncontrado
    });
});

app.delete('/api/clientes/:rutCliente', (req, res) => {
    const clientes = leerClientes();

    const clientesFiltrados = clientes.filter((cliente) => {
        return cliente.rutCliente !== req.params.rutCliente;
    });

    if (clientes.length === clientesFiltrados.length) {
        return res.json({
            mensaje: 'Cliente no encontrado'
        });
    }

    guardarClientes(clientesFiltrados);

    res.json({
        mensaje: 'Cliente y sus cuentas eliminados correctamente'
    });
});

app.delete('/api/clientes/:rutCliente/cuenta-rut', (req, res) => {
    const clientes = leerClientes();

    const clienteEncontrado = clientes.find((cliente) => {
        return cliente.rutCliente === req.params.rutCliente;
    });

    if (!clienteEncontrado) {
        return res.json({
            mensaje: 'Cliente no encontrado'
        });
    }

    if (clienteEncontrado.cuentaRut === null) {
        return res.json({
            mensaje: 'El cliente no tiene cuenta RUT'
        });
    }

    if (clienteEncontrado.cuentasAhorro.length === 0) {
        return res.json({
            mensaje: 'No se puede eliminar la cuenta RUT porque el cliente quedaría sin cuentas'
        });
    }

    clienteEncontrado.cuentaRut = null;

    guardarClientes(clientes);

    res.json({
        mensaje: 'Cuenta RUT eliminada correctamente',
        cliente: clienteEncontrado
    });
});

app.delete('/api/clientes/:rutCliente/cuenta-ahorro/:numeroCuenta', (req, res) => {
    const clientes = leerClientes();

    const clienteEncontrado = clientes.find((cliente) => {
        return cliente.rutCliente === req.params.rutCliente;
    });

    if (!clienteEncontrado) {
        return res.json({
            mensaje: 'Cliente no encontrado'
        });
    }

    const cuentaEncontrada = clienteEncontrado.cuentasAhorro.find((cuenta) => {
        return cuenta.numero === req.params.numeroCuenta;
    });

    if (!cuentaEncontrada) {
        return res.json({
            mensaje: 'Cuenta de AHORRO no encontrada'
        });
    }

    if (clienteEncontrado.cuentaRut === null && clienteEncontrado.cuentasAhorro.length === 1) {
        return res.json({
            mensaje: 'No se puede eliminar la cuenta de AHORRO porque el cliente quedaría sin cuentas'
        });
    }

    const cuentasFiltradas = clienteEncontrado.cuentasAhorro.filter((cuenta) => {
        return cuenta.numero !== req.params.numeroCuenta;
    });

    clienteEncontrado.cuentasAhorro = cuentasFiltradas;

    guardarClientes(clientes);

    res.json({
        mensaje: 'Cuenta de AHORRO eliminada correctamente',
        cliente: clienteEncontrado
    });
});

app.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});