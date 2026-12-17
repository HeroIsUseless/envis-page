# Como o Envis funciona

Este artigo abre as entranhas do Envis: como os ambientes são isolados, como os serviços são instalados e ativados e o que a CLI e o frontend possuem cada um. O objetivo é facilitar saber onde procurar ao ler o código-fonte ou depurar um problema.

## Camadas

O Envis é um núcleo Rust com um frontend fino. O frontend nunca acessa o sistema de arquivos nem gera processos diretamente; operações privilegiadas passam por wrappers de IPC tipados até comandos Tauri, e o núcleo faz o trabalho.

```text
┌─────────────────────────────────────────────────────────┐
│ React UI        src/pc/**   ·   src/mobile/**           │
│   Jotai state · i18next · Tailwind tokens · Radix UI    │
├─────────────────────────────────────────────────────────┤
│ IPC layer       src/pc/ipc/** (typed invoke wrappers)   │
├─────────────────────────────────────────────────────────┤
│ Tauri commands  src-tauri/crates/envis-gui/**           │
│   windows · tray · updater · dialogs · processes        │
├─────────────────────────────────────────────────────────┤
│ envis-core      src-tauri/crates/envis-core/**          │
│   manager/** · services/** · builders/** · types/**     │
└─────────────────────────────────────────────────────────┘
```

O CLI é um quarto ponto de entrada: `envis-cli` inspeciona os argumentos de linha de comando antes de a GUI iniciar, inicializa apenas os gerenciadores de que precisa e encerra. O `envis use` e a ativação na GUI compartilham a mesma lógica de núcleo.

## Modelo de dados central

Três camadas modelam os dados:

* **Environment**: um ambiente, com seu nome, ID, ordenação, timestamps e assim por diante.
* **ServiceData**: uma instância concreta de serviço em um ambiente, contendo o tipo de serviço, a versão, o status e metadados configuráveis (registry, porta, caminhos e mais).
* **Service**: a implementação de um tipo de serviço, responsável por baixar, instalar, configurar, iniciar e interromper, além das operações de dados que seu painel precisa.

A relação é aproximadamente `Environment → ServiceData → Service`. Um serviço só sabe operar programas de seu tipo; um ambiente só armazena seus próprios dados de serviço. Os gerenciadores conectam os dois para que não se referenciem circularmente.

## Isolamento de ambientes

O isolamento acontece em dois lugares:

1. **Os arquivos de programa são armazenados uma vez por tipo e versão de serviço**: `<envisFolder>/services/<serviceType>/<version>/`. Vários ambientes podem reutilizar a mesma versão sem baixá-la novamente.
2. **Cada ambiente possui seus próprios dados de serviço**: `<envisFolder>/envs/<environmentId>/<serviceType>/<version>/` contém `service.json` mais o diretório de dados, os logs e a configuração daquele ambiente. Excluir um ambiente não afeta os outros nem deixa estado compartilhado para trás.

O `<envisFolder>` padrão é `.envis` no diretório inicial do usuário, e pode ser movido para outro disco nas configurações.

## Ativação e o bloco gerenciado do shell

Alternar entre ambientes é, no fim das contas, mudar as variáveis de ambiente e o PATH que o terminal vê. O `ShellManager` do Envis mantém um bloco marcado em `~/.zshrc`, `~/.bash_profile`, ou no perfil do PowerShell / `envis_autorun.cmd` no Windows:

```text
# BEGIN Envis Environment Block
...
# END Envis Environment Block
```

Quando um ambiente é ativado, o núcleo regenera o bloco com entradas de PATH, variáveis de ambiente, aliases e diretórios de trabalho para cada serviço do ambiente. Ele também grava os comandos `envis` / `ev`, funções de shell e scripts de conclusão. A desativação remove apenas o conteúdo do ambiente e mantém a configuração dos próprios comandos do Envis.

Como o bloco tem marcadores de início e fim fixos, o Envis pode reescrevê-lo repetidamente com segurança sem precisar adivinhar o restante do perfil do shell. É também por isso que marcadores legados gravados por versões antigas ainda são reconhecidos e migrados.

## Módulos de serviço

