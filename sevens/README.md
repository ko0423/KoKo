# 排七撲克牌遊戲（C++ 主控台版）

以 C++ 開發的主控台排七遊戲（課程期末專題），由玩家與三位電腦對戰。

- 線上試玩與程式說明：https://ko0423.github.io/KoKo/sevens/
- 原始碼：`seven.cpp`（UTF-8 編碼）

## 遊戲規則

1. 52 張牌以亂數洗牌後輪流發給 4 位玩家，每人 13 張；持有黑桃 7 的玩家先出。
2. 各花色以 7 為起點，只能接在該花色已出牌的兩端。
3. 有牌可接時必須出牌；無牌可接時必須棄一張牌，該牌點數計入扣分（A=1、J=11、Q=12、K=13）。
4. 任一玩家出完手牌即結束，扣分最低者獲勝（可並列）。

## 程式結構

| 名稱 | 說明 |
|---|---|
| `struct Card` | 一張牌：花色與點數 |
| `struct Board` | 牌桌：各花色是否已出 7，以及接龍的 `lowEnd`、`highEnd` |
| `struct Player` | 玩家：暱稱、手牌、棄牌數、扣分、是否為電腦 |
| `initDeck` / `shuffleDeck` | 建立 52 張牌並洗牌（可輸入亂數種子） |
| `dealCards` | 輪流發牌 |
| `sortHand` | 氣泡排序，先比花色、再比點數 |
| `isValidMove` | 出牌規則檢查 |
| `playerTurn` / `aiTurn` | 玩家與電腦的出牌或棄牌邏輯 |
| `printBoard` / `printHand` | 以 ANSI 色碼顯示牌桌與手牌 |

## 編譯與執行（Windows）

- C++Builder：直接開啟 `seven.cpp` 編譯執行。
- g++（MinGW）：`g++ seven.cpp -o seven.exe`，執行前先輸入 `chcp 65001` 切換為 UTF-8。
