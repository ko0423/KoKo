#include <iostream>
#include <cstdlib>
#include <ctime>
#include <iomanip>
#include <string>

using namespace std;

const int NUM_SUITS = 4;
const int NUM_RANKS = 13;
const int NUM_PLAYERS = 4;

#define RESET   "\033[0m"
#define RED     "\033[1;31m"
#define WHITE   "\033[1;37m"
#define GRAY    "\033[1;30m"
#define YELLOW  "\033[1;33m"

const char* SUIT_NAMES[] = {"黑桃", "紅心", "方塊", "梅花"};

struct Card {
    int suit;
    int rank;
};

struct Board {
    bool hasSeven[NUM_SUITS];
    int lowEnd[NUM_SUITS];
    int highEnd[NUM_SUITS];
};

struct Player {
    int id;
    char name[20];
    Card hand[13];
    int handCount;
    int foldCount;
    int score;
    bool isComputer;
};

void initDeck(Card deck[]);
void shuffleDeck(Card deck[], int seed);
void dealCards(Card deck[], Player players[]);
void sortHand(Card hand[], int count);
void printCard(Card c);
void printBoard(Board b);
void printHand(Player p);
bool isValidMove(Card c, Board b);
void playerTurn(Player *p, Board *b);
void aiTurn(Player *p, Board *b);
void removeCardFromHand(Player *p, int index);
int calculateScore(Player p);

int main() {
    int seed;
    cout << "請輸入亂數種子 (輸入 0 使用系統時間): ";
    cin >> seed;
    if (seed == 0) srand(time(0));
    else srand(seed);

    Card deck[52];
    Player players[NUM_PLAYERS];
    Board board;

    for(int i=0; i<NUM_SUITS; i++) {
        board.hasSeven[i] = false;
        board.lowEnd[i] = 7;
        board.highEnd[i] = 7;
    }

    players[0].id = 0;
    players[0].isComputer = false;
    cout << "請輸入您的暱稱: ";
    cin >> players[0].name;
    players[0].handCount = 0;
    players[0].foldCount = 0;
    players[0].score = 0;
    
    const char* aiNames[] = {"電腦A", "電腦B", "電腦C"};
    for(int i=1; i<NUM_PLAYERS; i++) {
        players[i].id = i;
        players[i].isComputer = true;
        players[i].handCount = 0;
        players[i].foldCount = 0;
        players[i].score = 0;
        
        int k=0;
        while(aiNames[i-1][k] != '\0') {
            players[i].name[k] = aiNames[i-1][k];
            k++;
        }
        players[i].name[k] = '\0';
    }

    initDeck(deck);
    shuffleDeck(deck, seed);
    dealCards(deck, players);

    cout << "\n正在為所有玩家理牌...\n";
    for(int i=0; i<NUM_PLAYERS; i++) {
        sortHand(players[i].hand, players[i].handCount);
    }

    int currentPlayer = -1;
    for(int i=0; i<NUM_PLAYERS; i++) {
        for(int j=0; j<players[i].handCount; j++) {
            if(players[i].hand[j].suit == 0 && players[i].hand[j].rank == 7) {
                currentPlayer = i;
                break;
            }
        }
    }
    cout << "由持有 " << WHITE << "[黑桃 7]" << RESET << " 的 " << players[currentPlayer].name << " 先攻。\n";
    system("pause");

    bool gameOver = false;
    while(!gameOver) {
        system("cls");
        
        printBoard(board);
        
        cout << "----------------------------------------\n";
        for(int i=1; i<NUM_PLAYERS; i++) {
            cout << left << setw(8) << players[i].name << ": 剩 " << setw(2) << players[i].handCount << " 張 | ";
        }
        cout << "\n----------------------------------------\n";

        Player *p = &players[currentPlayer];
        cout << YELLOW << ">>> 輪到: " << p->name << " <<<" << RESET << endl;

        if(p->isComputer) {
            aiTurn(p, &board);
            cout << "(按任意鍵繼續...)\n";
            system("pause"); 
        } else {
            printHand(*p);
            playerTurn(p, &board);
            system("pause");
        }

        if(p->handCount == 0) {
            system("cls");
            printBoard(board);
            cout << "\n\n" << YELLOW << "****************************************\n";
            cout << "            遊戲結束! \n";
            cout << "   " << p->name << " 率先出完手牌，本局終止。\n";
            cout << "   (正在結算最終扣分，請看下方排名...)\n";
            cout << "****************************************" << RESET << "\n";
            gameOver = true;
        } else {
            currentPlayer = (currentPlayer + 1) % NUM_PLAYERS;
        }
    }

    cout << "\n=================================================\n";
    cout << "             最終戰績統計 (分數結算)             \n";
    cout << "=================================================\n";
    
    int minScore = 10000;
    for(int i=0; i<NUM_PLAYERS; i++) {
        int s = calculateScore(players[i]);
        if(s < minScore) minScore = s;
    }

    for(int i=0; i<NUM_PLAYERS; i++) {
        int finalScore = calculateScore(players[i]);
        
        cout << "選手: " << left << setw(10) << players[i].name; 
        cout << " | 總共棄牌 " << right << setw(2) << players[i].foldCount << " 張";
        cout << " | 累積扣分: " << right << setw(3) << finalScore << " 分";
        
        if(finalScore == minScore) {
            cout << " (贏家!)";
        }
        
        cout << endl;
    }
    cout << "=================================================\n";
    
    system("pause");
    return 0;
}

