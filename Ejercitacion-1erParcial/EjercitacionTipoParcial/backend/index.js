const express = require('express');
const cors = require('cors'); //permite que despues el front se pueda comunicar con el back
const { Sequelize, DataTypes } = require('sequelize');
const app = express();
const port = 3000; // Puerto para el backend

// Middlewares- funciones que procesan las solicitudes antes de que lleguen a las rutas
app.use(cors()); // Habilita CORS (acceso entre front y back)
app.use(express.json()); // Permite a Express leer JSON

// Configuración de Sequelize con SQLite(base de datos)
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './veterinaria.sqlite' // Archivo de base de datos
});

// Definimos el modelo Paciente
const Paciente = sequelize.define('Paciente', {
    IdPaciente: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    NombreMascota: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Propietario: {
        type: DataTypes.STRING,
        allowNull: false
    },
    Telefono: {
        type: DataTypes.STRING // O DataTypes.INTEGER si solo son números
    }
}, {
    // Opciones adicionales del modelo
    // timestamps: false // Descomentar si no quieren que Sequelize agregue campos createdAt y updatedAt
});



// Función para cargar datos iniciales (Seeding)
async function seedDatabase() {
    try {
        const count = await Paciente.count();// Verifica que este vacia la tabla para no cargar los mismos datos
        if (count === 0) {
            console.log('Base de datos de pacientes vacía. Insertando datos iniciales...');
            const pacientesIniciales = [
                { NombreMascota: 'Fido', Propietario: 'Juan Perez', Telefono: '1122334455' },
                { NombreMascota: 'Michi', Propietario: 'Maria Garcia', Telefono: '35155,66778' },
                { NombreMascota: 'Rex', Propietario: 'Juan Perez', Telefono: '1122334455' },
                { NombreMascota: 'Nina', Propietario: 'Carlos Lopez', Telefono: '1133445566' },
                { NombreMascota: 'Capitán', Propietario: 'Maria Garcia', Telefono: '3515566778' },
                { NombreMascota: 'Luna', Propietario: 'Ana Rodriguez', Telefono: '3415544332' },
                { NombreMascota: 'Toto', Propietario: 'Carlos Lopez', Telefono: '1133445566' },
                { NombreMascota: 'Sol', Propietario: 'Ana Rodriguez', Telefono: '3415544332' },
                { NombreMascota: 'Toby', Propietario: 'Jose Fernandez', Telefono: '2216677889' },
                { NombreMascota: 'Lola', Propietario: 'Laura Diaz', Telefono: '1144556677' }
            ];
            await Paciente.bulkCreate(pacientesIniciales);
            console.log('Datos iniciales de pacientes insertados correctamente.');
        } else {
            console.log('La base de datos ya contiene datos de pacientes. Saltando inserción inicial.');
        }
    } catch (error) {
        console.error('Error al insertar datos iniciales:', error);
    }
}

// Rutas RESTful


// 1. Listado de Pacientes (GET /api/pacientes) y busqueda por propietario
app.get('/api/pacientes', async (req, res) => {
    const { propietario } = req.query; // Obtiene el parámetro 'propietario' de la query string
    try {
        // Construye la cláusula WHERE para filtrar por propietario si se proporciona
        const whereClause = propietario ? { Propietario: { [Sequelize.Op.like]: `%${propietario}%` } } : {};
        // Busca los pacientes que coincidan con la cláusula WHERE
        const pacientes = await Paciente.findAll({ where: whereClause });
        res.json(pacientes); // Devuelve los pacientes encontrados en formato JSON que el front lo recibe
    } catch (error) {
        console.error('Error al filtrar pacientes:', error);
        res.status(500).json({ error: 'Error al filtrar pacientes' });
    }
});

// 3. Eliminación de Paciente (DELETE /api/pacientes/:id)
app.delete('/api/pacientes/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const paciente = await Paciente.findByPk(id);
        if (paciente) {
            await paciente.destroy();
            res.json({ message: 'Paciente eliminado correctamente' });
        } else {
            res.status(404).json({ error: 'Paciente no encontrado' });
        }
    } catch (error) {
        console.error('Error al eliminar paciente:', error);
        res.status(500).json({ error: 'Error al eliminar paciente' });
    }
});

// 4. Edición de Paciente (GET /api/pacientes/:id)
app.get('/api/pacientes/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const paciente = await Paciente.findByPk(id);
        if (paciente) {
            res.json(paciente);
        } else {
            res.status(404).json({ error: 'Paciente no encontrado' });
        }
    } catch (error) {
        console.error('Error al obtener paciente:', error);
        res.status(500).json({ error: 'Error al obtener paciente' });
    }
});

// 5. Actualización de Datos (PUT /api/pacientes/:id)
app.put('/api/pacientes/:id', async (req, res) => {
    const { id } = req.params;
    const { NombreMascota, Propietario, Telefono } = req.body;
    try {
        const paciente = await Paciente.findByPk(id);
        if (paciente) {
            await paciente.update({ NombreMascota, Propietario, Telefono });
            res.json({ message: 'Paciente actualizado correctamente', paciente });
        } else {
            res.status(404).json({ error: 'Paciente no encontrado' });
        }
    } catch (error) {
        console.error('Error al actualizar paciente:', error);
        res.status(500).json({ error: 'Error al actualizar paciente' });
    }
});

// 6. (Bonus) Creación de Nuevo Paciente (POST /api/pacientes)
app.post('/api/pacientes', async (req, res) => {
    const { NombreMascota, Propietario, Telefono } = req.body;
    try {
        const nuevoPaciente = await Paciente.create({ NombreMascota, Propietario, Telefono });
        res.status(201).json({ message: 'Paciente creado correctamente', paciente: nuevoPaciente });
    } catch (error) {
        console.error('Error al crear paciente:', error);
        res.status(500).json({ error: 'Error al crear paciente' });
    }
});

// Ruta de prueba para verificar que el backend funciona
app.get('/', (req, res) => {
    res.send('¡Backend de Veterinaria Funcionando!');
});



// Sincronizar el modelo con la base de datos y luego iniciar el servidor
sequelize.sync({ force: true }) // Usar { force: true } en desarrollo para recrear tablas
    .then(() => {
        console.log('Base de datos sincronizada.');
        return seedDatabase(); // Cargar datos iniciales después de sincronizar
    })
    .then(() => {
        // Iniciar el servidor (si o si al final siempre)
        app.listen(port, () => {
            console.log(`Servidor de Backend para Veterinaria escuchando en http://localhost:${port}`);
        });
    })
    .catch(err => {
        console.error('Error al sincronizar la base de datos o sembrar datos:', err);
    });