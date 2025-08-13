# 🚀 Instruções Rápidas - Telecom Tasks App

## ⚡ Iniciar o Aplicativo

### Opção 1: Arquivo Batch (Mais Fácil)
1. **Duplo clique** no arquivo `start.bat`
2. Aguarde as janelas abrirem
3. O aplicativo estará disponível em: http://localhost:3000

### Opção 2: Comandos Manuais
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend (em nova janela)
cd client
npm start
```

## 🌐 Acessar o Aplicativo

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 📱 Funcionalidades Principais

### 🏠 Dashboard
- Visualize estatísticas em tempo real
- Gráficos por tipo de tarefa
- Contadores por status

### ➕ Nova Tarefa
- Selecione o tipo de acionamento
- Use GPS para localização automática ou digite manualmente
- **Defina a data da tarefa** para controle mensal
- Adicione observações detalhadas
- Defina o status inicial

### 📋 Lista de Tarefas
- Visualize todas as tarefas
- Filtre por tipo, status, data ou busca
- Atualize status das tarefas
- Exclua tarefas quando necessário
- **Controle mensal** com filtros por data específica

## 🔧 Tipos de Acionamento Disponíveis

1. **TESTE DE FIBRA** - Testes de conectividade
2. **TESTE DE CIRCUITO** - Verificação de circuitos
3. **MONITORAMENTO DE FIBRA PARCEIRO** - Acompanhamento de parceiros
4. **INSTALAÇÃO DE CLIENTE** - Instalações para clientes
5. **INSTALAÇÃO DE BACKBONE** - Infraestrutura principal

## 📍 API de Localização

- **GPS Automático**: Clique no botão de localização
- **Manual**: Digite o endereço
- **Geocodificação**: Coordenadas convertidas para endereço

## 🎯 Dados de Exemplo

O aplicativo já vem com 8 tarefas de exemplo para demonstração:
- 3 tarefas concluídas
- 2 tarefas em execução
- 3 tarefas pendentes

## 🚨 Solução de Problemas

### Erro de Porta
Se a porta 5000 ou 3000 estiver ocupada:
```bash
# Verificar processos
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Matar processo (substitua PID pelo número)
taskkill /PID <PID> /F
```

### Dependências
Se houver erro de módulos:
```bash
npm run install-all
```

### Navegador
- Use Chrome, Firefox ou Edge
- Permita acesso à localização quando solicitado
- Verifique se o JavaScript está habilitado

## 📞 Suporte

- Verifique o console do navegador (F12)
- Verifique as janelas do terminal
- Reinicie o aplicativo se necessário

---

**🎉 Aproveite o aplicativo de controle de tarefas de telecomunicações!**