void initDeck(Card deck[]) {
    int idx = 0;
    for(int s=0; s<NUM_SUITS; s++) {
        for(int r=1; r<=NUM_RANKS; r++) {
            deck[idx].suit = s;
            deck[idx].rank = r;
            idx++;
        }
    }
}

void shuffleDeck(Card deck[], int seed) {
    for(int i=51; i>0; i--) {
        int j = rand() % (i + 1);
        Card temp = deck[i];
        deck[i] = deck[j];
        deck[j] = temp;
    }
}

void dealCards(Card deck[], Player players[]) {
    for(int i=0; i<52; i++) {
        int pIdx = i % NUM_PLAYERS;
        int hIdx = players[pIdx].handCount;
        players[pIdx].hand[hIdx] = deck[i];
        players[pIdx].handCount++;
    }
}

void sortHand(Card hand[], int count) {
    for(int i=0; i<count-1; i++) {
        for(int j=0; j<count-1-i; j++) {
            bool needSwap = false;
            if(hand[j].suit > hand[j+1].suit) needSwap = true;
            else if(hand[j].suit == hand[j+1].suit) {
                if(hand[j].rank > hand[j+1].rank) needSwap = true;
            }

            if(needSwap) {
                Card temp = hand[j];
                hand[j] = hand[j+1];
                hand[j+1] = temp;
            }
        }
    }
}

