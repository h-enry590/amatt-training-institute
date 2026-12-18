#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    string course1, course2, course3, course4, course5;
    int score1, score2, score3, score4, score5;
    int highestScore, lowestScore;

    cout << "Enter your student name: ";
    cin >> name;

    cout << "Enter the name of your 1st course: ";
    cin >> course1;

    cout << "Enter the name of your 2nd course: ";
    cin >> course2;

    cout << "Enter the name of your 3rd course: ";
    cin >> course3;

    cout << "Enter the name of your 4th course: ";
    cin >> course4;

    cout << "Enter the name of your 5th course: ";
    cin >> course5;

    for (int i = 0; i < 5; i++) {
        cout << "Enter the score for course " << i + 1 << ": ";

        switch (i) {
            case 0: cin >> score1; break;
            case 1: cin >> score2; break;
            case 2: cin >> score3; break;
            case 3: cin >> score4; break;
            case 4: cin >> score5; break;
        }
    }

    highestScore = score1;
    lowestScore = score1;

    if (score2 > highestScore) highestScore = score2;
    if (score3 > highestScore) highestScore = score3;
    if (score4 > highestScore) highestScore = score4;
    if (score5 > highestScore) highestScore = score5;

    if (score2 < lowestScore) lowestScore = score2;
    if (score3 < lowestScore) lowestScore = score3;
    if (score4 < lowestScore) lowestScore = score4;
    if (score5 < lowestScore) lowestScore = score5;

    cout << "\n===== STUDENT RESULTS =====" << endl;
    cout << "Student: " << name << endl;
    cout << course1 << ": " << score1 << endl;
    cout << course2 << ": " << score2 << endl;
    cout << course3 << ": " << score3 << endl;
    cout << course4 << ": " << score4 << endl;
    cout << course5 << ": " << score5 << endl;
    cout << "Your highest score is: " << highestScore << endl;
    cout << "Your lowest score is: " << lowestScore << endl;

    return 0;
}