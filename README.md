# Telecom Tasks - Aplicativo de Controle de Tarefas de Telecomunicações

Um aplicativo web completo para gerenciamento e controle de tarefas de telecomunicações, com dashboard interativo e API de localização.

## 🚀 Funcionalidades

### Tipos de Acionamentos Suportados
- **TESTE DE FIBRA** - Testes de conectividade e qualidade de fibra óptica
- **TESTE DE CIRCUITO** - Verificação de circuitos de telecomunicações
- **MONITORAMENTO DE FIBRA PARCEIRO** - Acompanhamento de infraestrutura de parceiros
- **INSTALAÇÃO DE CLIENTE** - Processos de instalação para clientes finais
- **INSTALAÇÃO DE BACKBONE** - Implementação de infraestrutura principal

### Recursos Principais
- ✅ **API de Localização** - Geolocalização automática com GPS e geocodificação reversa
- ✅ **Campo de Observações** - Anotações detalhadas para cada tarefa
- ✅ **Campo de Data** - Controle mensal das atividades com data específica
- ✅ **Dashboard Interativo** - Gráficos e estatísticas em tempo real
- ✅ **Controle de Status** - Acompanhamento do progresso das atividades
- ✅ **Filtros e Busca** - Localização rápida de tarefas específicas
- ✅ **Filtro por Data** - Busca e filtragem por período específico
- ✅ **Interface Responsiva** - Funciona em desktop e dispositivos móveis

## 🛠️ Tecnologias Utilizadas

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **CORS** - Cross-origin resource sharing
- **UUID** - Identificadores únicos

### Frontend
- **React** - Biblioteca de interface
- **React Router** - Navegação entre páginas
- **Axios** - Cliente HTTP
- **Recharts** - Gráficos interativos
- **Lucide React** - Ícones modernos
- **Date-fns** - Manipulação de datas

## 📋 Pré-requisitos

- Node.js (versão 14 ou superior)
- npm ou yarn
- Navegador moderno com suporte a geolocalização

## 🚀 Instalação e Configuração

### 1. Clone o repositório
```bash
git clone <url-do-repositorio>
cd telecom-tasks-app
```

### 2. Instale as dependências
```bash
npm run install-all
```

### 3. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

O aplicativo estará disponível em:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000

## 📱 Como Usar

### Dashboard
- Visualize estatísticas gerais das tarefas
- Acompanhe gráficos por tipo e status
- Monitore o progresso em tempo real

### Nova Tarefa
1. Clique em "Nova Tarefa"
2. Selecione o tipo de acionamento
3. Use GPS para localização automática ou digite manualmente
4. **Defina a data da tarefa** para controle mensal
5. Adicione observações relevantes
6. Defina o status inicial
7. Salve a tarefa

### Lista de Tarefas
- Visualize todas as tarefas cadastradas
- Filtre por tipo, status, data ou termo de busca
- Atualize o status das tarefas
- Exclua tarefas quando necessário
- **Controle mensal** com filtros por data específica

## 🔧 Configuração da API de Localização

O aplicativo utiliza:
- **Geolocalização do navegador** para obter coordenadas GPS
- **OpenStreetMap Nominatim** para geocodificação reversa (gratuito)

### Permissões necessárias
- Permissão de localização no navegador
- Conexão com internet para geocodificação

## 📊 Estrutura do Banco de Dados

### Tarefa (Task)
```javascript
{
  id: Number,
  type: String,           // Tipo de acionamento
  location: String,        // Localização da atividade
  observations: String,    // Observações e detalhes
  status: String,          // Status atual
  taskDate: Date,          // Data da tarefa (para controle mensal)
  createdAt: Date,         // Data de criação
  updatedAt: Date          // Última atualização
}
```

### Status Disponíveis
- `PENDENTE` - Tarefa aguardando execução
- `EM EXECUÇÃO` - Tarefa sendo executada
- `CONCLUÍDA` - Tarefa finalizada com sucesso
- `CANCELADA` - Tarefa cancelada

## 🚀 Deploy em Produção

### 1. Build do Frontend
```bash
cd client
npm run build
```

### 2. Configuração do Servidor
```bash
cd server
npm start
```

### 3. Variáveis de Ambiente
Crie um arquivo `.env` no diretório `server`:
```env
PORT=5000
NODE_ENV=production
```

## 🔒 Segurança

- Validação de entrada em todas as rotas
- Sanitização de dados
- CORS configurado adequadamente
- Validação de tipos de tarefa

## 📈 Monitoramento e Analytics

- Contadores em tempo real
- Gráficos interativos
- Filtros avançados
- Histórico de alterações

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas ou suporte:
- Abra uma issue no repositório
- Entre em contato com a equipe de desenvolvimento

## 🔄 Atualizações Futuras

- [ ] Integração com banco de dados PostgreSQL
- [ ] Sistema de usuários e autenticação
- [ ] Notificações em tempo real
- [ ] Relatórios exportáveis (PDF/Excel)
- [ ] API REST completa
- [ ] Aplicativo móvel nativo
- [ ] Integração com sistemas externos

---

**Desenvolvido com ❤️ para otimizar o controle de tarefas de telecomunicações**