void printCard(Card c) {
    const char* ranks[] = {" ", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"};
    const char* suitChinese[] = {"黑桃", "紅心", "方塊", "梅花"};
    
    string color = (c.suit == 1 || c.suit == 2) ? RED : WHITE;
    
    cout << color << "[" << suitChinese[c.suit] << " " << ranks[c.rank] << "]" << RESET;
}

void printBoard(Board b) {
    const char* ranks[] = {" ", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"};
    
    cout << "\n======== 目前牌局接龍狀態 ========\n";
    for(int s=0; s<NUM_SUITS; s++) {
        string color = (s == 1 || s == 2) ? RED : WHITE;
        
        cout << color << setw(6) << SUIT_NAMES[s] << RESET << " : ";

        if(!b.hasSeven[s]) {
            cout << GRAY << "(等待 7)" << RESET;
        } else {
            for (int r = b.lowEnd[s]; r <= b.highEnd[s]; r++) {
                cout << color << "[" << setw(2) << ranks[r] << "]" << RESET;
            }

            cout << GRAY << "  <需: ";
            if(b.lowEnd[s] > 1) cout << ranks[b.lowEnd[s]-1] << " "; 
            if(b.highEnd[s] < 13) cout << ranks[b.highEnd[s]+1];     
            cout << ">" << RESET;
        }
        cout << endl;
    }
    cout << "==================================\n";
}

void printHand(Player p) {
    cout << "您的手牌: \n";
    for(int i=0; i<p.handCount; i++) {
        cout << "(" << setw(2) << i+1 << ")"; 
        printCard(p.hand[i]);
        cout << " ";
        if((i+1)%5 == 0) cout << endl;
    }
    cout << endl;
}

bool isValidMove(Card c, Board b) {
    if(c.rank == 7) return true;
    if(!b.hasSeven[c.suit]) return false;
    if(c.rank == b.lowEnd[c.suit] - 1) return true;
    if(c.rank == b.highEnd[c.suit] + 1) return true;
    return false;
}

void removeCardFromHand(Player *p, int index) {
    for(int i=index; i < p->handCount - 1; i++) {
        p->hand[i] = p->hand[i+1];
    }
    p->handCount--;
}

void playerTurn(Player *p, Board *b) {
    bool canPlay = false;
    for(int i=0; i<p->handCount; i++) {
        if(isValidMove(p->hand[i], *b)) {
            canPlay = true;
            break;
        }
    }

    if(!canPlay) {
        cout << RED << ">>> 系統偵測：您沒有牌可以接龍，必須棄牌! <<<" << RESET << endl;
        cout << "請輸入要棄牌的編號 (1 ~ " << p->handCount << "): ";
        int choice;
        cin >> choice;
        while(choice < 1 || choice > p->handCount) {
            cout << "輸入錯誤，請重試: ";
            cin >> choice;
        }
        
        int idx = choice - 1;
        Card foldedCard = p->hand[idx];
        p->foldCount++;
        p->score += foldedCard.rank;
        
        cout << "您棄了 "; printCard(foldedCard); cout << "，增加扣分 " << foldedCard.rank << " 分。\n";
        removeCardFromHand(p, idx);
    } else {
        cout << "請選擇要出的牌 (輸入編號): ";
        int choice;
        cin >> choice;
        
        bool valid = false;
        while(!valid) {
            if(choice < 1 || choice > p->handCount) {
                cout << "編號錯誤: ";
                cin >> choice;
                continue;
            }
            if(!isValidMove(p->hand[choice-1], *b)) {
                cout << "這張牌不符合規則! 請重選: ";
                cin >> choice;
                continue;
            }
            valid = true;
        }

        int idx = choice - 1;
        Card played = p->hand[idx];
        cout << "您打出了 "; printCard(played); cout << endl;

        if(played.rank == 7) b->hasSeven[played.suit] = true;
        else if(played.rank < 7) b->lowEnd[played.suit] = played.rank;
        else b->highEnd[played.suit] = played.rank;

        removeCardFromHand(p, idx);
    }
}

void aiTurn(Player *p, Board *b) {
    int playableIndices[13];
    int playableCount = 0;

    for(int i=0; i<p->handCount; i++) {
        if(isValidMove(p->hand[i], *b)) {
            playableIndices[playableCount] = i;
            playableCount++;
        }
    }

    if(playableCount > 0) {
        int bestIdx = playableIndices[0]; 
        Card toPlay = p->hand[bestIdx];
        
        cout << ">>> " << p->name << " 打出了 "; printCard(toPlay); cout << endl;

        if(toPlay.rank == 7) b->hasSeven[toPlay.suit] = true;
        else if(toPlay.rank < 7) b->lowEnd[toPlay.suit] = toPlay.rank;
        else b->highEnd[toPlay.suit] = toPlay.rank;

        removeCardFromHand(p, bestIdx);
    } else {
        int minRankIdx = 0;
        int minRank = 100;
        
        for(int i=0; i<p->handCount; i++) {
            if(p->hand[i].rank < minRank) {
                minRank = p->hand[i].rank;
                minRankIdx = i;
            }
        }

        Card foldedCard = p->hand[minRankIdx];
        p->foldCount++;
        p->score += foldedCard.rank;
        
        cout << ">>> " << p->name << " 無牌可出，棄了一張牌 (扣分增加) <<<\n";
        removeCardFromHand(p, minRankIdx);
    }
}

int calculateScore(Player p) {
    return p.score;
}
