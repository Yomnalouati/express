function workingHours(req, res, next) {
    const now = new Date();

    const day = now.getDay();   // 0 Sunday - 6 Saturday
    const hour = now.getHours();

    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHour) {
        next();
    } else {
        res.send("<h1>🚫 Closed now (Open Mon–Fri, 9–17)</h1>");
    }
}

module.exports = workingHours;