Os tipos de serviço são definidos no módulo `types` do `envis-core`, e cada serviço tem seu próprio módulo — `nodejs`, `python`, `mysql`, `redis` e assim por diante. Eles implementam uma trait compartilhada `ServiceLifecycle` e expõem operações de dados específicas do serviço para seus painéis.

Cada módulo de serviço é responsável por:

* construir URLs de download e espelhos candidatos;
* baixar, extrair, verificar e instalar;
* derivar as versões instaladas, o estado de execução e a disponibilidade;
* gerar comandos de iniciar/parar e arquivos de configuração;
* fornecer as operações de dados específicas do serviço que o frontend chama.

**O estado de instalação é derivado.** O núcleo decide quais versões estão instaladas e quais serviços estão em execução a partir dos diretórios de programas no disco, dos dados de serviço e de sondagens. Ele não é armazenado no frontend. Assim, mesmo que uma pasta seja editada fora da interface, reabrir o aplicativo ainda mostra o estado real.

## Downloads e a fonte de software

A fonte de software é mantida em repositórios GitHub separados (por exemplo, `nodejs-archive` e `python-archive`). O GitHub Actions cria arquivos para cada versão e os envia para GitHub Releases.

O gerenciador de downloads cuida destas tarefas:

* preparar várias URLs candidatas por pacote e recorrer a elas em ordem;
* oferecer suporte a configurações de proxy e downloads simultâneos;
* relatar progresso, velocidade, cancelamento e erros;
* extrair para `services/` quando um download é concluído.

Alguns serviços preferem espelhos regionais. Node.js, por exemplo, tenta os endereços da Aliyun e da TUNA antes de recorrer à fonte oficial.

## Configuração e importação/exportação

As configurações do aplicativo são persistidas em `.envis.json` pelo `AppConfigManager`: envisFolder, modo de proxy, se deve ativar o último ambiente usado na inicialização, se ativar um ambiente desativa os outros, se deve interromper todos os serviços ao sair, o programa de terminal e mais. Preferências de nível de interface, como tema, idioma e provedor de IA, ficam no armazenamento local do frontend.

A exportação de ambiente mantém apenas informações significativas entre máquinas: tipo de serviço, versão, URLs de registry/espelho e campos semelhantes. Caminhos locais, diretórios de dados, senhas de banco de dados e campos que só fazem sentido após a inicialização são excluídos. A importação apenas cria o ambiente e seus ServiceData; não dispara downloads nem inicialização. Assim, os colegas de equipe ainda inicializam os serviços em suas próprias máquinas.

## Frontend

Os clientes desktop e mobile compartilham tokens de design e componentes base, mas têm pontos de entrada separados:

* **Desktop**: React + Vite, shell Tauri 2, estado Jotai, primitivas Radix UI, i18next.
* **Mobile**: um cliente de terminal Android que se conecta ao seu próprio host, reutilizando o sistema de design e o processo de lançamento.

As páginas chamam o núcleo por meio de comandos encapsulados em `src/pc/ipc`. O estado de uma página geralmente vem de uma combinação de comandos; o núcleo retorna resultados estruturados e o frontend apenas os renderiza.

## A fronteira CLI/GUI

O `envis-cli` é um crate separado, então a linha de comando não carrega o Tauri. Ele faz três coisas:

1. analisa os argumentos;
2. inicializa AppConfigManager / EnvironmentManager / ShellManager apenas conforme necessário;
3. chama um handler para exibir ou alterar o estado do ambiente.

O `envis list`, portanto, não inicia o aplicativo desktop, e o `envis use` pode alternar ambientes sem abrir a GUI. Ambos compartilham os arquivos de estado e o formato do bloco de shell do núcleo, então, após alternar por qualquer um dos lados, o outro vê o mesmo ambiente.

## Por que foi projetado assim

* **Manter operações complexas no núcleo**: GUI, CLI e futuros clientes compartilham um único conjunto de regras, para que nada se divida em “funciona na interface, mas não na linha de comando”.
* **Os estados são derivados**: o conteúdo do disco e os dados de serviço são a fonte da verdade; o frontend apenas exibe o resultado.
* **Isolamento em primeiro lugar**: cada ambiente mantém seus próprios serviços e dados, e alternar ou excluir deixa o mínimo possível de resíduos.
* **Compartilhável sem vazar dados locais**: a importação/exportação prioriza combinações reproduzíveis de software.
