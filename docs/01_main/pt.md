# Usando o Envis

O Envis é um gerenciador de ambientes de desenvolvimento gratuito, de código aberto e multiplataforma. Ele reúne em um só lugar o download, a instalação, a configuração, a troca de versões e a inicialização ou interrupção de ferramentas de desenvolvimento, para que cada projeto tenha um ambiente isolado e reproduzível.

![Interface do Envis](./1.jpg)

## O que o Envis resolve

* Configurar um novo projeto é trabalhoso: os downloads falham, a configuração é complicada, as dependências entram em conflito e você acaba juntando comandos de diferentes documentações.
* Alternar entre projetos é trabalhoso: o projeto A precisa de Node.js 14, Java 8 e MySQL, enquanto o projeto B precisa de Node.js 20, Java 11 e MariaDB. Cada troca significa reconfigurar o ambiente.

O Envis introduz dois conceitos: **ambientes** e **serviços**. Um ambiente pode conter vários serviços, e ativar o ambiente disponibiliza todos os seus serviços ao mesmo tempo.

## Conceitos centrais

Um **ambiente** é um espaço de trabalho para um projeto. Ele tem seu próprio conjunto de serviços, versões e dados, e ativá-lo não afeta outros ambientes.

Um **serviço** é uma ferramenta ou runtime dentro de um ambiente, como Node.js, Java, Python, MySQL, Redis ou Nginx. Os serviços se dividem em dois grupos:

* **Serviços executáveis** podem ser iniciados, interrompidos e reiniciados diretamente no Envis, por exemplo MySQL, PostgreSQL, Redis e Nginx.
* **Serviços de toolchain** são instalados e configurados no Envis, mas usados principalmente pelo terminal, por exemplo Node.js, Java, Python, Rust e Go.

## Fluxo básico

### 1. Crie um ambiente

Abra o Envis e crie um ambiente na página inicial. Dê a ele um nome que descreva sua finalidade. Projetos diferentes costumam usar ambientes diferentes, enquanto projetos relacionados podem compartilhar um mesmo ambiente.

![Crie um ambiente](./2.jpg)

### 2. Adicione um serviço

Abra o ambiente e adicione um serviço. Escolha o tipo e a versão do serviço. Por exemplo, adicione um serviço Node.js a este projeto:

![Adicione um serviço](./3.jpg)

Se a versão ainda não tiver sido baixada, o Envis a baixa, extrai e instala automaticamente, e depois a adiciona ao ambiente atual. Novos serviços são ativados por padrão, e você pode alternar a ativação no painel do serviço.

![Ative um serviço](./4.jpg)

### 3. Configure o serviço

No painel do serviço, você pode alterar visualmente a versão, o registry, o prefixo de instalação, a porta, o diretório de dados e as opções de inicialização. Para Node.js, por exemplo, você pode trocar de registry npm com um clique e definir o prefixo de instalação global; o Envis configura também as entradas correspondentes no PATH.

O Node.js 14 não tem build oficial para macOS ARM64, e o Envis exibe um aviso de compatibilidade em Macs com Apple Silicon. Nesse caso, execute um terminal x64 via Rosetta 2. Consulte o artigo sobre Node.js para mais detalhes.

### 4. Alterne entre ambientes

Ative um ambiente na lista para alternar para ele. O Envis registra o ambiente como o utilizado mais recentemente e, por padrão, desativa os outros ambientes ativos para que dois conjuntos de ferramentas não disputem o PATH. Ambos os comportamentos podem ser alterados nas configurações.

## O que acontece ao ativar

O Envis não edita permanentemente seu PATH global. Em vez disso, ele mantém um bloco gerenciado no perfil do seu shell, como `~/.zshrc` ou `~/.bash_profile` no macOS/Linux, ou o perfil do PowerShell / `envis_autorun.cmd` no Windows. O bloco começa com `# BEGIN Envis Environment Block` e termina com `# END Envis Environment Block`.

Ativar um ambiente reescreve esse bloco com os diretórios de executáveis de todos os serviços do ambiente, junto com as variáveis de ambiente, aliases e diretório de trabalho necessários. Desativar remove o conteúdo do ambiente do bloco, mantendo a configuração dos próprios comandos do Envis. Terminais já abertos precisam recarregar a configuração (abra um novo terminal ou execute `envis refresh`) antes de verem o novo ambiente.

Consulte [Como o Envis funciona](/blog/modules/) para os detalhes de implementação.

## De onde vêm os downloads

O Envis mantém sua própria fonte de software. Os pacotes de instalação de muitos serviços são criados pelo GitHub Actions e publicados em GitHub Releases dedicados (por exemplo, `mysql-archive` e `python-archive`). Isso significa que versões antigas que o fornecedor não oferece mais ainda podem ser instaladas, desde que o arquivo as mantenha.

Os downloads tentam várias URLs candidatas e passam para a próxima em caso de falha. Alguns serviços também têm espelhos regionais, como os espelhos Aliyun e TUNA para Node.js. O download, a verificação e a extração são tratados pelo gerenciador de downloads do núcleo; a interface apenas exibe o progresso.

## Exportando e compartilhando ambientes

Os ambientes podem ser exportados como configuração portátil. Apenas informações significativas entre máquinas são mantidas, como URLs de repositório/espelho, tipos de serviço e versões; caminhos locais, diretórios de dados e senhas de banco de dados são excluídos. Os colegas de equipe podem importar o arquivo para obter o mesmo conjunto de ferramentas e depois inicializá-las e iniciá-las em suas próprias máquinas.

## Serviços suportados

O Envis cobre linguagens, bancos de dados, servidores e ferramentas de desenvolvimento comuns, incluindo Node.js, Python, Java, Rust, Go, PHP, C# / .NET, NASM, MySQL, MariaDB, PostgreSQL, MongoDB, Redis, Nginx, Apache, Dnsmasq, serviços personalizados e gerenciamento de Hosts.

Em seguida, leia [Comandos da CLI do Envis](/blog/cli-commands/) e [Como o Envis funciona](/blog/modules/).
