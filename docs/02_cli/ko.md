# Envis CLI 명령

Envis는 GUI 외에도 셸에서 환경을 활성화, 조회, 새로 고침할 수 있는 소수의 터미널 명령을 제공합니다.

`envis` 또는 `ev`를 인자 없이 실행하면 여전히 데스크톱 GUI가 실행됩니다. CLI 분기는 하위 명령이 제공될 때만 실행됩니다.

## 명령 개요

| 명령 | 설명 |
| --- | --- |
| `envis use <name-or-id>` | 지정한 환경을 활성화합니다. 환경 ID를 먼저 확인하고 정확한 환경 이름으로 일치시킵니다. 활성화하면 다른 활성 환경은 비활성화됩니다. |
| `envis list` / `envis ls` | 모든 환경을 나열하고 활성 환경에 `*`를 표시합니다. 이름과 ID의 앞 8자를 보여 줍니다. |
| `envis refresh` / `envis rs` | 현재 셸의 Envis 환경 구성을 새로 고칩니다. 명령 자체는 아무 동작도 하지 않으며 셸 래퍼가 재로드를 수행합니다. |
| `envis --help` / `envis -h` | 도움말을 출력합니다. |
| `envis --version` / `envis -v` | 현재 버전을 출력합니다. |
| `envis --complete-use` | 셸 자동 완성을 위해 모든 환경 이름을 한 줄에 하나씩 출력하는 내부 명령입니다. |

## 별칭과 단축키

Envis는 자주 쓰는 명령을 줄여 제공합니다:

* `ev`는 `envis`의 더 짧은 진입점입니다
* `ls`는 `list`의 별칭입니다
* `rs`는 `refresh`의 별칭입니다
* `-h`는 `--help`의 축약형입니다
* `-v`는 `--version`의 축약형입니다

다음 형식은 모두 동일합니다:

```bash
envis list
ev list
envis ls
ev ls
```

## 셸 통합

Envis가 시작되면 명령, 별칭, 자동 완성을 셸 프로필의 관리되는 블록에 기록합니다. 새 터미널을 연 후에는 `envis`와 `ev`를 바로 사용할 수 있고 Tab으로 환경 이름을 자동 완성할 수 있습니다.

터미널이 이미 열려 있는 동안 환경이 변경되었다면 다음 명령으로 셸을 새로 고치세요:

```bash
envis refresh
```

명령 자체는 아무 동작도 하지 않습니다. 셸 래퍼가 종료 성공을 감지하고 터미널 구성을 다시 로드하여 현재 세션에 최신 환경 변수와 PATH를 적용합니다.

## `envis --help`

```bash
envis --help
envis -h
ev --help
ev -h
```

CLI 사용법, 사용 가능한 명령, 예시를 출력합니다.

## `envis --version`

```bash
envis --version
envis -v
ev --version
ev -v
```

예를 들어 다음과 같이 버전을 출력합니다:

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

`use`는 환경 이름 또는 ID가 필요합니다. 인자를 빠뜨리면 오류가 발생합니다:

```text
错误: 必须指定环境名称或 ID
用法: envis use <name_or_id>
```

성공하면 활성화 메시지를 출력합니다. 대상 환경이 없거나 전환이 실패하면 명령은 오류로 종료됩니다.

성공적으로 전환한 후 Envis는 해당 환경을 최근 사용 환경으로 기록하여 UI가 다음 시작 시 복원할 수 있게 합니다.

## `envis list` / `envis ls`

```bash
envis list
envis ls
ev list
ev ls
```

예시 출력:

```text
* my-project      2f4c7e91
  legacy-backend  a1b2c3d4
```

`*`는 활성 환경을 표시합니다.

## `envis refresh` / `envis rs`

```bash
envis refresh
envis rs
ev refresh
ev rs
```

이 명령은 셸 통합을 위해 존재합니다. 래퍼가 명령이 성공적으로 종료된 것을 확인하면 셸 구성을 다시 로드하여 현재 세션에 최신 환경 변수와 PATH를 반영합니다.

## `envis --complete-use`

셸 탭 자동 완성에 사용되는 내부 명령입니다:

```bash
envis --complete-use
ev --complete-use
```

오류 메시지 없이 모든 환경 이름을 한 줄에 하나씩 출력하며 초기화에 실패해도 오류를 출력하지 않습니다.
