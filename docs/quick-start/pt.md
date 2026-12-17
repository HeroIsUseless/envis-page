# Início rápido do Envis

Com apenas alguns passos você cria e executa um ambiente de desenvolvimento isolado com o Envis.

## 1. Baixe e instale

Baixe o instalador da sua plataforma neste site ou em [GitHub Releases](https://github.com/xopenbeta/envis-app/releases), depois abra o Envis.

## 2. Crie um ambiente

Na página inicial, crie um ambiente e dê a ele um nome que descreva sua finalidade, como `demo-app`. Um ambiente é um espaço de trabalho isolado com seus próprios serviços e versões.

## 3. Adicione um serviço

Abra o ambiente, adicione um serviço e escolha seu tipo e versão. Por exemplo, adicione Node.js 20:

* Se essa versão ainda não tiver sido baixada, o Envis a baixa e instala automaticamente.
* Após a instalação, o serviço é adicionado ao ambiente e ativado por padrão.
* Você também pode ativá-lo ou desativá-lo depois no painel do serviço.

## 4. Ative e use no terminal

Ativar o ambiente grava os caminhos e variáveis de seus serviços no bloco gerenciado do shell. Abra um novo terminal e os comandos Node.js, mysql e outros estarão prontos para uso:

```bash
node -v
npm -v
```

Para serviços que devem continuar em execução em segundo plano, como MySQL, Redis e Nginx, use os botões de iniciar, interromper e reiniciar no painel do serviço.

## Próximos passos

* [Usando o Envis](/blog/envis-intro/): entenda ambientes e serviços, além do fluxo completo.
* [Comandos da CLI do Envis](/blog/cli-commands/): alterne e inspecione ambientes pelo terminal.
* [Como o Envis funciona](/blog/modules/): saiba como o Envis é implementado e por quê.
