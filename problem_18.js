var loginAttempt = function (logs) {
    let result = {};

    // 1. group by userId
    for (let log of logs) {
        let user = log.userId;

        if (!result[user]) {
            result[user] = [];
        }

        result[user].push(log.time);
    }

    let suspiciousUsers = [];

    // 2. check each user
    for (let user in result) {
        let times = result[user];

        // sort time
        times.sort((a, b) => a - b);

        let i = 0;

        // sliding window
        for (let j = 0; j < times.length; j++) {
            while (times[j] - times[i] > 60) {
                i++;
            }

            if (j - i + 1 >= 3) {
                suspiciousUsers.push(Number(user));
                break;
            }
        }
    }

    return suspiciousUsers;
};

console.log(loginAttempt([
  { userId: 1, time: 1 },
  { userId: 1, time: 20 },
  { userId: 1, time: 40 },
  { userId: 2, time: 10 },
  { userId: 2, time: 70 },
  { userId: 2, time: 80 }
]));