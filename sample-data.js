// Dados de exemplo para demonstração do aplicativo
// Este arquivo pode ser usado para popular o banco de dados inicial

const sampleTasks = [
  {
    id: 1,
    type: 'TESTE DE FIBRA',
    location: 'Rua das Flores, 123 - Centro, São Paulo - SP',
    observations: 'Teste de conectividade na rede de fibra óptica do centro da cidade. Verificar latência e perda de pacotes.',
    status: 'CONCLUÍDA',
    taskDate: '2024-01-15T08:00:00.000Z',
    createdAt: '2024-01-15T08:00:00.000Z',
    updatedAt: '2024-01-15T16:30:00.000Z'
  },
  {
    id: 2,
    type: 'INSTALAÇÃO DE CLIENTE',
    location: 'Av. Paulista, 1000 - Bela Vista, São Paulo - SP',
    observations: 'Instalação de internet de 500Mbps para cliente corporativo. Equipamento já entregue e testado.',
    status: 'EM EXECUÇÃO',
    taskDate: '2024-01-16T09:00:00.000Z',
    createdAt: '2024-01-16T09:00:00.000Z',
    updatedAt: '2024-01-16T14:00:00.000Z'
  },
  {
    id: 3,
    type: 'MONITORAMENTO DE FIBRA PARCEIRO',
    location: 'Rua Augusta, 500 - Consolação, São Paulo - SP',
    observations: 'Monitoramento contínuo da infraestrutura de fibra do parceiro. Alertas configurados para queda de sinal.',
    status: 'PENDENTE',
    taskDate: '2024-01-17T10:00:00.000Z',
    createdAt: '2024-01-17T10:00:00.000Z',
    updatedAt: '2024-01-17T10:00:00.000Z'
  },
  {
    id: 4,
    type: 'TESTE DE CIRCUITO',
    location: 'Av. Brigadeiro Faria Lima, 2000 - Itaim Bibi, São Paulo - SP',
    observations: 'Teste de circuito dedicado de 1Gbps para cliente financeiro. Verificar estabilidade e performance.',
    status: 'CONCLUÍDA',
    taskDate: '2024-01-18T07:00:00.000Z',
    createdAt: '2024-01-18T07:00:00.000Z',
    updatedAt: '2024-01-18T18:00:00.000Z'
  },
  {
    id: 5,
    type: 'INSTALAÇÃO DE BACKBONE',
    location: 'Rua Oscar Freire, 800 - Jardins, São Paulo - SP',
    observations: 'Instalação de backbone de alta capacidade para suportar crescimento da rede na região dos Jardins.',
    status: 'EM EXECUÇÃO',
    taskDate: '2024-01-19T08:00:00.000Z',
    createdAt: '2024-01-19T08:00:00.000Z',
    updatedAt: '2024-01-19T15:00:00.000Z'
  },
  {
    id: 6,
    type: 'TESTE DE FIBRA',
    location: 'Rua Haddock Lobo, 300 - Cerqueira César, São Paulo - SP',
    observations: 'Teste de qualidade da fibra óptica em nova instalação residencial. Verificar atenução e reflexão.',
    status: 'PENDENTE',
    taskDate: '2024-01-20T09:00:00.000Z',
    createdAt: '2024-01-20T09:00:00.000Z',
    updatedAt: '2024-01-20T09:00:00.000Z'
  },
  {
    id: 7,
    type: 'INSTALAÇÃO DE CLIENTE',
    location: 'Alameda Santos, 1500 - Jardins, São Paulo - SP',
    observations: 'Instalação de internet residencial de 200Mbps. Cliente solicitou horário noturno para instalação.',
    status: 'PENDENTE',
    taskDate: '2024-01-21T10:00:00.000Z',
    createdAt: '2024-01-21T10:00:00.000Z',
    updatedAt: '2024-01-21T10:00:00.000Z'
  },
  {
    id: 8,
    type: 'MONITORAMENTO DE FIBRA PARCEIRO',
    location: 'Rua Bela Cintra, 900 - Consolação, São Paulo - SP',
    observations: 'Monitoramento da rede de fibra do parceiro na região da Consolação. Verificar indicadores de qualidade.',
    status: 'CONCLUÍDA',
    taskDate: '2024-01-22T11:00:00.000Z',
    createdAt: '2024-01-22T11:00:00.000Z',
    updatedAt: '2024-01-22T17:00:00.000Z'
  }
];

// Função para popular o banco de dados com dados de exemplo
function populateSampleData(tasksArray) {
  if (tasksArray && Array.isArray(tasksArray)) {
    // Adicionar dados de exemplo ao array existente
    tasksArray.push(...sampleTasks);
    console.log(`✅ ${sampleTasks.length} tarefas de exemplo adicionadas`);
    return tasksArray;
  }
  return sampleTasks;
}

// Função para obter estatísticas dos dados de exemplo
function getSampleStats() {
  const stats = {
    total: sampleTasks.length,
    byType: {},
    byStatus: {
      'PENDENTE': 0,
      'EM EXECUÇÃO': 0,
      'CONCLUÍDA': 0,
      'CANCELADA': 0
    }
  };

  // Contagem por tipo
  sampleTasks.forEach(task => {
    if (!stats.byType[task.type]) {
      stats.byType[task.type] = 0;
    }
    stats.byType[task.type]++;
  });

  // Contagem por status
  sampleTasks.forEach(task => {
    if (stats.byStatus[task.status] !== undefined) {
      stats.byStatus[task.status]++;
    }
  });

  return stats;
}

module.exports = {
  sampleTasks,
  populateSampleData,
  getSampleStats
};
