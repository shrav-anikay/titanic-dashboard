Papa.parse("data/titanic.csv", {
    download: true,
    header: true,

    complete: function(results) {

        const data = results.data.filter(
    row => row.PassengerId
);
        const total = data.length;

        const survived = data.filter(
            person => person.Survived == 1
        ).length;

        const survivalRate =
            ((survived / total) * 100).toFixed(2);

        const ages = data
            .map(person => parseFloat(person.Age))
            .filter(age => !isNaN(age));

        const averageAge =
            (ages.reduce((a, b) => a + b, 0) / ages.length)
            .toFixed(2);

        document.getElementById("total").innerText = total;

        document.getElementById("survival").innerText =
            survivalRate + "%";

        document.getElementById("age").innerText =
            averageAge;

        let classCounts = {
            1: 0,
            2: 0,
            3: 0
        };

        data.forEach(person => {
            classCounts[person.Pclass]++;
        });

        new Chart(document.getElementById("classChart"), {
            type: "bar",

            data: {
                labels: ["Class 1", "Class 2", "Class 3"],

                datasets: [{
                    label: "Passengers",
                    data: [
                        classCounts[1],
                        classCounts[2],
                        classCounts[3]
                    ]
                }]
            }
        });
    }
});