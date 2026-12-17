# Comandos da CLI do Envis

Além da GUI, o Envis oferece um pequeno conjunto de comandos de terminal para ativar, inspecionar e atualizar ambientes a partir do shell.

Executar `envis` ou `ev` sem argumentos ainda abre a GUI do desktop. O ramo da CLI só é executado quando um subcomando é fornecido.

## Visão geral dos comandos

| Comando | Descrição |
| --- | --- |
| `envis use <name-or-id>` | Ativa o ambiente especificado. Procura primeiro pelo ID do ambiente e depois pelo nome exato do ambiente; a ativação desativa outros ambientes ativos. |
| `envis list` / `envis ls` | Lista todos os ambientes e marca o ativo com `*`. Mostra o nome e os 8 primeiros caracteres do ID. |
| `envis refresh` / `envis rs` | Atualiza a configuração de ambiente do Envis no shell atual. O comando em si não faz nada; o wrapper do shell realiza a recarga. |
| `envis --help` / `envis -h` | Exibe a ajuda. |
| `envis --version` / `envis -v` | Exibe a versão atual. |
| `envis --complete-use` | Comando interno que imprime todos os nomes de ambiente, um por linha, para a conclusão de shell. |

## Aliases e atalhos

O Envis abrevia alguns comandos usados com frequência:

* `ev` é um ponto de entrada mais curto para `envis`
* `ls` é um alias para `list`
* `rs` é um alias para `refresh`
* `-h` é a forma curta de `--help`
* `-v` é a forma curta de `--version`

Todas essas formas são equivalentes:

```bash
envis list
ev list
envis ls
ev ls
```

## Integração com o shell

Quando o Envis inicia, ele grava seus comandos, aliases e conclusão em um bloco gerenciado no perfil do shell. Depois de abrir um novo terminal, você pode usar `envis` e `ev` diretamente e completar nomes de ambiente com Tab.

Se um ambiente foi alterado enquanto um terminal já estava aberto, atualize esse shell com:

```bash
envis refresh
```

O comando em si não faz nada. O wrapper do shell detecta a saída bem-sucedida e recarrega a configuração do terminal para que a sessão atual receba as variáveis de ambiente e o PATH mais recentes.

## `envis --help`

```bash
envis --help
envis -h
ev --help
ev -h
```

Exibe o uso da CLI, os comandos disponíveis e exemplos.

## `envis --version`

```bash
envis --version
envis -v
ev --version
ev -v
```

Exibe a versão, por exemplo:

```text
Envis version <version>
```

## `envis use`

```bash
envis use my-project
envis use 2f4c7e91
ev use my-project
ev use 2f4c7e91
```

`use` requer um nome ou ID de ambiente. A ausência do argumento gera um erro:

```text
错误: 必须指定环境名称或 ID
用法: envis use <name_or_id>
```

Em caso de sucesso, imprime mensagens de ativação. Se o ambiente de destino não existir ou a troca falhar, o comando termina com erro.

Após uma troca bem-sucedida, o Envis registra o ambiente como o utilizado mais recentemente para que a interface possa restaurá-lo na próxima inicialização.

## `envis list` / `envis ls`

```bash
envis list
envis ls
ev list
ev ls
```

Exemplo de saída:

```text
* my-project      2f4c7e91
  legacy-backend  a1b2c3d4
```

O `*` marca o ambiente ativo.

## `envis refresh` / `envis rs`

```bash
envis refresh
envis rs
ev refresh
ev rs
```

Este comando existe para a integração com o shell. Quando o wrapper o vê terminar com sucesso, ele recarrega a configuração do shell para que a sessão atual receba as variáveis de ambiente e o PATH mais recentes.

## `envis --complete-use`

Um comando interno usado para a conclusão de abas do shell:

```bash
envis --complete-use
ev --complete-use
```

Ele imprime silenciosamente todos os nomes de ambiente, um por linha, e não exibe erros se a inicialização falhar.
