const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Armazenamento em memória (em produção, usar banco de dados)
let tasks = [];
let taskIdCounter = 1;

// Importar dados de exemplo
const { populateSampleData } = require('./sample-data');

// Popular com dados de exemplo para demonstração
populateSampleData(tasks);
taskIdCounter = tasks.length + 1;

// Tipos de acionamentos disponíveis
const TASK_TYPES = [
  'TESTE DE FIBRA',
  'TESTE DE CIRCUITO',
  'MONITORAMENTO DE FIBRA PARCEIRO',
  'INSTALAÇÃO DE CLIENTE',
  'INSTALAÇÃO DE BACKBONE'
];

// Rota para obter tipos de tarefas
app.get('/api/task-types', (req, res) => {
  res.json(TASK_TYPES);
});

// Rota para obter todas as tarefas
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// Rota para criar nova tarefa
app.post('/api/tasks', (req, res) => {
  try {
    const { type, location, observations, status = 'PENDENTE', taskDate } = req.body;
    
    if (!type || !TASK_TYPES.includes(type)) {
      return res.status(400).json({ 
        error: 'Tipo de tarefa inválido. Tipos válidos: ' + TASK_TYPES.join(', ') 
      });
    }
    
    if (!location) {
      return res.status(400).json({ error: 'Localização é obrigatória' });
    }

    // Validar e processar a data da tarefa
    let processedTaskDate = new Date().toISOString();
    if (taskDate) {
      const parsedDate = new Date(taskDate);
      if (isNaN(parsedDate.getTime())) {
        return res.status(400).json({ error: 'Data da tarefa inválida' });
      }
      processedTaskDate = parsedDate.toISOString();
    }

    const newTask = {
      id: taskIdCounter++,
      type,
      location,
      observations: observations || '',
      status,
      taskDate: processedTaskDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    tasks.push(newTask);
    
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Rota para atualizar status de uma tarefa
app.put('/api/tasks/:id/status', (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const task = tasks.find(t => t.id === parseInt(id));
    if (!task) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    
    task.status = status;
    task.updatedAt = new Date().toISOString();
    
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Rota para obter estatísticas do dashboard
app.get('/api/dashboard/stats', (req, res) => {
  try {
    const stats = {
      total: tasks.length,
      byType: {},
      byStatus: {
        'PENDENTE': 0,
        'EM EXECUÇÃO': 0,
        'CONCLUÍDA': 0,
        'CANCELADA': 0
      }
    };

    // Contagem por tipo
    TASK_TYPES.forEach(type => {
      stats.byType[type] = tasks.filter(task => task.type === type).length;
    });

    // Contagem por status
    tasks.forEach(task => {
      if (stats.byStatus[task.status] !== undefined) {
        stats.byStatus[task.status]++;
      }
    });

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Rota para obter tarefas por tipo
app.get('/api/tasks/type/:type', (req, res) => {
  try {
    const { type } = req.params;
    const filteredTasks = tasks.filter(task => task.type === type);
    res.json(filteredTasks);
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Rota para obter tarefas por status
app.get('/api/tasks/status/:status', (req, res) => {
  try {
    const { status } = req.params;
    const filteredTasks = tasks.filter(task => task.status === status);
    res.json(filteredTasks);
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Rota para deletar uma tarefa
app.delete('/api/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const taskIndex = tasks.findIndex(t => t.id === parseInt(id));
    
    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Tarefa não encontrada' });
    }
    
    tasks.splice(taskIndex, 1);
    res.json({ message: 'Tarefa deletada com sucesso' });
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

// Rota para obter tarefas por localização
app.get('/api/tasks/location/:location', (req, res) => {
  try {
    const { location } = req.params;
    const filteredTasks = tasks.filter(task => 
      task.location.toLowerCase().includes(location.toLowerCase())
    );
    res.json(filteredTasks);
  } catch (error) {
    res.status(500).json({ error: 'Erro interno do servidor' });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Tipos de tarefas disponíveis: ${TASK_TYPES.join(', ')}`);
});
